"""Tests for custom_components.secudomo_onedrive_backup.backup."""

from __future__ import annotations

import json
from collections.abc import AsyncIterator

import pytest
from homeassistant.components.backup import (
    AgentBackup,
    BackupAgentError,
    BackupNotFound,
)
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.secudomo_onedrive_backup.backup import (
    SecuDomoOneDriveBackupAgent,
)
from custom_components.secudomo_onedrive_backup.const import DOMAIN
from custom_components.secudomo_onedrive_backup.graph import (
    DriveItem,
    GraphAuthError,
    GraphError,
    GraphNotFoundError,
)
from custom_components.secudomo_onedrive_backup.models import (
    SecuDomoOneDriveRuntimeData,
)


def make_backup(backup_id: str = "abc123", size: int = 10) -> AgentBackup:
    return AgentBackup(
        addons=[],
        backup_id=backup_id,
        date="2026-01-01T00:00:00+00:00",
        database_included=True,
        extra_metadata={},
        folders=[],
        homeassistant_included=True,
        homeassistant_version="2026.12.0",
        name="Test Backup",
        protected=False,
        size=size,
    )


class FakeGraphClient:
    """A minimal stand-in for GraphClient, driven by test-configured behavior."""

    def __init__(self) -> None:
        self.create_upload_session_calls = 0
        self.cancel_calls: list[str] = []
        self.deleted: list[str] = []
        self.uploaded_small: dict[str, bytes] = {}
        self.upload_small_file_errors: dict[str, Exception] = {}
        self.children: list[DriveItem] = []
        self.downloads: dict[str, bytes] = {}
        self.upload_large_file_side_effects: list[Exception | None] = []

    async def create_upload_session(self, drive_id, parent_item_id, filename):
        self.create_upload_session_calls += 1
        return {
            "uploadUrl": f"https://upload.example/session{self.create_upload_session_calls}"
        }

    async def upload_large_file(
        self, upload_url, stream, total_size, *, chunk_size, progress_callback=None
    ):
        async for _ in stream:
            pass
        if self.upload_large_file_side_effects:
            effect = self.upload_large_file_side_effects.pop(0)
            if effect is not None:
                raise effect
        if progress_callback:
            progress_callback(total_size)

    async def cancel_upload_session(self, upload_url):
        self.cancel_calls.append(upload_url)

    async def upload_small_file(self, drive_id, parent_item_id, filename, content):
        if filename in self.upload_small_file_errors:
            raise self.upload_small_file_errors[filename]
        self.uploaded_small[filename] = content
        return DriveItem(id=filename, name=filename, size=len(content), is_folder=False)

    async def delete_item(self, drive_id, parent_item_id, filename):
        self.deleted.append(filename)

    async def list_children(self, drive_id, parent_item_id):
        return self.children

    async def download_item_bytes(self, drive_id, parent_item_id, filename):
        return self.downloads[filename]

    async def download_item_stream(
        self, drive_id, parent_item_id, filename
    ) -> AsyncIterator[bytes]:
        yield self.downloads[filename]


@pytest.fixture
def fake_client() -> FakeGraphClient:
    return FakeGraphClient()


@pytest.fixture
def agent(
    hass, mock_entry_data, fake_client: FakeGraphClient
) -> SecuDomoOneDriveBackupAgent:
    entry = MockConfigEntry(domain=DOMAIN, data=mock_entry_data, unique_id="unique1")
    entry.add_to_hass(hass)
    entry.runtime_data = SecuDomoOneDriveRuntimeData(
        graph_client=fake_client,
        auth=None,
        drive_id=mock_entry_data["drive_id"],
        folder_id=mock_entry_data["folder_id"],
    )
    return SecuDomoOneDriveBackupAgent(hass, entry)


async def _open_stream() -> AsyncIterator[bytes]:
    async def _gen():
        yield b"0123456789"

    return _gen()


def _metadata_bytes(backup: AgentBackup, backup_filename: str) -> bytes:
    return json.dumps(
        {
            "metadata_version": 1,
            "backup_file": backup_filename,
            "backup": backup.as_dict(),
        }
    ).encode("utf-8")


async def test_upload_backup_success(agent, fake_client: FakeGraphClient) -> None:
    backup = make_backup()
    progress: list[int] = []

    await agent.async_upload_backup(
        open_stream=_open_stream,
        backup=backup,
        on_progress=lambda bytes_uploaded: progress.append(bytes_uploaded),
    )

    assert progress == [10]
    assert "abc123.metadata.json" in fake_client.uploaded_small
    stored = json.loads(fake_client.uploaded_small["abc123.metadata.json"])
    assert stored["backup_file"] == "abc123.tar"
    assert stored["backup"]["backup_id"] == "abc123"
    assert agent._entry.runtime_data.last_backup_status == "ok"
    assert agent._entry.runtime_data.last_backup_success is not None


async def test_upload_backup_retries_once_on_expired_session(
    agent, fake_client: FakeGraphClient
) -> None:
    fake_client.upload_large_file_side_effects = [
        GraphNotFoundError(404, "expired"),
        None,
    ]
    backup = make_backup()

    await agent.async_upload_backup(
        open_stream=_open_stream, backup=backup, on_progress=lambda **_: None
    )

    assert fake_client.create_upload_session_calls == 2
    assert agent._entry.runtime_data.last_backup_status == "ok"


async def test_upload_backup_cleans_up_session_on_failure(
    agent, fake_client: FakeGraphClient
) -> None:
    fake_client.upload_large_file_side_effects = [GraphError(500, "boom")]
    backup = make_backup()

    with pytest.raises(BackupAgentError):
        await agent.async_upload_backup(
            open_stream=_open_stream, backup=backup, on_progress=lambda **_: None
        )

    assert fake_client.cancel_calls == ["https://upload.example/session1"]
    assert agent._entry.runtime_data.last_backup_status == "error"


async def test_upload_backup_metadata_failure_deletes_backup_file(
    agent, fake_client: FakeGraphClient
) -> None:
    fake_client.upload_small_file_errors["abc123.metadata.json"] = GraphError(
        500, "boom"
    )
    backup = make_backup()

    with pytest.raises(BackupAgentError):
        await agent.async_upload_backup(
            open_stream=_open_stream, backup=backup, on_progress=lambda **_: None
        )

    assert "abc123.tar" in fake_client.deleted
    assert agent._entry.runtime_data.last_backup_status == "error"


async def test_upload_backup_auth_error_triggers_reauth(
    agent, fake_client: FakeGraphClient, hass
) -> None:
    fake_client.upload_large_file_side_effects = [GraphAuthError(401, "expired cert")]
    backup = make_backup()

    with pytest.raises(BackupAgentError):
        await agent.async_upload_backup(
            open_stream=_open_stream, backup=backup, on_progress=lambda **_: None
        )
    await hass.async_block_till_done()

    flows = hass.config_entries.flow.async_progress()
    assert any(flow["context"].get("source") == "reauth" for flow in flows)


async def test_list_backups_ignores_orphaned_metadata(
    agent, fake_client: FakeGraphClient
) -> None:
    backup = make_backup(backup_id="good1")
    fake_client.children = [
        DriveItem(id="1", name="good1.tar", size=10, is_folder=False),
        DriveItem(id="2", name="good1.metadata.json", size=5, is_folder=False),
        DriveItem(id="3", name="orphan1.metadata.json", size=5, is_folder=False),
    ]
    fake_client.downloads["good1.metadata.json"] = _metadata_bytes(backup, "good1.tar")

    backups = await agent.async_list_backups()

    assert [b.backup_id for b in backups] == ["good1"]


async def test_get_backup_not_found(agent, fake_client: FakeGraphClient) -> None:
    fake_client.children = []
    with pytest.raises(BackupNotFound):
        await agent.async_get_backup("missing")


async def test_delete_backup_not_found(agent, fake_client: FakeGraphClient) -> None:
    fake_client.children = []
    with pytest.raises(BackupNotFound):
        await agent.async_delete_backup("missing")


async def test_delete_backup_deletes_both_files(
    agent, fake_client: FakeGraphClient
) -> None:
    backup = make_backup(backup_id="todelete")
    fake_client.children = [
        DriveItem(id="1", name="todelete.tar", size=10, is_folder=False),
        DriveItem(id="2", name="todelete.metadata.json", size=5, is_folder=False),
    ]
    fake_client.downloads["todelete.metadata.json"] = _metadata_bytes(
        backup, "todelete.tar"
    )

    await agent.async_delete_backup("todelete")

    assert set(fake_client.deleted) == {"todelete.tar", "todelete.metadata.json"}


async def test_download_backup_streams_content(
    agent, fake_client: FakeGraphClient
) -> None:
    backup = make_backup(backup_id="dl1")
    fake_client.children = [
        DriveItem(id="1", name="dl1.tar", size=10, is_folder=False),
        DriveItem(id="2", name="dl1.metadata.json", size=5, is_folder=False),
    ]
    fake_client.downloads["dl1.metadata.json"] = _metadata_bytes(backup, "dl1.tar")
    fake_client.downloads["dl1.tar"] = b"backup-bytes"

    stream = await agent.async_download_backup("dl1")
    data = b""
    async for chunk in stream:
        data += chunk

    assert data == b"backup-bytes"
