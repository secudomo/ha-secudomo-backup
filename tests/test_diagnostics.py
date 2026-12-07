"""Tests for custom_components.secudomo_onedrive_backup.diagnostics."""

from __future__ import annotations

from homeassistant.util import dt as dt_util
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.secudomo_onedrive_backup.const import DOMAIN
from custom_components.secudomo_onedrive_backup.diagnostics import (
    async_get_config_entry_diagnostics,
)
from custom_components.secudomo_onedrive_backup.models import (
    SecuDomoOneDriveRuntimeData,
)


async def test_diagnostics_redacts_secrets(hass, mock_entry_data) -> None:
    entry_data = {**mock_entry_data, "client_secret": "super-secret"}
    entry = MockConfigEntry(domain=DOMAIN, data=entry_data, unique_id="unique1")
    entry.add_to_hass(hass)
    entry.runtime_data = SecuDomoOneDriveRuntimeData(
        graph_client=None,
        auth=None,
        drive_id=entry_data["drive_id"],
        folder_id=entry_data["folder_id"],
        last_backup_success=dt_util.utcnow(),
        last_backup_status="ok",
    )

    result = await async_get_config_entry_diagnostics(hass, entry)

    assert result["config"]["certificate_pem"] == "**REDACTED**"
    assert result["config"]["client_secret"] == "**REDACTED**"
    assert result["config"]["tenant_id"] == entry_data["tenant_id"]
    assert result["last_backup_status"] == "ok"
    assert result["last_backup_success"] is not None
