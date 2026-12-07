"""Fixtures for SecuDomo OneDrive Backup tests."""

from __future__ import annotations

from datetime import timedelta

import pytest
from cryptography import x509
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import rsa
from cryptography.x509.oid import NameOID
from homeassistant.util import dt as dt_util

pytest_plugins = ["pytest_homeassistant_custom_component"]


@pytest.fixture(autouse=True)
def auto_enable_custom_integrations(enable_custom_integrations):
    """Enable custom integrations for every test in this suite."""
    yield


def generate_test_certificate_pem(
    *, valid_days: int = 400, expired: bool = False
) -> str:
    """Generate a self-signed certificate + private key PEM for tests."""
    key = rsa.generate_private_key(public_exponent=65537, key_size=2048)
    subject = issuer = x509.Name(
        [x509.NameAttribute(NameOID.COMMON_NAME, "secudomo-test")]
    )
    now = dt_util.utcnow()
    if expired:
        not_before = now - timedelta(days=valid_days + 10)
        not_after = now - timedelta(days=1)
    else:
        not_before = now - timedelta(days=1)
        not_after = now + timedelta(days=valid_days)

    cert = (
        x509.CertificateBuilder()
        .subject_name(subject)
        .issuer_name(issuer)
        .public_key(key.public_key())
        .serial_number(x509.random_serial_number())
        .not_valid_before(not_before)
        .not_valid_after(not_after)
        .sign(key, hashes.SHA256())
    )

    key_pem = key.private_bytes(
        encoding=serialization.Encoding.PEM,
        format=serialization.PrivateFormat.PKCS8,
        encryption_algorithm=serialization.NoEncryption(),
    ).decode("utf-8")
    cert_pem = cert.public_bytes(serialization.Encoding.PEM).decode("utf-8")
    return cert_pem + key_pem


@pytest.fixture
def certificate_pem() -> str:
    """A valid self-signed certificate+key PEM, expiring far in the future."""
    return generate_test_certificate_pem(valid_days=400)


@pytest.fixture
def expiring_certificate_pem() -> str:
    """A self-signed certificate+key PEM that expires in 10 days."""
    return generate_test_certificate_pem(valid_days=10)


@pytest.fixture
def expired_certificate_pem() -> str:
    """A self-signed certificate+key PEM that already expired."""
    return generate_test_certificate_pem(expired=True)


@pytest.fixture
def mock_entry_data(certificate_pem: str) -> dict:
    """A baseline valid config entry data dict (certificate auth)."""
    return {
        "name": "Test Customer",
        "tenant_id": "11111111-1111-1111-1111-111111111111",
        "client_id": "22222222-2222-2222-2222-222222222222",
        "auth_type": "certificate",
        "certificate_pem": certificate_pem,
        "drive_id": "DRIVE123",
        "folder_id": "FOLDER123",
    }
