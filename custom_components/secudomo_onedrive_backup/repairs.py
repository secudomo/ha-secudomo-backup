"""Certificate-expiry repair issue for SecuDomo OneDrive Backup (specification §9).

Client-secret entries have no readable expiry, so they only ever surface a
failure through the normal reauth flow (triggered from `auth.py`/`backup.py`
on a 401/403 from Graph).
"""

from __future__ import annotations

import logging

from homeassistant.core import HomeAssistant
from homeassistant.helpers import issue_registry as ir
from homeassistant.util import dt as dt_util

from .auth import certificate_not_valid_after
from .const import (
    AUTH_TYPE_CERTIFICATE,
    CERT_EXPIRY_WARNING_DAYS,
    CONF_AUTH_TYPE,
    CONF_CERTIFICATE_PEM,
    DOMAIN,
)
from .models import SecuDomoOneDriveConfigEntry

_LOGGER = logging.getLogger(__name__)


def _issue_id(entry_id: str) -> str:
    return f"certificate_expiring_{entry_id}"


async def async_check_certificate_expiry(
    hass: HomeAssistant, entry: SecuDomoOneDriveConfigEntry
) -> None:
    """Create, update, or clear the certificate-expiry repair issue for an entry."""
    if entry.data.get(CONF_AUTH_TYPE) != AUTH_TYPE_CERTIFICATE:
        return

    try:
        not_after = await hass.async_add_executor_job(
            certificate_not_valid_after, entry.data[CONF_CERTIFICATE_PEM]
        )
    except Exception:
        _LOGGER.debug(
            "Could not parse certificate expiry for %s", entry.title, exc_info=True
        )
        return

    days_left = (not_after - dt_util.utcnow()).total_seconds() / 86400

    if days_left > CERT_EXPIRY_WARNING_DAYS:
        ir.async_delete_issue(hass, DOMAIN, _issue_id(entry.entry_id))
        return

    ir.async_create_issue(
        hass,
        DOMAIN,
        _issue_id(entry.entry_id),
        is_fixable=False,
        severity=ir.IssueSeverity.ERROR if days_left <= 0 else ir.IssueSeverity.WARNING,
        translation_key="certificate_expiring",
        translation_placeholders={
            "name": entry.title,
            "expiry": not_after.date().isoformat(),
        },
    )

    if days_left <= 0:
        entry.async_start_reauth(hass)
