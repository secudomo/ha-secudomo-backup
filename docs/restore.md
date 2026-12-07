# Restoring a gateway after total failure

This covers restoring a SecuDomo Home Assistant gateway from a backup
stored by this integration, on a freshly installed Home Assistant instance
(e.g. after hardware failure). It assumes you still have (or can
re-provision) the customer's Entra ID app registration, certificate/secret,
and `drive_id`/`folder_id` — without those, the backups in OneDrive are
unreachable, which is the intended effect of the least-privilege design
(specification §13.1).

## Prerequisites

- A note of the customer's `tenant_id`, `client_id`, `drive_id`, and
  `folder_id` — or the base64 provisioning code produced when the customer
  was set up (see `tools/provision-customer.ps1`).
- The customer's certificate + private key (PEM), or client secret, from
  the SecuDomo password manager (specification §13.5). If the certificate
  has expired, regenerate one for the existing app registration first
  (e.g. by rerunning the certificate-generation step of
  `tools/provision-customer.ps1` against the existing app) rather than
  provisioning a new customer from scratch.
- The Home Assistant backup **encryption key** for this specific gateway,
  from the SecuDomo password manager. Without it, the backup can be
  downloaded but not restored.

## Steps

1. Install Home Assistant OS (or your usual base image) on the replacement
   hardware and complete the initial onboarding, but do **not** restore a
   backup at this point — go through full setup instead, so the frontend
   and `custom_components` directory exist.
2. Install this integration:
   - Via the HACS marketplace: add this repository by URL ("Über Link
     hinzufügen" per specification §10.3), then install
     "SecuDomo OneDrive Backup".
   - Or manually: copy `custom_components/secudomo_onedrive_backup/` into
     the new instance's `config/custom_components/` directory and restart
     Home Assistant.
3. Go to *Settings → Devices & services → Add integration* and add
   "SecuDomo OneDrive Backup". Either paste the provisioning code, or enter
   the tenant/client/certificate-or-secret/drive/folder values manually.
   The setup step runs the same folder-access and write test as initial
   provisioning (specification §6.2) — if it fails, re-check the
   certificate/secret and the folder's `write` grant before continuing.
4. Go to *Settings → System → Backups*. "SecuDomo OneDrive Backup" should
   now appear as a location, and the customer's existing backups should be
   listed (the agent lists backups directly from the folder — see
   specification §7.1 — so prior backups are visible immediately, without
   any extra import step).
5. Pick the most recent backup, choose **Restore**, and enter the backup's
   encryption key when prompted.
6. Home Assistant will restart to apply the restore. Once it comes back up,
   verify:
   - KNX, camera, and other integrations reconnect as expected.
   - The entities and automations from before the failure are present.
   - The sensors `sensor.<customer>_last_successful_backup_upload` and
     `sensor.<customer>_last_upload_status` are present and update after
     the next scheduled backup.

## If the restore target's hardware differs from the original

Home Assistant backups restore the configuration, not a disk image — this
works across different Mini PC hardware as long as the HA OS version
supports it. Re-verify local integrations that are tied to hardware
specifics (USB device paths for Zigbee/Z-Wave radios, KNX IP interface
addresses) after the restore, since those aren't guaranteed to match on
different hardware.

## If the app registration itself was lost (not just the gateway)

If the customer's Entra ID app registration was deleted (not just expired),
you cannot reach the existing backup folder with a *new* app registration
unless you re-grant it the same folder's `write` role — the folder's access
grants are tied to the specific app's service principal, not to the
customer record. Use an account with access to the SharePoint/OneDrive
directly (outside this integration) to grant a newly provisioned app
access to the existing folder, then proceed from step 2 above.
