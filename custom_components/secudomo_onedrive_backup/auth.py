"""App-only (client credentials) Microsoft Graph authentication.

Uses MSAL's `ConfidentialClientApplication`, authenticating either with a
certificate (preferred) or a client secret, against
`https://graph.microsoft.com/.default`. Tokens are cached in memory only by
MSAL's own internal cache; nothing is persisted to disk.
"""

from __future__ import annotations

import logging
import re
from datetime import UTC, datetime
from typing import Any

import msal
from cryptography import x509
from homeassistant.core import HomeAssistant

from .const import AUTH_TYPE_CERTIFICATE, AUTH_TYPE_CLIENT_SECRET, GRAPH_SCOPE
from .graph import GraphAuthError

_LOGGER = logging.getLogger(__name__)

_PEM_BLOCK_RE = re.compile(r"-----BEGIN ([A-Z ]+)-----.*?-----END \1-----", re.DOTALL)


def split_certificate_pem(certificate_pem: str) -> tuple[str, str]:
    """Split a combined certificate+private-key PEM blob into its two parts."""
    cert_pem: str | None = None
    key_pem: str | None = None
    for match in _PEM_BLOCK_RE.finditer(certificate_pem):
        label = match.group(1)
        block = match.group(0)
        if "PRIVATE KEY" in label:
            key_pem = block
        elif "CERTIFICATE" in label:
            cert_pem = block

    if cert_pem is None or key_pem is None:
        raise GraphAuthError(
            None,
            "certificate_pem must contain both a CERTIFICATE and a PRIVATE KEY PEM block",
        )
    return cert_pem, key_pem


def certificate_not_valid_after(certificate_pem: str) -> datetime:
    """Return the UTC expiry timestamp of the certificate in a PEM blob."""
    cert_pem, _key_pem = split_certificate_pem(certificate_pem)
    cert = x509.load_pem_x509_certificate(cert_pem.encode("utf-8"))
    try:
        return cert.not_valid_after_utc
    except AttributeError:  # older cryptography versions
        return cert.not_valid_after.replace(tzinfo=UTC)


class SecuDomoGraphAuth:
    """Acquires app-only Microsoft Graph access tokens via MSAL."""

    def __init__(
        self,
        hass: HomeAssistant,
        *,
        tenant_id: str,
        client_id: str,
        auth_type: str,
        certificate_pem: str | None = None,
        certificate_passphrase: str | None = None,
        client_secret: str | None = None,
    ) -> None:
        """Initialize the authenticator. Does not make any network calls."""
        self._hass = hass
        self._tenant_id = tenant_id
        self._client_id = client_id
        self._auth_type = auth_type
        self._certificate_pem = certificate_pem
        self._certificate_passphrase = certificate_passphrase
        self._client_secret = client_secret
        self._app: msal.ConfidentialClientApplication | None = None

    def _build_credential(self) -> dict[str, Any] | str:
        if self._auth_type == AUTH_TYPE_CERTIFICATE:
            if not self._certificate_pem:
                raise GraphAuthError(
                    None, "certificate_pem is required for auth_type=certificate"
                )
            cert_pem, key_pem = split_certificate_pem(self._certificate_pem)
            credential: dict[str, Any] = {
                "private_key": key_pem,
                "public_certificate": cert_pem,
            }
            if self._certificate_passphrase:
                credential["passphrase"] = self._certificate_passphrase
            return credential
        if self._auth_type == AUTH_TYPE_CLIENT_SECRET:
            if not self._client_secret:
                raise GraphAuthError(
                    None, "client_secret is required for auth_type=client_secret"
                )
            return self._client_secret
        raise GraphAuthError(None, f"Unknown auth_type: {self._auth_type}")

    def _get_app(self) -> msal.ConfidentialClientApplication:
        if self._app is None:
            self._app = msal.ConfidentialClientApplication(
                client_id=self._client_id,
                authority=f"https://login.microsoftonline.com/{self._tenant_id}",
                client_credential=self._build_credential(),
            )
        return self._app

    def _acquire_token(self) -> str:
        app = self._get_app()
        result = app.acquire_token_for_client(scopes=[GRAPH_SCOPE])
        if "access_token" not in result:
            error = result.get("error", "unknown_error")
            description = result.get("error_description", "")
            _LOGGER.debug("Token acquisition failed: %s: %s", error, description)
            raise GraphAuthError(None, f"{error}: {description}")
        return result["access_token"]

    async def async_get_token(self) -> str:
        """Return a valid access token, acquiring or refreshing it as needed."""
        try:
            return await self._hass.async_add_executor_job(self._acquire_token)
        except GraphAuthError:
            raise
        except Exception as err:
            raise GraphAuthError(None, str(err)) from err
