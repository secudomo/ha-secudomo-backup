"""Backup agent for SecuDomo OneDrive Backup.

File naming scheme on the remote folder (specification §7.1):
  - backup file:  `{backup_id}.tar`
  - metadata file: `{backup_id}.metadata.json`, containing
    `{"metadata_version": 1, "backup_file": "<backup_id>.tar", "backup": <AgentBackup.as_dict()>}`
"""

from __future__ import annotations

import logging
from collections.abc import AsyncIterator, Callable, Coroutine
from functools import wraps
from time import time
from typing import Any, Concatenate, override

from homeassistant.components.backup import (
    DOMAIN as BACKUP_DOMAIN,
)
from homeassistant.components.backup import (
    AgentBackup,
    BackupAgent,
    BackupAgentError,
    BackupNotFound,
    OnProgressCallback,
)
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.dispatcher import async_dispatcher_send
from homeassistant.helpers.json import json_dumps
from homeassistant.util import dt as dt_util
from homeassistant.util.async_ import gather_with_limited_concurrency
from homeassistant.util.json import json_loads_object

from .const import (
    DATA_BACKUP_AGENT_LISTENERS,
    DOMAIN,
    UPLOAD_CHUNK_SIZE,
    backup_event_signal,
)
from .graph import GraphAuthError, GraphError, GraphNotFoundError
from .models import SecuDomoOneDriveConfigEntry

_LOGGER = logging.getLogger(__name__)

BACKUP_SUFFIX = ".tar"
METADATA_SUFFIX = ".metadata.json"
METADATA_VERSION = 1
CACHE_TTL = 300
METADATA_DOWNLOAD_CONCURRENCY = 10


def _backup_filename(backup_id: str) -> str:
    return f"{backup_id}{BACKUP_SUFFIX}"


def _metadata_filename(backup_id: str) -> str:
    return f"{backup_id}{METADATA_SUFFIX}"


def _record_status(
    hass: HomeAssistant, entry: SecuDomoOneDriveConfigEntry, status: str
) -> None:
    entry.runtime_data.last_backup_status = status
    if status == "ok":
        entry.runtime_data.last_backup_success = dt_util.utcnow()
    async_dispatcher_send(hass, backup_event_signal(entry.entry_id))


async def async_get_backup_agents(hass: HomeAssistant) -> list[BackupAgent]:
    """Return a list of backup agents, one per loaded config entry."""
    entries: list[SecuDomoOneDriveConfigEntry] = (
        hass.config_entries.async_loaded_entries(DOMAIN)
    )
    return [SecuDomoOneDriveBackupAgent(hass, entry) for entry in entries]


@callback
def async_register_backup_agents_listener(
    hass: HomeAssistant,
    *,
    listener: Callable[[], None],
    **kwargs: Any,
) -> Callable[[], None]:
    """Register a listener to be called when agents are added or removed."""
    hass.data.setdefault(DATA_BACKUP_AGENT_LISTENERS, []).append(listener)

    @callback
    def remove_listener() -> None:
        hass.data[DATA_BACKUP_AGENT_LISTENERS].remove(listener)
        if not hass.data[DATA_BACKUP_AGENT_LISTENERS]:
            del hass.data[DATA_BACKUP_AGENT_LISTENERS]

    return remove_listener


def handle_backup_errors[R, **P](
    func: Callable[Concatenate[SecuDomoOneDriveBackupAgent, P], Coroutine[Any, Any, R]],
) -> Callable[Concatenate[SecuDomoOneDriveBackupAgent, P], Coroutine[Any, Any, R]]:
    """Translate Graph errors into BackupAgentError and trigger reauth on auth failure."""

    @wraps(func)
    async def wrapper(
        self: SecuDomoOneDriveBackupAgent, *args: P.args, **kwargs: P.kwargs
    ) -> R:
        try:
            return await func(self, *args, **kwargs)
        except GraphAuthError as err:
            self._entry.async_start_reauth(self._hass)
            raise BackupAgentError(
                translation_domain=BACKUP_DOMAIN,
                translation_key="agent_authentication_failed",
            ) from err
        except GraphError as err:
            _LOGGER.error("Error during backup in %s: %s", func.__name__, err)
            _LOGGER.debug("Full error: %s", err, exc_info=True)
            raise BackupAgentError(
                translation_domain=BACKUP_DOMAIN,
                translation_key="agent_operation_failed",
            ) from err
        except TimeoutError as err:
            _LOGGER.error("Error during backup in %s: Timeout", func.__name__)
            raise BackupAgentError(
                translation_domain=BACKUP_DOMAIN,
                translation_key="agent_operation_timed_out",
            ) from err

    return wrapper


class SecuDomoOneDriveBackupAgent(BackupAgent):
    """SecuDomo OneDrive backup agent, scoped to a single folder."""

    domain = DOMAIN

    def __init__(self, hass: HomeAssistant, entry: SecuDomoOneDriveConfigEntry) -> None:
        """Initialize the backup agent."""
        super().__init__()
        self._hass = hass
        self._entry = entry
        self._client = entry.runtime_data.graph_client
        self._drive_id = entry.runtime_data.drive_id
        self._folder_id = entry.runtime_data.folder_id
        self.name = entry.title
        assert entry.unique_id
        self.unique_id = entry.unique_id
        self._cache_backup_metadata: dict[str, AgentBackup] = {}
        self._cache_expiration = time()

    @handle_backup_errors
    @override
    async def async_upload_backup(
        self,
        *,
        open_stream: Callable[[], Coroutine[Any, Any, AsyncIterator[bytes]]],
        backup: AgentBackup,
        on_progress: OnProgressCallback,
        **kwargs: Any,
    ) -> None:
        """Upload a backup: the backup file first, then its metadata file."""
        backup_filename = _backup_filename(backup.backup_id)
        metadata_filename = _metadata_filename(backup.backup_id)

        try:
            await self._upload_backup_file(
                backup_filename, open_stream, backup.size, on_progress
            )
            await self._upload_metadata_file(backup, backup_filename, metadata_filename)
        except Exception:
            _record_status(self._hass, self._entry, "error")
            raise

        _LOGGER.debug(
            "Uploaded backup %s and metadata %s", backup_filename, metadata_filename
        )
        self._cache_expiration = time()
        _record_status(self._hass, self._entry, "ok")

    async def _upload_backup_file(
        self,
        backup_filename: str,
        open_stream: Callable[[], Coroutine[Any, Any, AsyncIterator[bytes]]],
        size: int,
        on_progress: OnProgressCallback,
    ) -> None:
        async def _do_upload() -> None:
            session = await self._client.create_upload_session(
                self._drive_id, self._folder_id, backup_filename
            )
            upload_url = session["uploadUrl"]
            try:
                await self._client.upload_large_file(
                    upload_url,
                    await open_stream(),
                    size,
                    chunk_size=UPLOAD_CHUNK_SIZE,
                    progress_callback=lambda uploaded: on_progress(
                        bytes_uploaded=uploaded
                    ),
                )
            except GraphError:
                await self._client.cancel_upload_session(upload_url)
                raise

        try:
            await _do_upload()
        except GraphNotFoundError:
            _LOGGER.debug("Upload session expired, retrying with a new session")
            await _do_upload()

    async def _upload_metadata_file(
        self, backup: AgentBackup, backup_filename: str, metadata_filename: str
    ) -> None:
        metadata_content = json_dumps(
            {
                "metadata_version": METADATA_VERSION,
                "backup_file": backup_filename,
                "backup": backup.as_dict(),
            }
        ).encode("utf-8")

        try:
            await self._client.upload_small_file(
                self._drive_id, self._folder_id, metadata_filename, metadata_content
            )
        except GraphError:
            _LOGGER.debug(
                "Uploading metadata failed, deleting backup file %s", backup_filename
            )
            try:
                await self._client.delete_item(
                    self._drive_id, self._folder_id, backup_filename
                )
            except GraphError:
                _LOGGER.warning(
                    "Failed to clean up backup file %s after metadata upload failure",
                    backup_filename,
                )
            raise

    @handle_backup_errors
    @override
    async def async_download_backup(
        self, backup_id: str, **kwargs: Any
    ) -> AsyncIterator[bytes]:
        """Download a backup file."""
        await self._find_backup_by_id(backup_id)
        return self._client.download_item_stream(
            self._drive_id, self._folder_id, _backup_filename(backup_id)
        )

    @handle_backup_errors
    @override
    async def async_delete_backup(self, backup_id: str, **kwargs: Any) -> None:
        """Delete a backup file and its metadata file."""
        await self._find_backup_by_id(backup_id)
        await self._client.delete_item(
            self._drive_id, self._folder_id, _backup_filename(backup_id)
        )
        await self._client.delete_item(
            self._drive_id, self._folder_id, _metadata_filename(backup_id)
        )
        _LOGGER.debug("Deleted backup %s", backup_id)
        self._cache_expiration = time()

    @handle_backup_errors
    @override
    async def async_list_backups(self, **kwargs: Any) -> list[AgentBackup]:
        """List backups."""
        return list((await self._list_cached_metadata_files()).values())

    @handle_backup_errors
    @override
    async def async_get_backup(self, backup_id: str, **kwargs: Any) -> AgentBackup:
        """Return a backup."""
        return await self._find_backup_by_id(backup_id)

    async def _list_cached_metadata_files(self) -> dict[str, AgentBackup]:
        """List metadata files with a cache, ignoring orphaned metadata/backup files."""
        if time() <= self._cache_expiration:
            return self._cache_backup_metadata

        items = await self._client.list_children(self._drive_id, self._folder_id)
        backup_filenames = {
            item.name for item in items if item.name.endswith(BACKUP_SUFFIX)
        }

        metadata_filenames: list[str] = []
        for item in items:
            if not item.name.endswith(METADATA_SUFFIX):
                continue
            expected_backup = item.name[: -len(METADATA_SUFFIX)] + BACKUP_SUFFIX
            if expected_backup in backup_filenames:
                metadata_filenames.append(item.name)
            else:
                _LOGGER.debug(
                    "Ignoring orphaned metadata file %s (missing backup file %s)",
                    item.name,
                    expected_backup,
                )

        async def _download_metadata(filename: str) -> AgentBackup | None:
            try:
                content = await self._client.download_item_bytes(
                    self._drive_id, self._folder_id, filename
                )
                metadata = json_loads_object(content)
                backup_dict = metadata["backup"]
                if not isinstance(backup_dict, dict):
                    raise TypeError(
                        f"metadata {filename} has a non-object 'backup' field"
                    )
                return AgentBackup.from_dict(backup_dict)
            except (GraphError, KeyError, TypeError, ValueError) as err:
                _LOGGER.warning("Error reading metadata file %s: %s", filename, err)
                return None

        results = await gather_with_limited_concurrency(
            METADATA_DOWNLOAD_CONCURRENCY,
            *(_download_metadata(filename) for filename in metadata_filenames),
        )
        self._cache_backup_metadata = {
            backup.backup_id: backup for backup in results if backup
        }
        self._cache_expiration = time() + CACHE_TTL
        return self._cache_backup_metadata

    async def _find_backup_by_id(self, backup_id: str) -> AgentBackup:
        """Find a backup by its backup ID on remote."""
        metadata_files = await self._list_cached_metadata_files()
        if backup := metadata_files.get(backup_id):
            return backup

        raise BackupNotFound(
            translation_domain=BACKUP_DOMAIN,
            translation_key="backup_not_found",
            translation_placeholders={"backup_id": backup_id},
        )
