"""Diagnostics support for SecuDomo OneDrive Backup.

Redacts every credential field (specification §9): certificates, secrets,
passphrases. No access or ID tokens are ever stored on the config entry, so
there is nothing else to redact there.
"""

from __future__ import annotations

from typing import Any

from homeassistant.components.diagnostics import async_redact_data
from homeassistant.core import HomeAssistant

from .const import CONF_CERTIFICATE_PASSPHRASE, CONF_CERTIFICATE_PEM, CONF_CLIENT_SECRET
from .models import SecuDomoOneDriveConfigEntry

TO_REDACT = {CONF_CERTIFICATE_PEM, CONF_CERTIFICATE_PASSPHRASE, CONF_CLIENT_SECRET}


async def async_get_config_entry_diagnostics(
    hass: HomeAssistant,
    entry: SecuDomoOneDriveConfigEntry,
) -> dict[str, Any]:
    """Return diagnostics for a config entry."""
    data = {
        "config": {
            **entry.data,
            **entry.options,
        },
        "last_backup_status": entry.runtime_data.last_backup_status,
        "last_backup_success": (
            entry.runtime_data.last_backup_success.isoformat()
            if entry.runtime_data.last_backup_success
            else None
        ),
    }

    return async_redact_data(data, TO_REDACT)
