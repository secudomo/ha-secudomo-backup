"""Tests for custom_components.secudomo_onedrive_backup.graph.

Uses a real local aiohttp server (aiohttp.test_utils) rather than a mocking
library, so these tests exercise the actual request/response path and don't
depend on a mocking library tracking aiohttp's internals.
"""

from __future__ import annotations

from collections.abc import AsyncIterator

import pytest
from aiohttp import ClientSession, web
from aiohttp.test_utils import TestServer

from custom_components.secudomo_onedrive_backup import graph as graph_module
from custom_components.secudomo_onedrive_backup.graph import (
    GraphAuthError,
    GraphClient,
    GraphError,
    GraphNotFoundError,
)

DRIVE = "DRIVE1"
FOLDER = "FOLDER1"


async def _token() -> str:
    return "test-token"


@pytest.fixture(autouse=True)
def no_sleep(monkeypatch):
    """Skip real backoff delays; retry mechanics are what's under test, not timing."""

    async def _instant_sleep(_seconds: float) -> None:
        return None

    monkeypatch.setattr(graph_module.asyncio, "sleep", _instant_sleep)


class FakeGraphServer:
    """Records requests and serves queued responses for exact (method, path) matches."""

    def __init__(self) -> None:
        self.queued: dict[tuple[str, str], list[dict]] = {}
        self.requests: list[web.Request] = []

    def queue(
        self,
        method: str,
        path: str,
        *,
        status: int = 200,
        json_body: object | None = None,
        text_body: str = "",
        headers: dict[str, str] | None = None,
    ) -> None:
        self.queued.setdefault((method, path), []).append(
            {
                "status": status,
                "json": json_body,
                "text": text_body,
                "headers": headers or {},
            }
        )

    async def handle(self, request: web.Request) -> web.Response:
        self.requests.append(request)
        key = (request.method, request.path)
        queue = self.queued.get(key)
        if not queue:
            return web.Response(
                status=404, text=f"unmapped: {request.method} {request.path}"
            )
        spec = queue.pop(0) if len(queue) > 1 else queue[0]
        if spec["json"] is not None:
            return web.json_response(
                spec["json"], status=spec["status"], headers=spec["headers"]
            )
        return web.Response(
            status=spec["status"], text=spec["text"], headers=spec["headers"]
        )


@pytest.fixture
async def server(socket_enabled) -> FakeGraphServer:
    """`socket_enabled` lifts pytest-socket's default block for this local test server."""
    fake = FakeGraphServer()
    app = web.Application()
    app.router.add_route("*", "/{tail:.*}", fake.handle)
    test_server = TestServer(app)
    await test_server.start_server()
    fake.base_url = str(test_server.make_url("/v1.0"))
    yield fake
    await test_server.close()


@pytest.fixture
async def client(server: FakeGraphServer) -> GraphClient:
    async with ClientSession() as session:
        yield GraphClient(session, _token, base_url=server.base_url)


async def test_get_item_success(client: GraphClient, server: FakeGraphServer) -> None:
    server.queue(
        "GET",
        f"/v1.0/drives/{DRIVE}/items/{FOLDER}",
        json_body={"id": FOLDER, "name": "Backups", "folder": {}},
    )
    item = await client.get_item(DRIVE, FOLDER)
    assert item.id == FOLDER
    assert item.is_folder is True


async def test_get_item_sends_bearer_token(
    client: GraphClient, server: FakeGraphServer
) -> None:
    server.queue(
        "GET",
        f"/v1.0/drives/{DRIVE}/items/{FOLDER}",
        json_body={"id": FOLDER, "name": "x"},
    )
    await client.get_item(DRIVE, FOLDER)
    assert server.requests[-1].headers["Authorization"] == "Bearer test-token"


async def test_get_item_not_found(client: GraphClient, server: FakeGraphServer) -> None:
    server.queue(
        "GET", f"/v1.0/drives/{DRIVE}/items/{FOLDER}", status=404, text_body="not found"
    )
    with pytest.raises(GraphNotFoundError):
        await client.get_item(DRIVE, FOLDER)


@pytest.mark.parametrize("status", [401, 403])
async def test_get_item_auth_error(
    client: GraphClient, server: FakeGraphServer, status: int
) -> None:
    server.queue(
        "GET", f"/v1.0/drives/{DRIVE}/items/{FOLDER}", status=status, text_body="denied"
    )
    with pytest.raises(GraphAuthError):
        await client.get_item(DRIVE, FOLDER)


async def test_get_item_other_error(
    client: GraphClient, server: FakeGraphServer
) -> None:
    server.queue(
        "GET",
        f"/v1.0/drives/{DRIVE}/items/{FOLDER}",
        status=400,
        text_body="bad request",
    )
    with pytest.raises(GraphError):
        await client.get_item(DRIVE, FOLDER)


async def test_list_children_pagination(
    client: GraphClient, server: FakeGraphServer
) -> None:
    next_url = f"{server.base_url}/next-page"
    server.queue(
        "GET",
        f"/v1.0/drives/{DRIVE}/items/{FOLDER}/children",
        json_body={
            "value": [{"id": "1", "name": "a.tar", "size": 1}],
            "@odata.nextLink": next_url,
        },
    )
    server.queue(
        "GET",
        "/v1.0/next-page",
        json_body={"value": [{"id": "2", "name": "b.tar", "size": 2}]},
    )

    items = await client.list_children(DRIVE, FOLDER)
    assert [item.id for item in items] == ["1", "2"]


async def test_retry_on_429_then_success(
    client: GraphClient, server: FakeGraphServer
) -> None:
    path = f"/v1.0/drives/{DRIVE}/items/{FOLDER}"
    server.queue("GET", path, status=429, headers={"Retry-After": "0"})
    server.queue("GET", path, json_body={"id": FOLDER, "name": "ok"})
    item = await client.get_item(DRIVE, FOLDER)
    assert item.id == FOLDER


async def test_retry_on_503_then_success(
    client: GraphClient, server: FakeGraphServer
) -> None:
    path = f"/v1.0/drives/{DRIVE}/items/{FOLDER}"
    server.queue("GET", path, status=503)
    server.queue("GET", path, json_body={"id": FOLDER, "name": "ok"})
    item = await client.get_item(DRIVE, FOLDER)
    assert item.id == FOLDER


async def test_upload_small_file(client: GraphClient, server: FakeGraphServer) -> None:
    server.queue(
        "PUT",
        f"/v1.0/drives/{DRIVE}/items/{FOLDER}:/meta.json:/content",
        json_body={"id": "meta1", "name": "meta.json", "size": 3},
    )
    item = await client.upload_small_file(DRIVE, FOLDER, "meta.json", b"{}")
    assert item.name == "meta.json"


async def test_delete_item(client: GraphClient, server: FakeGraphServer) -> None:
    server.queue("DELETE", f"/v1.0/drives/{DRIVE}/items/{FOLDER}:/old.tar:", status=204)
    await client.delete_item(DRIVE, FOLDER, "old.tar")


async def test_create_upload_session(
    client: GraphClient, server: FakeGraphServer
) -> None:
    server.queue(
        "POST",
        f"/v1.0/drives/{DRIVE}/items/{FOLDER}:/big.tar:/createUploadSession",
        json_body={"uploadUrl": f"{server.base_url}/upload/session1"},
    )
    session_info = await client.create_upload_session(DRIVE, FOLDER, "big.tar")
    assert session_info["uploadUrl"].endswith("/upload/session1")


async def test_upload_large_file_chunking_and_no_auth_header(
    client: GraphClient, server: FakeGraphServer
) -> None:
    upload_url = f"{server.base_url}/upload/session1"

    async def stream() -> AsyncIterator[bytes]:
        yield b"a" * 5
        yield b"b" * 5

    for _ in range(3):
        server.queue("PUT", "/v1.0/upload/session1", status=202)

    progress: list[int] = []
    await client.upload_large_file(
        upload_url,
        stream(),
        total_size=10,
        chunk_size=4,
        progress_callback=progress.append,
    )

    put_requests = [r for r in server.requests if r.method == "PUT"]
    assert progress == [4, 8, 10]
    assert len(put_requests) == 3
    for request in put_requests:
        assert "Authorization" not in request.headers
    assert put_requests[0].headers["Content-Range"] == "bytes 0-3/10"
    assert put_requests[1].headers["Content-Range"] == "bytes 4-7/10"
    assert put_requests[2].headers["Content-Range"] == "bytes 8-9/10"


async def test_cancel_upload_session_swallows_errors(
    client: GraphClient, server: FakeGraphServer
) -> None:
    upload_url = f"{server.base_url}/upload/session1"
    server.queue("DELETE", "/v1.0/upload/session1", status=500)
    await client.cancel_upload_session(upload_url)  # must not raise
