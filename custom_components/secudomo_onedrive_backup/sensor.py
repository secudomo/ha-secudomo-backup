"""Sensors for SecuDomo OneDrive Backup (specification §9).

No storage-quota sensors: the app-only `Files.SelectedOperations.Selected`
permission is not expected to expose drive quota (see
`docs/graph-permissions.md`). Both sensors below are updated by the backup
agent itself after each upload attempt, not polled from Graph.
"""

from __future__ import annotations

import logging
from datetime import datetime
from typing import override

from homeassistant.components.sensor import SensorDeviceClass, SensorEntity
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.device_registry import DeviceEntryType, DeviceInfo
from homeassistant.helpers.dispatcher import async_dispatcher_connect
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback
from homeassistant.helpers.restore_state import RestoreEntity
from homeassistant.util import dt as dt_util

from .const import DOMAIN, backup_event_signal
from .models import SecuDomoOneDriveConfigEntry

_LOGGER = logging.getLogger(__name__)
PARALLEL_UPDATES = 0


def _device_info(entry: SecuDomoOneDriveConfigEntry) -> DeviceInfo:
    return DeviceInfo(
        entry_type=DeviceEntryType.SERVICE,
        name=entry.title,
        identifiers={(DOMAIN, entry.entry_id)},
        manufacturer="SecuDomo",
        model="OneDrive Backup",
    )


async def async_setup_entry(
    hass: HomeAssistant,
    entry: SecuDomoOneDriveConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    """Set up SecuDomo OneDrive Backup sensors based on a config entry."""
    async_add_entities(
        [
            SecuDomoLastBackupSensor(entry),
            SecuDomoLastStatusSensor(entry),
        ]
    )


class _SecuDomoBaseSensor(RestoreEntity, SensorEntity):
    """Base class for the push-updated backup status sensors."""

    _attr_has_entity_name = True
    _attr_should_poll = False
    _attr_entity_registry_enabled_default = True

    def __init__(self, entry: SecuDomoOneDriveConfigEntry) -> None:
        """Initialize the sensor."""
        self._entry = entry
        self._attr_device_info = _device_info(entry)

    async def async_added_to_hass(self) -> None:
        """Subscribe to backup events. Subclasses restore prior state first."""
        await super().async_added_to_hass()
        self.async_on_remove(
            async_dispatcher_connect(
                self.hass,
                backup_event_signal(self._entry.entry_id),
                self._handle_update,
            )
        )

    @callback
    def _handle_update(self) -> None:
        self.async_write_ha_state()


class SecuDomoLastBackupSensor(_SecuDomoBaseSensor):
    """Timestamp of the last successful backup upload."""

    _attr_translation_key = "last_successful_backup"
    _attr_device_class = SensorDeviceClass.TIMESTAMP

    def __init__(self, entry: SecuDomoOneDriveConfigEntry) -> None:
        """Initialize the sensor."""
        super().__init__(entry)
        self._attr_unique_id = f"{entry.entry_id}_last_successful_backup"

    @property
    @override
    def native_value(self) -> datetime | None:
        """Return the timestamp of the last successful upload."""
        return self._entry.runtime_data.last_backup_success

    async def async_added_to_hass(self) -> None:
        """Restore the last known timestamp across restarts, then subscribe."""
        await super().async_added_to_hass()
        if self._entry.runtime_data.last_backup_success is None and (
            last_state := await self.async_get_last_state()
        ):
            try:
                self._entry.runtime_data.last_backup_success = dt_util.parse_datetime(
                    last_state.state
                )
            except (TypeError, ValueError):
                pass


class SecuDomoLastStatusSensor(_SecuDomoBaseSensor):
    """Status (`ok`/`error`) of the last backup upload attempt."""

    _attr_translation_key = "last_upload_status"
    _attr_device_class = SensorDeviceClass.ENUM
    _attr_options = ["ok", "error"]  # noqa: RUF012 - overrides a non-ClassVar _attr_* on SensorEntity

    def __init__(self, entry: SecuDomoOneDriveConfigEntry) -> None:
        """Initialize the sensor."""
        super().__init__(entry)
        self._attr_unique_id = f"{entry.entry_id}_last_upload_status"

    @property
    @override
    def native_value(self) -> str | None:
        """Return the status of the last upload attempt."""
        return self._entry.runtime_data.last_backup_status

    async def async_added_to_hass(self) -> None:
        """Restore the last known status across restarts, then subscribe."""
        await super().async_added_to_hass()
        if (
            self._entry.runtime_data.last_backup_status is None
            and (last_state := await self.async_get_last_state())
            and last_state.state in self._attr_options
        ):
            self._entry.runtime_data.last_backup_status = last_state.state
