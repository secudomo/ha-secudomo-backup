"""Tests for custom_components.secudomo_onedrive_backup setup/unload."""

from __future__ import annotations

from types import SimpleNamespace

import pytest
from homeassistant.config_entries import ConfigEntryState
from pytest_homeassistant_custom_component.common import MockConfigEntry

import custom_components.secudomo_onedrive_backup as init_module
from custom_components.secudomo_onedrive_backup.const import DOMAIN
from custom_components.secudomo_onedrive_backup.graph import (
    DriveItem,
    GraphNotFoundError,
)


def _unique_id(data: dict) -> str:
    return f"{data['tenant_id']}_{data['drive_id']}_{data['folder_id']}"


@pytest.fixture
def setup_behavior(monkeypatch):
    behavior = SimpleNamespace(folder_error=None)

    class FakeAuth:
        def __init__(self, hass, **kwargs) -> None:
            pass

        async def async_get_token(self) -> str:
            return "token"

    class FakeClient:
        def __init__(self, session, token_provider) -> None:
            pass

        async def get_item(self, drive_id, folder_id):
            if behavior.folder_error:
                raise behavior.folder_error
            return DriveItem(id=folder_id, name="folder", size=0, is_folder=True)

    monkeypatch.setattr(init_module, "SecuDomoGraphAuth", FakeAuth)
    monkeypatch.setattr(init_module, "GraphClient", FakeClient)
    return behavior


async def test_setup_and_unload_entry(hass, setup_behavior, mock_entry_data) -> None:
    entry = MockConfigEntry(
        domain=DOMAIN, data=mock_entry_data, unique_id=_unique_id(mock_entry_data)
    )
    entry.add_to_hass(hass)

    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    assert entry.state is ConfigEntryState.LOADED
    assert entry.runtime_data.drive_id == mock_entry_data["drive_id"]

    assert await hass.config_entries.async_unload(entry.entry_id)
    await hass.async_block_till_done()
    assert entry.state is ConfigEntryState.NOT_LOADED


async def test_setup_entry_auth_failure_triggers_reauth(
    hass, setup_behavior, mock_entry_data
) -> None:
    from custom_components.secudomo_onedrive_backup.graph import GraphAuthError

    setup_behavior.folder_error = GraphAuthError(401, "expired")
    entry = MockConfigEntry(
        domain=DOMAIN, data=mock_entry_data, unique_id=_unique_id(mock_entry_data)
    )
    entry.add_to_hass(hass)

    assert not await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    assert entry.state is ConfigEntryState.SETUP_ERROR

    flows = hass.config_entries.flow.async_progress()
    assert any(flow["context"].get("source") == "reauth" for flow in flows)


async def test_setup_entry_folder_not_found_not_ready(
    hass, setup_behavior, mock_entry_data
) -> None:
    setup_behavior.folder_error = GraphNotFoundError(404, "missing")
    entry = MockConfigEntry(
        domain=DOMAIN, data=mock_entry_data, unique_id=_unique_id(mock_entry_data)
    )
    entry.add_to_hass(hass)

    assert not await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    assert entry.state is ConfigEntryState.SETUP_RETRY
