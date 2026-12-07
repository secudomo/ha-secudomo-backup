"""Tests for custom_components.secudomo_onedrive_backup.repairs."""

from __future__ import annotations

from homeassistant.helpers import issue_registry as ir
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.secudomo_onedrive_backup.const import DOMAIN
from custom_components.secudomo_onedrive_backup.models import (
    SecuDomoOneDriveRuntimeData,
)
from custom_components.secudomo_onedrive_backup.repairs import (
    _issue_id,
    async_check_certificate_expiry,
)


def _entry(hass, data) -> MockConfigEntry:
    entry = MockConfigEntry(domain=DOMAIN, data=data, unique_id="unique1")
    entry.add_to_hass(hass)
    entry.runtime_data = SecuDomoOneDriveRuntimeData(
        graph_client=None,
        auth=None,
        drive_id=data["drive_id"],
        folder_id=data["folder_id"],
    )
    return entry


async def test_no_issue_for_valid_certificate(hass, mock_entry_data) -> None:
    entry = _entry(hass, mock_entry_data)
    await async_check_certificate_expiry(hass, entry)

    registry = ir.async_get(hass)
    assert registry.async_get_issue(DOMAIN, _issue_id(entry.entry_id)) is None


async def test_warning_issue_for_expiring_certificate(
    hass, mock_entry_data, expiring_certificate_pem
) -> None:
    data = {**mock_entry_data, "certificate_pem": expiring_certificate_pem}
    entry = _entry(hass, data)
    await async_check_certificate_expiry(hass, entry)

    registry = ir.async_get(hass)
    issue = registry.async_get_issue(DOMAIN, _issue_id(entry.entry_id))
    assert issue is not None
    assert issue.severity == ir.IssueSeverity.WARNING


async def test_error_issue_and_reauth_for_expired_certificate(
    hass, mock_entry_data, expired_certificate_pem
) -> None:
    data = {**mock_entry_data, "certificate_pem": expired_certificate_pem}
    entry = _entry(hass, data)
    await async_check_certificate_expiry(hass, entry)
    await hass.async_block_till_done()

    registry = ir.async_get(hass)
    issue = registry.async_get_issue(DOMAIN, _issue_id(entry.entry_id))
    assert issue is not None
    assert issue.severity == ir.IssueSeverity.ERROR

    flows = hass.config_entries.flow.async_progress()
    assert any(flow["context"].get("source") == "reauth" for flow in flows)


async def test_no_check_for_client_secret_auth(hass, mock_entry_data) -> None:
    data = {**mock_entry_data, "auth_type": "client_secret", "client_secret": "s3cr3t"}
    data.pop("certificate_pem", None)
    entry = _entry(hass, data)
    # Must not raise even though there is no certificate_pem to parse.
    await async_check_certificate_expiry(hass, entry)

    registry = ir.async_get(hass)
    assert registry.async_get_issue(DOMAIN, _issue_id(entry.entry_id)) is None
