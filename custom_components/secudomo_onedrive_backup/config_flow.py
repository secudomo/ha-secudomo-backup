"""Config flow for SecuDomo OneDrive Backup.

Implements the setup, reauth, and reconfigure steps from specification §6:
tenant/app/folder entry, app-only credential validation (token, folder GET,
write test), and an optional base64-JSON "provisioning code" that prefills
the form (produced by `tools/provision-customer.ps1`).
"""

from __future__ import annotations

import base64
import binascii
import json
import logging
import uuid
from typing import Any

import probatio
from homeassistant.config_entries import ConfigFlow, ConfigFlowResult
from homeassistant.const import CONF_NAME
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.selector import (
    SelectSelector,
    SelectSelectorConfig,
    SelectSelectorMode,
    TextSelector,
    TextSelectorConfig,
    TextSelectorType,
)

from .auth import GraphAuthError, SecuDomoGraphAuth
from .const import (
    AUTH_TYPE_CERTIFICATE,
    AUTH_TYPE_CLIENT_SECRET,
    CONF_AUTH_TYPE,
    CONF_CERTIFICATE_PASSPHRASE,
    CONF_CERTIFICATE_PEM,
    CONF_CLIENT_ID,
    CONF_CLIENT_SECRET,
    CONF_DRIVE_ID,
    CONF_FOLDER_ID,
    CONF_PROVISIONING_CODE,
    CONF_TENANT_ID,
    DOMAIN,
    WRITE_TEST_FILENAME_PREFIX,
)
from .graph import GraphClient, GraphError, GraphNotFoundError

_LOGGER = logging.getLogger(__name__)

PROVISIONED_FIELDS = (
    CONF_NAME,
    CONF_TENANT_ID,
    CONF_CLIENT_ID,
    CONF_AUTH_TYPE,
    CONF_CERTIFICATE_PEM,
    CONF_CERTIFICATE_PASSPHRASE,
    CONF_CLIENT_SECRET,
    CONF_DRIVE_ID,
    CONF_FOLDER_ID,
)

AUTH_TYPE_SELECTOR = SelectSelector(
    SelectSelectorConfig(
        options=[AUTH_TYPE_CERTIFICATE, AUTH_TYPE_CLIENT_SECRET],
        mode=SelectSelectorMode.DROPDOWN,
        translation_key=CONF_AUTH_TYPE,
    )
)
MULTILINE_TEXT = TextSelector(TextSelectorConfig(multiline=True))
PASSWORD_TEXT = TextSelector(TextSelectorConfig(type=TextSelectorType.PASSWORD))


def _unique_id(data: dict[str, Any]) -> str:
    return f"{data[CONF_TENANT_ID]}_{data[CONF_DRIVE_ID]}_{data[CONF_FOLDER_ID]}"


def _strip(data: dict[str, Any]) -> dict[str, Any]:
    """Drop the field for the auth method that was not selected, and empty values."""
    cleaned = dict(data)
    cleaned.pop(CONF_PROVISIONING_CODE, None)
    if cleaned.get(CONF_AUTH_TYPE) == AUTH_TYPE_CERTIFICATE:
        cleaned.pop(CONF_CLIENT_SECRET, None)
    else:
        cleaned.pop(CONF_CERTIFICATE_PEM, None)
        cleaned.pop(CONF_CERTIFICATE_PASSPHRASE, None)
    return {key: value for key, value in cleaned.items() if value not in (None, "")}


def _decode_provisioning_code(code: str) -> dict[str, Any]:
    try:
        payload = base64.b64decode(code, validate=True)
        data = json.loads(payload)
    except (binascii.Error, ValueError, UnicodeDecodeError) as err:
        raise probatio.Invalid("invalid_provisioning_code") from err
    if not isinstance(data, dict):
        raise probatio.Invalid("invalid_provisioning_code")
    return {key: data[key] for key in PROVISIONED_FIELDS if key in data}


def _user_schema(defaults: dict[str, Any] | None = None) -> probatio.Schema:
    defaults = defaults or {}
    return probatio.Schema(
        {
            probatio.Optional(
                CONF_PROVISIONING_CODE, default=defaults.get(CONF_PROVISIONING_CODE, "")
            ): MULTILINE_TEXT,
            probatio.Required(CONF_NAME, default=defaults.get(CONF_NAME, "")): str,
            probatio.Required(
                CONF_TENANT_ID, default=defaults.get(CONF_TENANT_ID, "")
            ): str,
            probatio.Required(
                CONF_CLIENT_ID, default=defaults.get(CONF_CLIENT_ID, "")
            ): str,
            probatio.Required(
                CONF_AUTH_TYPE,
                default=defaults.get(CONF_AUTH_TYPE, AUTH_TYPE_CERTIFICATE),
            ): AUTH_TYPE_SELECTOR,
            probatio.Optional(
                CONF_CERTIFICATE_PEM, default=defaults.get(CONF_CERTIFICATE_PEM, "")
            ): MULTILINE_TEXT,
            probatio.Optional(
                CONF_CERTIFICATE_PASSPHRASE,
                default=defaults.get(CONF_CERTIFICATE_PASSPHRASE, ""),
            ): PASSWORD_TEXT,
            probatio.Optional(
                CONF_CLIENT_SECRET, default=defaults.get(CONF_CLIENT_SECRET, "")
            ): PASSWORD_TEXT,
            probatio.Required(
                CONF_DRIVE_ID, default=defaults.get(CONF_DRIVE_ID, "")
            ): str,
            probatio.Required(
                CONF_FOLDER_ID, default=defaults.get(CONF_FOLDER_ID, "")
            ): str,
        }
    )


def _reauth_schema(defaults: dict[str, Any] | None = None) -> probatio.Schema:
    defaults = defaults or {}
    return probatio.Schema(
        {
            probatio.Required(
                CONF_AUTH_TYPE,
                default=defaults.get(CONF_AUTH_TYPE, AUTH_TYPE_CERTIFICATE),
            ): AUTH_TYPE_SELECTOR,
            probatio.Optional(CONF_CERTIFICATE_PEM, default=""): MULTILINE_TEXT,
            probatio.Optional(CONF_CERTIFICATE_PASSPHRASE, default=""): PASSWORD_TEXT,
            probatio.Optional(CONF_CLIENT_SECRET, default=""): PASSWORD_TEXT,
        }
    )


class SecuDomoOneDriveConfigFlow(ConfigFlow, domain=DOMAIN):
    """Config flow for SecuDomo OneDrive Backup."""

    VERSION = 1

    def __init__(self) -> None:
        """Initialize the config flow."""
        self._reauth_data: dict[str, Any] = {}

    async def _async_validate(self, data: dict[str, Any]) -> dict[str, str]:
        """Validate credentials and folder access per specification §6.2."""
        auth_type: str = data[CONF_AUTH_TYPE]
        if auth_type == AUTH_TYPE_CERTIFICATE and not data.get(CONF_CERTIFICATE_PEM):
            return {CONF_CERTIFICATE_PEM: "certificate_required"}
        if auth_type == AUTH_TYPE_CLIENT_SECRET and not data.get(CONF_CLIENT_SECRET):
            return {CONF_CLIENT_SECRET: "client_secret_required"}

        auth = SecuDomoGraphAuth(
            self.hass,
            tenant_id=data[CONF_TENANT_ID],
            client_id=data[CONF_CLIENT_ID],
            auth_type=auth_type,
            certificate_pem=data.get(CONF_CERTIFICATE_PEM) or None,
            certificate_passphrase=data.get(CONF_CERTIFICATE_PASSPHRASE) or None,
            client_secret=data.get(CONF_CLIENT_SECRET) or None,
        )

        try:
            await auth.async_get_token()
        except GraphAuthError:
            _LOGGER.debug("Token acquisition failed", exc_info=True)
            return {"base": "invalid_auth"}

        client = GraphClient(async_get_clientsession(self.hass), auth.async_get_token)

        try:
            await client.get_item(data[CONF_DRIVE_ID], data[CONF_FOLDER_ID])
        except GraphNotFoundError:
            return {"base": "folder_not_found"}
        except GraphError:
            _LOGGER.debug("Folder lookup failed", exc_info=True)
            return {"base": "access_denied"}

        test_filename = f"{WRITE_TEST_FILENAME_PREFIX}{uuid.uuid4()}"
        try:
            await client.upload_small_file(
                data[CONF_DRIVE_ID], data[CONF_FOLDER_ID], test_filename, b""
            )
            await client.delete_item(
                data[CONF_DRIVE_ID], data[CONF_FOLDER_ID], test_filename
            )
        except GraphError:
            _LOGGER.debug("Write test failed", exc_info=True)
            return {"base": "write_failed"}

        return {}

    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Handle the initial setup step."""
        errors: dict[str, str] = {}
        defaults: dict[str, Any] = {}

        if user_input is not None:
            data = dict(user_input)
            code = data.pop(CONF_PROVISIONING_CODE, "") or ""
            if code:
                try:
                    decoded = _decode_provisioning_code(code)
                except probatio.Invalid:
                    errors["base"] = "invalid_provisioning_code"
                    decoded = {}
                for key, value in decoded.items():
                    if not data.get(key):
                        data[key] = value

            if not errors:
                errors = await self._async_validate(data)

            if not errors:
                await self.async_set_unique_id(_unique_id(data))
                self._abort_if_unique_id_configured()
                return self.async_create_entry(title=data[CONF_NAME], data=_strip(data))

            defaults = data

        return self.async_show_form(
            step_id="user", data_schema=_user_schema(defaults), errors=errors
        )

    async def async_step_reauth(self, entry_data: dict[str, Any]) -> ConfigFlowResult:
        """Start the reauth flow."""
        self._reauth_data = dict(entry_data)
        return await self.async_step_reauth_confirm()

    async def async_step_reauth_confirm(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Ask for a new certificate or client secret and revalidate."""
        errors: dict[str, str] = {}

        if user_input is not None:
            data = {**self._reauth_data, **user_input}
            errors = await self._async_validate(data)
            if not errors:
                return self.async_update_reload_and_abort(
                    self._get_reauth_entry(), data=_strip(data)
                )

        return self.async_show_form(
            step_id="reauth_confirm",
            data_schema=_reauth_schema(user_input or self._reauth_data),
            errors=errors,
        )

    async def async_step_reconfigure(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Change the display name, credentials, or target folder."""
        entry = self._get_reconfigure_entry()
        errors: dict[str, str] = {}
        defaults = {**entry.data, **(user_input or {})}

        if user_input is not None:
            data = {**entry.data, **user_input}
            errors = await self._async_validate(data)
            if not errors:
                new_unique_id = _unique_id(data)
                if new_unique_id != entry.unique_id:
                    await self.async_set_unique_id(new_unique_id)
                    self._abort_if_unique_id_configured()
                return self.async_update_reload_and_abort(
                    entry, title=data[CONF_NAME], data=_strip(data)
                )

        return self.async_show_form(
            step_id="reconfigure", data_schema=_user_schema(defaults), errors=errors
        )
