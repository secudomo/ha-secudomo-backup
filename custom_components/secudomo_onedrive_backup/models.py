"""Runtime data models for SecuDomo OneDrive Backup.

There is no polling coordinator: the Graph app-only permission
(`Files.SelectedOperations.Selected`) does not expose drive quota (see
`docs/graph-permissions.md`), so there is nothing to poll. The "last
successful backup" / "last upload status" sensors are instead updated
directly by the backup agent after each upload attempt.
"""

from __future__ import annotations

from dataclasses import dataclass
from datetime import datetime

from homeassistant.config_entries import ConfigEntry

from .auth import SecuDomoGraphAuth
from .graph import GraphClient


@dataclass
class SecuDomoOneDriveRuntimeData:
    """Runtime data stored on the config entry."""

    graph_client: GraphClient
    auth: SecuDomoGraphAuth
    drive_id: str
    folder_id: str
    last_backup_success: datetime | None = None
    last_backup_status: str | None = None


type SecuDomoOneDriveConfigEntry = ConfigEntry[SecuDomoOneDriveRuntimeData]
