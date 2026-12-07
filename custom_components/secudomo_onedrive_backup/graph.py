"""Lightweight Microsoft Graph client for app-only, single-folder access.

Only the operations needed by this integration are implemented. The app
only ever holds a `Files.SelectedOperations.Selected` grant on one folder
(see `docs/graph-permissions.md`), so every call addresses an item either by
`drive_id` + `item_id` directly, or by `drive_id` + parent `item_id` + file
name using Graph's colon path syntax. There is no search and no drive
listing, by design.
"""

from __future__ import annotations

import asyncio
import logging
from collections.abc import AsyncIterator, Awaitable, Callable
from dataclasses import dataclass
from typing import Any

from aiohttp import ClientResponse, ClientSession, ClientTimeout

from .const import GRAPH_BASE_URL

_LOGGER = logging.getLogger(__name__)

MAX_RETRIES = 5
RETRYABLE_STATUS = {429, 500, 502, 503, 504}
MAX_BACKOFF_SECONDS = 60
DOWNLOAD_TIMEOUT = ClientTimeout(connect=10, total=43200)  # 12 hours


class GraphError(Exception):
    """Base error for Microsoft Graph API failures."""

    def __init__(self, status: int | None, message: str) -> None:
        """Initialize the error."""
        super().__init__(f"Graph error ({status}): {message}" if status else message)
        self.status = status
        self.message = message


class GraphAuthError(GraphError):
    """Graph returned 401 or 403 (invalid/expired credentials or access denied)."""


class GraphNotFoundError(GraphError):
    """Graph returned 404 (item or upload session not found)."""


@dataclass
class DriveItem:
    """A minimal representation of a Microsoft Graph driveItem."""

    id: str
    name: str
    size: int
    is_folder: bool

    @classmethod
    def from_json(cls, data: dict[str, Any]) -> DriveItem:
        """Build a DriveItem from a Graph JSON response."""
        return cls(
            id=data["id"],
            name=data.get("name", ""),
            size=data.get("size", 0),
            is_folder="folder" in data,
        )


class GraphClient:
    """Minimal async Microsoft Graph client for app-only drive-item access."""

    def __init__(
        self,
        session: ClientSession,
        token_provider: Callable[[], Awaitable[str]],
        *,
        base_url: str = GRAPH_BASE_URL,
    ) -> None:
        """Initialize the client with a shared aiohttp session and token provider.

        `base_url` defaults to the real Graph endpoint; tests override it to
        point at a local fake server.
        """
        self._session = session
        self._token_provider = token_provider
        self._base_url = base_url

    async def _request(
        self,
        method: str,
        url: str,
        *,
        auth: bool = True,
        **kwargs: Any,
    ) -> ClientResponse:
        """Perform a request, retrying on throttling and transient failures.

        The caller is responsible for reading or releasing the returned
        response. Per Graph's upload-session contract, calls with
        `auth=False` must be used for the upload-session URL itself, which
        must not receive an Authorization header.
        """
        attempt = 0
        while True:
            headers = dict(kwargs.pop("headers", None) or {})
            if auth:
                headers["Authorization"] = f"Bearer {await self._token_provider()}"

            try:
                response = await self._session.request(
                    method, url, headers=headers, **kwargs
                )
            except (TimeoutError, OSError) as err:
                attempt += 1
                if attempt > MAX_RETRIES:
                    raise GraphError(
                        None, f"Network error calling Graph: {err}"
                    ) from err
                await asyncio.sleep(min(2**attempt, MAX_BACKOFF_SECONDS))
                continue

            if response.status in RETRYABLE_STATUS and attempt < MAX_RETRIES:
                retry_after = response.headers.get("Retry-After")
                delay = (
                    float(retry_after)
                    if retry_after
                    else min(2**attempt, MAX_BACKOFF_SECONDS)
                )
                attempt += 1
                response.release()
                await asyncio.sleep(delay)
                continue

            if response.status in (401, 403):
                body = await response.text()
                response.release()
                raise GraphAuthError(response.status, body)
            if response.status == 404:
                body = await response.text()
                response.release()
                raise GraphNotFoundError(response.status, body)
            if response.status >= 400:
                body = await response.text()
                response.release()
                raise GraphError(response.status, body)
            return response

    async def get_item(self, drive_id: str, item_id: str) -> DriveItem:
        """Get a driveItem by its ID."""
        url = f"{self._base_url}/drives/{drive_id}/items/{item_id}"
        response = await self._request("GET", url)
        data = await response.json()
        return DriveItem.from_json(data)

    async def list_children(self, drive_id: str, item_id: str) -> list[DriveItem]:
        """List the children of a folder, following pagination."""
        items: list[DriveItem] = []
        url = (
            f"{self._base_url}/drives/{drive_id}/items/{item_id}/children"
            "?$select=id,name,size,folder"
        )
        while url:
            response = await self._request("GET", url)
            data = await response.json()
            items.extend(DriveItem.from_json(item) for item in data.get("value", []))
            url = data.get("@odata.nextLink")
        return items

    async def download_item_stream(
        self, drive_id: str, parent_item_id: str, filename: str
    ) -> AsyncIterator[bytes]:
        """Stream a file's content in chunks, addressed by path under a parent folder."""
        url = f"{self._base_url}/drives/{drive_id}/items/{parent_item_id}:/{filename}:/content"
        response = await self._request("GET", url, timeout=DOWNLOAD_TIMEOUT)
        async for chunk in response.content.iter_chunked(1024):
            yield chunk

    async def download_item_bytes(
        self, drive_id: str, parent_item_id: str, filename: str
    ) -> bytes:
        """Download a small file's full content, addressed by path under a parent folder."""
        url = f"{self._base_url}/drives/{drive_id}/items/{parent_item_id}:/{filename}:/content"
        response = await self._request("GET", url)
        return await response.read()

    async def upload_small_file(
        self, drive_id: str, parent_item_id: str, filename: str, content: bytes
    ) -> DriveItem:
        """Upload a small (<4 MiB) file in a single request, replacing any existing file."""
        url = f"{self._base_url}/drives/{drive_id}/items/{parent_item_id}:/{filename}:/content"
        response = await self._request("PUT", url, data=content)
        data = await response.json()
        return DriveItem.from_json(data)

    async def delete_item(
        self, drive_id: str, parent_item_id: str, filename: str
    ) -> None:
        """Delete a file, addressed by path under a parent folder."""
        url = f"{self._base_url}/drives/{drive_id}/items/{parent_item_id}:/{filename}:"
        response = await self._request("DELETE", url)
        response.release()

    async def create_upload_session(
        self, drive_id: str, parent_item_id: str, filename: str
    ) -> dict[str, Any]:
        """Create an upload session for a large file, replacing any existing file."""
        url = (
            f"{self._base_url}/drives/{drive_id}/items/{parent_item_id}:/{filename}:"
            "/createUploadSession"
        )
        response = await self._request(
            "POST",
            url,
            json={"item": {"@microsoft.graph.conflictBehavior": "replace"}},
        )
        return await response.json()

    async def cancel_upload_session(self, upload_url: str) -> None:
        """Best-effort cleanup of an in-progress upload session."""
        try:
            response = await self._request("DELETE", upload_url, auth=False)
            response.release()
        except GraphError:
            _LOGGER.debug("Failed to clean up upload session", exc_info=True)

    async def upload_large_file(
        self,
        upload_url: str,
        stream: AsyncIterator[bytes],
        total_size: int,
        *,
        chunk_size: int,
        progress_callback: Callable[[int], None] | None = None,
    ) -> None:
        """Upload a file to an existing upload session in fixed-size chunks.

        `chunk_size` must be a multiple of 320 KiB. Requests to `upload_url`
        intentionally carry no Authorization header, per Graph's contract.
        """
        uploaded = 0
        buffer = b""
        async for piece in stream:
            buffer += piece
            while len(buffer) >= chunk_size:
                chunk, buffer = buffer[:chunk_size], buffer[chunk_size:]
                await self._upload_chunk(upload_url, chunk, uploaded, total_size)
                uploaded += len(chunk)
                if progress_callback:
                    progress_callback(uploaded)
        if buffer:
            await self._upload_chunk(upload_url, buffer, uploaded, total_size)
            uploaded += len(buffer)
            if progress_callback:
                progress_callback(uploaded)

    async def _upload_chunk(
        self, upload_url: str, chunk: bytes, offset: int, total_size: int
    ) -> None:
        headers = {
            "Content-Length": str(len(chunk)),
            "Content-Range": f"bytes {offset}-{offset + len(chunk) - 1}/{total_size}",
        }
        response = await self._request(
            "PUT", upload_url, auth=False, headers=headers, data=chunk
        )
        response.release()
