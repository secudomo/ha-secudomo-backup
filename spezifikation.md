# Spezifikation: `ha-secudomo-onedrive-backup`

Home-Assistant-Custom-Integration, die als **Backup-Agent** tägliche Home-Assistant-Backups in einen **einzelnen, fest zugewiesenen OneDrive-for-Business-/SharePoint-Ordner** hochlädt – mit **App-only-Authentifizierung** und **Least-Privilege-Berechtigung pro Kunde**.

> Dieses Dokument richtet sich an den implementierenden Agenten. Code, Kommentare, Commit-Messages und die README auf Englisch; UI-Texte (Config Flow, Fehlermeldungen) auf Englisch **und** Deutsch.

---

## 1. Kontext und Ziel

SecuDomo (Sicherheitstechnik, Netzwerk, Smarthome) installiert bei Kunden vorkonfigurierte Home-Assistant-Gateways (Home Assistant OS auf Mini-PC, KNX-Anbindung, Kameras). Jedes Gateway soll **täglich automatisch ein Backup** auf SecuDomos Microsoft-365-Speicher ablegen.

Die eingebaute Integration `onedrive_for_business` (seit HA 2026.3) ist dafür ungeeignet, weil sie
- delegierte OAuth-Anmeldung eines Benutzers nutzt und
- die Berechtigung `Files.ReadWrite.All` verlangt → jede Kundenbox hätte Vollzugriff auf das gesamte OneDrive des angemeldeten Benutzers inkl. der Backups aller anderen Kunden.

**Ziel:** Ein Fork dieser Integration als Custom Integration, die stattdessen
- **App-only (Client Credentials)** mit **Zertifikat** (optional Client Secret) authentifiziert,
- ausschließlich die Graph-Berechtigung **`Files.SelectedOperations.Selected` (Application)** nutzt,
- pro Kunde **eine eigene App-Registrierung** verwendet, die nur auf **einen Ordner** Schreibzugriff hat,
- sich nahtlos in das Backup-System von Home Assistant einfügt (Zeitplan, Aufbewahrung, Verschlüsselung, Wiederherstellung über die UI).

Damit sind Kunden voneinander isoliert: Eine kompromittierte Box kann höchstens ihren eigenen Backup-Ordner lesen/schreiben.

---

## 2. Namen und Identifikatoren

| Element | Wert |
|---|---|
| GitHub-Repo | `ha-secudomo-onedrive-backup` (öffentlich; Entwicklung in SecuDomo-GitLab, Push-Mirror nach GitHub) |
| Integration-Domain | `secudomo_onedrive_backup` |
| Anzeigename | `SecuDomo OneDrive Backup` |
| Backup-Agent-Name (UI) | `SecuDomo OneDrive Backup (<Anzeigename des Eintrags>)` |
| Lizenz | Apache-2.0 (wie Home Assistant Core); Upstream-Copyright und Lizenzhinweis beibehalten, Änderungen in `NOTICE` vermerken |

Die Domain darf **nicht** `onedrive_for_business` heißen (würde die Core-Integration überschreiben).

---

## 3. Ausgangsbasis (Fork)

1. Quelle: `home-assistant/core`, Ordner `homeassistant/components/onedrive_for_business/` (Stand der aktuellen stabilen HA-Version; Commit-Hash in `NOTICE` dokumentieren).
2. Nach `custom_components/secudomo_onedrive_backup/` kopieren, Domain überall umbenennen.
3. Übernehmen, soweit sinnvoll: Backup-Agent-Logik (Upload-Session, Fortschritt, Metadaten, Auflisten, Download, Löschen), Tests als Vorlage.
4. Ersetzen: komplette OAuth2-/Application-Credentials-Logik, Config Flow, Ordner-Ermittlung.
5. **Zu prüfen:** Welche Python-Bibliothek nutzt die Upstream-Integration für Graph (siehe `manifest.json` → `requirements`)? Falls sie App-only-Tokens bzw. das Ansprechen eines Ordners per Drive-ID + Item-ID nicht sauber unterstützt, eine **schlanke eigene Graph-Client-Klasse** auf Basis von `aiohttp` (`homeassistant.helpers.aiohttp_client.async_get_clientsession`) implementieren. Keine schweren SDKs (z. B. kein `msgraph-sdk`), wenn vermeidbar.

---

## 4. Authentifizierung

- **Flow:** OAuth 2.0 Client Credentials gegen `https://login.microsoftonline.com/{tenant_id}/oauth2/v2.0/token`, Scope `https://graph.microsoft.com/.default`.
- **Bevorzugt Zertifikat** (Client Assertion, JWT signiert mit privatem Schlüssel), alternativ **Client Secret**.
- Bibliothek: `msal` (`ConfidentialClientApplication`) – blockierende Aufrufe über `hass.async_add_executor_job` ausführen. Alternativ eigene JWT-Assertion mit `cryptography`/`PyJWT`, falls schlanker.
- Token im Speicher cachen, rechtzeitig vor Ablauf erneuern. Keine Tokens persistieren.
- Bei `401`/`403` aus Graph oder Token-Fehler (`invalid_client`, abgelaufenes Zertifikat/Secret): `ConfigEntryAuthFailed` auslösen → **Reauth-Flow**.
- **Niemals** Tokens, Secrets oder private Schlüssel loggen. Diagnostics müssen diese Felder redigieren.

---

## 5. Microsoft-Graph-Berechtigungsmodell

- Pro Kunde **eine** App-Registrierung in Entra ID (Single Tenant).
- API-Berechtigung: **`Files.SelectedOperations.Selected`** (Application), Admin Consent erteilt. **Keine** weiteren Graph-Berechtigungen (insb. kein `Files.ReadWrite.All`, kein `Sites.Read.All`).
- Auf dem Kundenordner (DriveItem) wird der App per `POST /drives/{drive-id}/items/{item-id}/permissions` die Rolle **`write`** gewährt.
- Konsequenz: Die App kann **nicht suchen** und keine Drives auflisten. Alle Aufrufe müssen über **`drive_id` + `folder_item_id`** adressiert werden.

**Vom Agenten früh zu verifizieren (Spike, Ergebnisse in `docs/graph-permissions.md` dokumentieren):**
1. Erlaubt die Rolle `write` auf dem Ordner: Kinder auflisten, neue Dateien anlegen (inkl. `createUploadSession` für einen noch nicht existierenden Dateinamen), Dateien herunterladen, Dateien löschen?
2. Funktionieren `GET /drives/{drive-id}/items/{folder-id}/children` und `GET /drives/{drive-id}/items/{folder-id}` mit dieser Berechtigung?
3. Kann die App Quota-Informationen des Drives lesen? (Erwartung: nein → keine Speicher-Sensoren, siehe §9.)
4. Verhalten bei Unterordnern (falls nötig).

Falls Punkt 1 teilweise scheitert: Alternativen dokumentieren (z. B. Rolle `owner` auf dem Ordner, `ListItems.SelectedOperations.Selected`) und vor Umsetzung mit SecuDomo abstimmen.

---

## 6. Config Flow

### 6.1 Einrichtung (`user`-Step)
Felder:
| Feld | Pflicht | Hinweis |
|---|---|---|
| `name` | ja | Anzeigename, z. B. Kundennummer/Kundenname |
| `tenant_id` | ja | GUID |
| `client_id` | ja | GUID |
| `auth_type` | ja | `certificate` (Default) oder `client_secret` |
| `certificate_pem` | bei Zertifikat | Zertifikat **und** privater Schlüssel als PEM (mehrzeiliges Textfeld); optional Passphrase |
| `client_secret` | bei Secret | Passwortfeld |
| `drive_id` | ja | Drive-ID der Dokumentbibliothek/des OneDrive |
| `folder_id` | ja | DriveItem-ID des Kundenordners |

Optional (Komfort): Ein einzelnes Feld **„Provisioning-Code“**, das ein vom Provisioning-Skript (§11) erzeugtes Base64-JSON mit allen obigen Werten akzeptiert und die Felder vorbefüllt.

### 6.2 Validierung beim Absenden
1. Token abrufen (Fehler → `invalid_auth`).
2. `GET` auf den Ordner (Fehler → `folder_not_found` / `access_denied`).
3. Schreibtest: kleine Datei `.secudomo-write-test-<uuid>` anlegen und wieder löschen (Fehler → `write_failed`).
4. `unique_id` = `f"{tenant_id}_{drive_id}_{folder_id}"`; Duplikate abbrechen (`already_configured`).

### 6.3 Weitere Flows
- **Reauth:** neues Zertifikat/Secret eingeben, gleiche Validierung.
- **Reconfigure:** Zertifikat/Secret oder Anzeigename ändern, ohne Eintrag neu anzulegen. `drive_id`/`folder_id` nur ändern, wenn Validierung erfolgreich.
- Mehrere Einträge zulassen (z. B. Wechsel des Ziels), jeder Eintrag = ein Backup-Agent.

### 6.4 Speicherung
Werte in `entry.data`. Hinweis in README: HA speichert Config-Entries unverschlüsselt in `.storage`; Zugriffsschutz erfolgt über das Gerät selbst. Das Zertifikat ist auf **einen** Ordner beschränkt, Schaden im Kompromittierungsfall ist dadurch begrenzt.

---

## 7. Backup-Agent (`backup.py`)

Gemäß Home-Assistant-Developer-Docs „Backup platform“:

- `async_get_backup_agents(hass) -> list[BackupAgent]` – ein Agent pro geladenem Config Entry.
- `async_register_backup_agents_listener(hass, *, listener, **kwargs)` – Listener speichern; in `async_setup_entry`/`async_unload_entry` auslösen, damit Agents neu geladen werden.
- Klasse `SecuDomoOneDriveBackupAgent(BackupAgent)` mit `domain`, `name`, `unique_id` (= Entry-ID) und:

| Methode | Verhalten |
|---|---|
| `async_upload_backup(*, open_stream, backup, on_progress, **kwargs)` | Metadaten-JSON schreiben, dann Backup-Datei per Upload-Session in Chunks hochladen, `on_progress(bytes_uploaded=…)` nach jedem Chunk |
| `async_download_backup(backup_id, **kwargs) -> AsyncIterator[bytes]` | Datei streamen (nicht komplett in den Speicher laden) |
| `async_list_backups(**kwargs) -> list[AgentBackup]` | Kinder des Ordners listen, **nur Metadaten-JSONs** laden und in `AgentBackup` umwandeln |
| `async_get_backup(backup_id, **kwargs) -> AgentBackup` | Metadaten des Backups laden; nicht vorhanden → `BackupNotFound` |
| `async_delete_backup(backup_id, **kwargs)` | Backup-Datei **und** Metadaten löschen; nicht vorhanden → `BackupNotFound` |

### 7.1 Dateischema im Ordner
- Backup: `{backup_id}.tar`
- Metadaten: `{backup_id}.metadata.json` mit
  ```json
  { "metadata_version": 1, "backup_file": "<backup_id>.tar", "backup": <AgentBackup.as_dict()> }
  ```
- Beim Auflisten Dateien ohne passende Metadaten ignorieren (und loggen auf `debug`).
- Optional: Upstream-Schema übernehmen, falls es gleichwertig ist – dann bitte dokumentieren.

### 7.2 Upload-Details
- `POST /drives/{drive-id}/items/{folder-id}:/{filename}:/createUploadSession` mit `item.@microsoft.graph.conflictBehavior = "replace"`.
- Chunkgröße: Vielfaches von **320 KiB**, Standard **10 MiB** (= 32 × 320 KiB), als Konstante.
- Upload-URL **ohne** Authorization-Header ansprechen (Graph-Vorgabe für Upload-Sessions).
- Retries mit exponentiellem Backoff bei `5xx`, Netzwerkfehlern und `429` (`Retry-After` respektieren); bei Abbruch Session per `DELETE` aufräumen.
- Reihenfolge: Erst Backup-Datei, dann Metadaten – damit kein Metadatum auf ein unvollständiges Backup zeigt.
- Verschlüsselung erledigt HA Core; der Agent erhält den fertigen Stream und verändert ihn nicht.

### 7.3 Fehlerbehandlung
- Alle Fehler als `BackupAgentError` (bzw. Unterklassen) nach außen geben; keine anderen Exceptions aus dem Agent herauslassen.
- `401/403` → zusätzlich Reauth auslösen.
- Throttling (`429`) und `503` sauber behandeln.

### 7.4 Pre/Post-Hooks
Nicht benötigt.

---

## 8. Aufbewahrung und Zeitplan

Zeitplan und Aufbewahrung werden **in HA** unter *Einstellungen → System → Backups* konfiguriert; der Agent löscht nur auf Anforderung. README muss die empfohlene Konfiguration beschreiben: tägliches automatisches Backup, Verschlüsselung **aktiv**, Ziel „SecuDomo OneDrive Backup“ + lokal, Aufbewahrung z. B. 7 Kopien.

---

## 9. Monitoring, Diagnostics, Repairs

- **Keine** Speicher-Quota-Sensoren, solange §5 Punkt 3 nicht positiv verifiziert ist.
- Sensor **„Letztes erfolgreiches Backup-Upload“** (Timestamp) und **„Letzter Upload-Status“** (`ok`/`error`) pro Entry – damit SecuDomos Fernüberwachung ausbleibende Backups erkennt.
- **Diagnostics** (`diagnostics.py`): Konfiguration und letzte Fehler, mit Redaktion von `client_secret`, `certificate_pem`, Tokens.
- **Repairs:** Ablaufdatum des Zertifikats parsen (`cryptography.x509`). 30 Tage vor Ablauf ein Repair-Issue erzeugen („Zertifikat läuft am … ab“), nach Ablauf Reauth auslösen. Für Client Secrets ist kein Ablaufdatum auslesbar → nur Reauth bei Fehler.

---

## 10. Repository-Struktur

```
ha-secudomo-onedrive-backup/
├── custom_components/
│   └── secudomo_onedrive_backup/
│       ├── __init__.py
│       ├── manifest.json
│       ├── const.py
│       ├── config_flow.py
│       ├── backup.py
│       ├── graph.py            # schlanker Graph-Client (falls nötig)
│       ├── auth.py             # Token-Beschaffung (Zertifikat/Secret)
│       ├── sensor.py
│       ├── diagnostics.py
│       ├── repairs.py          # falls benötigt
│       ├── strings.json
│       └── translations/
│           ├── en.json
│           └── de.json
├── brand/
│   └── icon.png               # eigenes SecuDomo-Icon, KEIN Microsoft-/OneDrive-Logo
├── tools/
│   ├── provision-customer.ps1   # §11
│   ├── offboard-customer.ps1
│   └── report-cert-expiry.ps1
├── tests/
├── docs/
│   ├── graph-permissions.md     # Ergebnis des Spikes (§5)
│   └── restore.md               # Wiederherstellung nach Totalausfall
├── hacs.json
├── LICENSE                      # Apache-2.0
├── NOTICE                       # Upstream-Hinweis + Commit-Hash
├── CHANGELOG.md
└── README.md
```

### 10.1 `manifest.json`
Pflichtfelder für Custom Integrations bzw. HACS/Marketplace: `domain`, `name`, `version` (SemVer), `documentation`, `issue_tracker`, `codeowners`, `config_flow: true`, `iot_class: "cloud_polling"`, `integration_type: "service"`, `requirements` (gepinnt).

### 10.2 `hacs.json`
```json
{ "name": "SecuDomo OneDrive Backup", "homeassistant": "<min. getestete HA-Version>", "render_readme": true }
```

### 10.3 Verteilung
- Seit HA 2026.11 ist HACS als **Marketplace** in Home Assistant integriert. Eigene Repos werden über „Über Link hinzufügen“ eingebunden; Voraussetzung: **öffentliches GitHub-Repo** mit `hacs.json`.
- Entwicklung im SecuDomo-GitLab, **Push-Mirror** auf das öffentliche GitHub-Repo.
- Releases als GitHub-Releases mit Tags `vX.Y.Z`; `manifest.json`-Version muss zum Tag passen (CI prüft das).

---

## 11. Provisioning-Werkzeuge (`tools/`)

PowerShell 7 mit `Microsoft.Graph`-Modulen (alternativ Python mit `msal` + `httpx`), ausgeführt von einem SecuDomo-Admin.

### `provision-customer.ps1`
Parameter: `-CustomerNumber`, `-CustomerName`, `-DriveId`, `-ParentFolderId`, `-CertValidityMonths` (Default 24).
1. App-Registrierung anlegen: Name `SD-GW-Backup-K{CustomerNumber}-{CustomerName}`, Single Tenant, Notizen mit Kundennummer/Ordner/Erstellungsdatum.
2. Application Permission `Files.SelectedOperations.Selected` hinzufügen und Admin Consent erteilen.
3. Selbstsigniertes Zertifikat erzeugen, öffentlichen Teil an der App hinterlegen; privaten Schlüssel + Zertifikat als PEM ausgeben.
4. Kundenordner `K{CustomerNumber}-{CustomerName}` unter `ParentFolderId` anlegen.
5. Der App auf diesem Ordner die Rolle `write` gewähren.
6. Ausgabe: alle Werte für den Config Flow **und** den Provisioning-Code (Base64-JSON). PEM nur in eine Datei mit restriktiven Rechten schreiben, nicht auf die Konsole.

### `offboard-customer.ps1`
App-Registrierung löschen, Ordner optional in einen Archivordner verschieben.

### `report-cert-expiry.ps1`
Alle Apps mit Präfix `SD-GW-Backup-` auflisten, Zertifikats-Ablaufdaten anzeigen, Warnung < 60 Tage.

---

## 12. Tests und CI

- `pytest` mit `pytest-homeassistant-custom-component`; Graph-Aufrufe mocken (`aioclient_mock` bzw. `aioresponses`).
- Abdeckung mindestens:
  - Config Flow: Erfolg, ungültige Credentials, Ordner nicht gefunden, Schreibtest fehlgeschlagen, Duplikat, Reauth, Reconfigure, Provisioning-Code.
  - Agent: Upload (mehrere Chunks, Fortschritts-Callback, Retry bei 503/429, Abbruch-Cleanup), Auflisten (inkl. verwaister Dateien), Get/Delete/Download, `BackupNotFound`.
  - Fehlerabbildung 401/403 → Reauth.
  - Diagnostics-Redaktion.
- CI (GitHub Actions; GitLab CI analog): `ruff` (Lint + Format), `mypy` (strict, soweit praktikabel), `pytest`, **`hassfest`**-Action, **HACS-Validation**-Action, Versionscheck Tag ↔ `manifest.json`.

---

## 13. Sicherheitsanforderungen

1. Least Privilege: ausschließlich `Files.SelectedOperations.Selected`, Rolle nur auf dem Kundenordner.
2. Eine App-Registrierung **pro Kunde**; keine geteilten Credentials.
3. Zertifikat statt Secret als Standard.
4. Keine Secrets/Tokens in Logs, Exceptions, Diagnostics oder Repo.
5. HA-Backup-Verschlüsselung bleibt aktiv; README weist darauf hin, den Verschlüsselungsschlüssel jeder Box im SecuDomo-Passwortmanager abzulegen.
6. Nur HTTPS; Zertifikatsprüfung nicht deaktivierbar.
7. Keine Telemetrie, keine Aufrufe an andere Hosts als `login.microsoftonline.com` und `graph.microsoft.com` (bzw. die von Graph gelieferte Upload-URL).

---

## 14. Akzeptanzkriterien

- [ ] Integration lässt sich über den Marketplace (öffentliches GitHub-Repo) installieren und über den Config Flow einrichten.
- [ ] „SecuDomo OneDrive Backup“ erscheint als Backup-Ziel unter *Einstellungen → System → Backups*.
- [ ] Ein automatisches tägliches Backup (≥ 500 MB Testgröße) wird vollständig und verschlüsselt hochgeladen; Fortschritt ist in der UI sichtbar.
- [ ] Aufbewahrungsregel von HA löscht alte Backups samt Metadaten im Ordner.
- [ ] **Wiederherstellung** auf einer frisch installierten HA-Instanz funktioniert (Integration installieren → einrichten → Backup aus Liste wählen → wiederherstellen). Ablauf in `docs/restore.md` dokumentiert.
- [ ] Nachweis der Isolation: Mit den Credentials von Kunde A ist der Ordner von Kunde B weder lesbar noch beschreibbar (manueller Test, in `docs/graph-permissions.md` dokumentiert).
- [ ] Abgelaufenes/widerrufenes Zertifikat führt zu Reauth-Hinweis statt stiller Fehler.
- [ ] Sensoren „Letzter erfolgreicher Upload“/„Status“ funktionieren.
- [ ] Alle CI-Checks grün (ruff, mypy, pytest, hassfest, HACS-Validation).
- [ ] Provisioning-Skript legt einen neuen Kunden end-to-end an; Offboarding entfernt ihn.

---

## 15. Nicht im Umfang

- Unterstützung privater OneDrive-Konten (dafür gibt es die Core-Integration `onedrive`).
- Delegierte Benutzeranmeldung.
- Eigenes Aufbewahrungs- oder Zeitplan-System neben HA Core.
- Andere Speicherziele (SMB, S3) – Architektur aber so halten, dass der Graph-Teil gekapselt ist.

---

## 16. Vorgehen (empfohlene Reihenfolge)

1. **Spike §5** mit einem Testordner und einer Test-App; Ergebnisse dokumentieren. Bei Abweichungen stoppen und Rückfrage stellen.
2. Fork anlegen, Domain umbenennen, Upstream-Struktur zum Laufen bringen.
3. Auth (§4) + Graph-Client ersetzen.
4. Config Flow (§6).
5. Backup-Agent (§7) inkl. Upload-Session.
6. Sensoren, Diagnostics, Repairs (§9).
7. Tests + CI (§12).
8. Provisioning-Skripte (§11).
9. README (Einrichtung in Entra, Provisioning, HA-Backup-Einstellungen, Wiederherstellung), CHANGELOG, erstes Release `v0.1.0`.
