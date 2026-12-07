"""The SecuDomo OneDrive Backup integration."""

from __future__ import annotations

import logging
from datetime import datetime, timedelta

from homeassistant.const import Platform
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ConfigEntryAuthFailed, ConfigEntryNotReady
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.event import async_track_time_interval

from .auth import SecuDomoGraphAuth
from .const import (
    CONF_AUTH_TYPE,
    CONF_CERTIFICATE_PASSPHRASE,
    CONF_CERTIFICATE_PEM,
    CONF_CLIENT_ID,
    CONF_CLIENT_SECRET,
    CONF_DRIVE_ID,
    CONF_FOLDER_ID,
    CONF_TENANT_ID,
    DATA_BACKUP_AGENT_LISTENERS,
    DOMAIN,
)
from .graph import GraphAuthError, GraphClient, GraphError, GraphNotFoundError
from .models import SecuDomoOneDriveConfigEntry, SecuDomoOneDriveRuntimeData
from .repairs import async_check_certificate_expiry

PLATFORMS = [Platform.SENSOR]
CERT_CHECK_INTERVAL = timedelta(hours=24)

_LOGGER = logging.getLogger(__name__)


async def async_setup_entry(
    hass: HomeAssistant, entry: SecuDomoOneDriveConfigEntry
) -> bool:
    """Set up SecuDomo OneDrive Backup from a config entry."""
    auth = SecuDomoGraphAuth(
        hass,
        tenant_id=entry.data[CONF_TENANT_ID],
        client_id=entry.data[CONF_CLIENT_ID],
        auth_type=entry.data[CONF_AUTH_TYPE],
        certificate_pem=entry.data.get(CONF_CERTIFICATE_PEM),
        certificate_passphrase=entry.data.get(CONF_CERTIFICATE_PASSPHRASE),
        client_secret=entry.data.get(CONF_CLIENT_SECRET),
    )
    client = GraphClient(async_get_clientsession(hass), auth.async_get_token)

    drive_id = entry.data[CONF_DRIVE_ID]
    folder_id = entry.data[CONF_FOLDER_ID]

    try:
        await client.get_item(drive_id, folder_id)
    except GraphAuthError as err:
        raise ConfigEntryAuthFailed(
            translation_domain=DOMAIN, translation_key="authentication_failed"
        ) from err
    except GraphNotFoundError as err:
        raise ConfigEntryNotReady(
            translation_domain=DOMAIN,
            translation_key="failed_to_get_folder",
            translation_placeholders={"folder": folder_id},
        ) from err
    except GraphError as err:
        raise ConfigEntryNotReady(
            translation_domain=DOMAIN,
            translation_key="failed_to_get_folder",
            translation_placeholders={"folder": folder_id},
        ) from err

    entry.runtime_data = SecuDomoOneDriveRuntimeData(
        graph_client=client,
        auth=auth,
        drive_id=drive_id,
        folder_id=folder_id,
    )

    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)

    def async_notify_backup_listeners() -> None:
        for listener in hass.data.get(DATA_BACKUP_AGENT_LISTENERS, []):
            listener()

    entry.async_on_unload(entry.async_on_state_change(async_notify_backup_listeners))

    await async_check_certificate_expiry(hass, entry)

    async def _periodic_certificate_check(_now: datetime) -> None:
        await async_check_certificate_expiry(hass, entry)

    entry.async_on_unload(
        async_track_time_interval(
            hass, _periodic_certificate_check, CERT_CHECK_INTERVAL
        )
    )

    return True


async def async_unload_entry(
    hass: HomeAssistant, entry: SecuDomoOneDriveConfigEntry
) -> bool:
    """Unload a SecuDomo OneDrive Backup config entry."""
    return await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
