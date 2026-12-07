"""Constants for the SecuDomo OneDrive Backup integration."""

from collections.abc import Callable
from typing import Final

from homeassistant.util.hass_dict import HassKey

DOMAIN: Final = "secudomo_onedrive_backup"

CONF_TENANT_ID: Final = "tenant_id"
CONF_CLIENT_ID: Final = "client_id"
CONF_AUTH_TYPE: Final = "auth_type"
CONF_CERTIFICATE_PEM: Final = "certificate_pem"
CONF_CERTIFICATE_PASSPHRASE: Final = "certificate_passphrase"
CONF_CLIENT_SECRET: Final = "client_secret"
CONF_DRIVE_ID: Final = "drive_id"
CONF_FOLDER_ID: Final = "folder_id"
CONF_PROVISIONING_CODE: Final = "provisioning_code"

AUTH_TYPE_CERTIFICATE: Final = "certificate"
AUTH_TYPE_CLIENT_SECRET: Final = "client_secret"

GRAPH_BASE_URL: Final = "https://graph.microsoft.com/v1.0"
GRAPH_SCOPE: Final = "https://graph.microsoft.com/.default"

# Graph requires upload-session chunk sizes to be a multiple of 320 KiB.
UPLOAD_CHUNK_SIZE: Final = 32 * 320 * 1024  # 10 MiB

WRITE_TEST_FILENAME_PREFIX: Final = ".secudomo-write-test-"

CERT_EXPIRY_WARNING_DAYS: Final = 30

DATA_BACKUP_AGENT_LISTENERS: HassKey[list[Callable[[], None]]] = HassKey(
    f"{DOMAIN}.backup_agent_listeners"
)


def backup_event_signal(entry_id: str) -> str:
    """Return the dispatcher signal name used to notify sensors of a backup event."""
    return f"{DOMAIN}_{entry_id}_backup_event"
