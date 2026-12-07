"""Tests for custom_components.secudomo_onedrive_backup.config_flow."""

from __future__ import annotations

import base64
import json
from types import SimpleNamespace

import pytest
from homeassistant.data_entry_flow import FlowResultType
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.secudomo_onedrive_backup import config_flow as config_flow_module
from custom_components.secudomo_onedrive_backup.auth import GraphAuthError
from custom_components.secudomo_onedrive_backup.const import DOMAIN
from custom_components.secudomo_onedrive_backup.graph import (
    DriveItem,
    GraphError,
    GraphNotFoundError,
)


def _unique_id(data: dict) -> str:
    return f"{data['tenant_id']}_{data['drive_id']}_{data['folder_id']}"


@pytest.fixture
def flow_behavior(monkeypatch):
    """Patch SecuDomoGraphAuth/GraphClient used by the config flow with fakes."""
    behavior = SimpleNamespace(token_error=None, folder_error=None, write_error=None)

    class FakeAuth:
        def __init__(self, hass, **kwargs) -> None:
            pass

        async def async_get_token(self) -> str:
            if behavior.token_error:
                raise behavior.token_error
            return "token"

    class FakeClient:
        def __init__(self, session, token_provider) -> None:
            pass

        async def get_item(self, drive_id, folder_id):
            if behavior.folder_error:
                raise behavior.folder_error
            return DriveItem(id=folder_id, name="folder", size=0, is_folder=True)

        async def upload_small_file(self, drive_id, folder_id, filename, content):
            if behavior.write_error:
                raise behavior.write_error
            return DriveItem(id="x", name=filename, size=0, is_folder=False)

        async def delete_item(self, drive_id, folder_id, filename) -> None:
            return None

    monkeypatch.setattr(config_flow_module, "SecuDomoGraphAuth", FakeAuth)
    monkeypatch.setattr(config_flow_module, "GraphClient", FakeClient)
    return behavior


async def test_user_flow_success(hass, flow_behavior, mock_entry_data) -> None:
    result = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": "user"}
    )
    assert result["type"] is FlowResultType.FORM
    assert result["step_id"] == "user"

    result2 = await hass.config_entries.flow.async_configure(
        result["flow_id"], mock_entry_data
    )

    assert result2["type"] is FlowResultType.CREATE_ENTRY
    assert result2["title"] == mock_entry_data["name"]
    assert result2["data"]["drive_id"] == mock_entry_data["drive_id"]
    assert "client_secret" not in result2["data"]
    assert "provisioning_code" not in result2["data"]


async def test_user_flow_invalid_auth(hass, flow_behavior, mock_entry_data) -> None:
    flow_behavior.token_error = GraphAuthError(401, "bad credentials")
    result = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": "user"}
    )
    result2 = await hass.config_entries.flow.async_configure(
        result["flow_id"], mock_entry_data
    )
    assert result2["type"] is FlowResultType.FORM
    assert result2["errors"] == {"base": "invalid_auth"}


async def test_user_flow_folder_not_found(hass, flow_behavior, mock_entry_data) -> None:
    flow_behavior.folder_error = GraphNotFoundError(404, "not found")
    result = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": "user"}
    )
    result2 = await hass.config_entries.flow.async_configure(
        result["flow_id"], mock_entry_data
    )
    assert result2["errors"] == {"base": "folder_not_found"}


async def test_user_flow_access_denied(hass, flow_behavior, mock_entry_data) -> None:
    flow_behavior.folder_error = GraphError(403, "denied")
    result = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": "user"}
    )
    result2 = await hass.config_entries.flow.async_configure(
        result["flow_id"], mock_entry_data
    )
    assert result2["errors"] == {"base": "access_denied"}


async def test_user_flow_write_failed(hass, flow_behavior, mock_entry_data) -> None:
    flow_behavior.write_error = GraphError(500, "fail")
    result = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": "user"}
    )
    result2 = await hass.config_entries.flow.async_configure(
        result["flow_id"], mock_entry_data
    )
    assert result2["errors"] == {"base": "write_failed"}


async def test_user_flow_missing_certificate(
    hass, flow_behavior, mock_entry_data
) -> None:
    data = {**mock_entry_data, "certificate_pem": ""}
    result = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": "user"}
    )
    result2 = await hass.config_entries.flow.async_configure(result["flow_id"], data)
    assert result2["errors"] == {"certificate_pem": "certificate_required"}


async def test_user_flow_duplicate(hass, flow_behavior, mock_entry_data) -> None:
    entry = MockConfigEntry(
        domain=DOMAIN, data=mock_entry_data, unique_id=_unique_id(mock_entry_data)
    )
    entry.add_to_hass(hass)

    result = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": "user"}
    )
    result2 = await hass.config_entries.flow.async_configure(
        result["flow_id"], mock_entry_data
    )
    assert result2["type"] is FlowResultType.ABORT
    assert result2["reason"] == "already_configured"


async def test_user_flow_provisioning_code(
    hass, flow_behavior, mock_entry_data
) -> None:
    code_payload = {
        key: mock_entry_data[key]
        for key in (
            "tenant_id",
            "client_id",
            "auth_type",
            "certificate_pem",
            "drive_id",
            "folder_id",
        )
    }
    code = base64.b64encode(json.dumps(code_payload).encode()).decode()

    result = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": "user"}
    )
    result2 = await hass.config_entries.flow.async_configure(
        result["flow_id"],
        {
            "provisioning_code": code,
            "name": "Provisioned Customer",
            "tenant_id": "",
            "client_id": "",
            "auth_type": "certificate",
            "certificate_pem": "",
            "drive_id": "",
            "folder_id": "",
        },
    )

    assert result2["type"] is FlowResultType.CREATE_ENTRY
    assert result2["data"]["drive_id"] == mock_entry_data["drive_id"]
    assert result2["data"]["folder_id"] == mock_entry_data["folder_id"]


async def test_user_flow_invalid_provisioning_code(
    hass, flow_behavior, mock_entry_data
) -> None:
    data = {**mock_entry_data, "provisioning_code": "not-valid-base64-json!!"}
    result = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": "user"}
    )
    result2 = await hass.config_entries.flow.async_configure(result["flow_id"], data)
    assert result2["errors"] == {"base": "invalid_provisioning_code"}


async def test_reauth_flow_success(hass, flow_behavior, mock_entry_data) -> None:
    entry = MockConfigEntry(
        domain=DOMAIN, data=mock_entry_data, unique_id=_unique_id(mock_entry_data)
    )
    entry.add_to_hass(hass)

    result = await entry.start_reauth_flow(hass)
    assert result["step_id"] == "reauth_confirm"

    result2 = await hass.config_entries.flow.async_configure(
        result["flow_id"],
        {
            "auth_type": "certificate",
            "certificate_pem": mock_entry_data["certificate_pem"],
        },
    )
    assert result2["type"] is FlowResultType.ABORT
    assert result2["reason"] == "reauth_successful"


async def test_reauth_flow_invalid_auth(hass, flow_behavior, mock_entry_data) -> None:
    entry = MockConfigEntry(
        domain=DOMAIN, data=mock_entry_data, unique_id=_unique_id(mock_entry_data)
    )
    entry.add_to_hass(hass)
    flow_behavior.token_error = GraphAuthError(401, "still bad")

    result = await entry.start_reauth_flow(hass)
    result2 = await hass.config_entries.flow.async_configure(
        result["flow_id"],
        {
            "auth_type": "certificate",
            "certificate_pem": mock_entry_data["certificate_pem"],
        },
    )
    assert result2["type"] is FlowResultType.FORM
    assert result2["errors"] == {"base": "invalid_auth"}


async def test_reconfigure_flow_updates_name(
    hass, flow_behavior, mock_entry_data
) -> None:
    entry = MockConfigEntry(
        domain=DOMAIN,
        data=mock_entry_data,
        unique_id=_unique_id(mock_entry_data),
        title=mock_entry_data["name"],
    )
    entry.add_to_hass(hass)

    result = await entry.start_reconfigure_flow(hass)
    assert result["step_id"] == "reconfigure"

    new_data = {**mock_entry_data, "name": "Renamed Customer"}
    result2 = await hass.config_entries.flow.async_configure(
        result["flow_id"], new_data
    )

    assert result2["type"] is FlowResultType.ABORT
    assert result2["reason"] == "reconfigure_successful"
    assert entry.title == "Renamed Customer"
