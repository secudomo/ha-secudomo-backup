"""Tests for custom_components.secudomo_onedrive_backup.auth."""

from __future__ import annotations

from datetime import timedelta

import pytest
from homeassistant.util import dt as dt_util

from custom_components.secudomo_onedrive_backup import auth as auth_module
from custom_components.secudomo_onedrive_backup.auth import (
    GraphAuthError,
    SecuDomoGraphAuth,
    certificate_not_valid_after,
    split_certificate_pem,
)


def test_split_certificate_pem_success(certificate_pem: str) -> None:
    cert_pem, key_pem = split_certificate_pem(certificate_pem)
    assert "BEGIN CERTIFICATE" in cert_pem
    assert "END CERTIFICATE" in cert_pem
    assert "PRIVATE KEY" in key_pem


def test_split_certificate_pem_order_independent(certificate_pem: str) -> None:
    cert_pem, key_pem = split_certificate_pem(certificate_pem)
    swapped = key_pem + "\n" + cert_pem
    cert_pem_2, key_pem_2 = split_certificate_pem(swapped)
    assert cert_pem_2.strip() == cert_pem.strip()
    assert key_pem_2.strip() == key_pem.strip()


@pytest.mark.parametrize(
    "bad_pem", ["not a pem at all", "-----BEGIN CERTIFICATE-----\nonly cert"]
)
def test_split_certificate_pem_missing_parts(bad_pem: str) -> None:
    with pytest.raises(GraphAuthError):
        split_certificate_pem(bad_pem)


def test_certificate_not_valid_after(certificate_pem: str) -> None:
    not_after = certificate_not_valid_after(certificate_pem)
    # Fixture generates a certificate valid for ~400 days.
    assert not_after > dt_util.utcnow() + timedelta(days=300)


def test_certificate_not_valid_after_expired(expired_certificate_pem: str) -> None:
    not_after = certificate_not_valid_after(expired_certificate_pem)
    assert not_after < dt_util.utcnow()


async def test_async_get_token_success(hass, certificate_pem: str, monkeypatch) -> None:
    class FakeApp:
        def __init__(self, **kwargs) -> None:
            self.kwargs = kwargs

        def acquire_token_for_client(self, scopes):
            return {"access_token": "fake-token", "expires_in": 3600}

    monkeypatch.setattr(auth_module.msal, "ConfidentialClientApplication", FakeApp)

    secu_auth = SecuDomoGraphAuth(
        hass,
        tenant_id="tenant",
        client_id="client",
        auth_type="certificate",
        certificate_pem=certificate_pem,
    )
    token = await secu_auth.async_get_token()
    assert token == "fake-token"


async def test_async_get_token_failure(hass, certificate_pem: str, monkeypatch) -> None:
    class FakeApp:
        def __init__(self, **kwargs) -> None:
            pass

        def acquire_token_for_client(self, scopes):
            return {"error": "invalid_client", "error_description": "bad cert"}

    monkeypatch.setattr(auth_module.msal, "ConfidentialClientApplication", FakeApp)

    secu_auth = SecuDomoGraphAuth(
        hass,
        tenant_id="tenant",
        client_id="client",
        auth_type="certificate",
        certificate_pem=certificate_pem,
    )
    with pytest.raises(GraphAuthError):
        await secu_auth.async_get_token()


async def test_async_get_token_missing_certificate(hass) -> None:
    secu_auth = SecuDomoGraphAuth(
        hass, tenant_id="tenant", client_id="client", auth_type="certificate"
    )
    with pytest.raises(GraphAuthError):
        await secu_auth.async_get_token()


async def test_async_get_token_missing_client_secret(hass) -> None:
    secu_auth = SecuDomoGraphAuth(
        hass, tenant_id="tenant", client_id="client", auth_type="client_secret"
    )
    with pytest.raises(GraphAuthError):
        await secu_auth.async_get_token()


async def test_async_get_token_unknown_auth_type(hass) -> None:
    secu_auth = SecuDomoGraphAuth(
        hass, tenant_id="tenant", client_id="client", auth_type="bogus"
    )
    with pytest.raises(GraphAuthError):
        await secu_auth.async_get_token()
