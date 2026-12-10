# SecuDomo Agent

Der Agent verbindet dieses Home Assistant mit SecuDomo Edge.

## Einrichtung

1. Unter **Konfiguration** bei `install_code` den Installationscode vom Installationsblatt aus
   Edge eintragen (`EDGE-XXXX-…`) und speichern.
2. Unter **Info** das Add-on starten.

Mehr ist vor Ort nicht nötig. Nach der Anmeldung richtet der Agent ein, was in Edge für dieses
Gateway eingeschaltet ist:

- **Fernzugriff:** Er installiert das Add-on **NetBird** (das Repository
  `https://github.com/netbirdio/addon-netbird` fügt er selbst hinzu), holt bei Edge einen
  einmal nutzbaren Setup-Key, trägt ihn mit Management-URL und Gerätenamen ein und startet
  NetBird.
- **Backup:** Er schaltet in Home Assistant tägliche, verschlüsselte automatische Backups ein
  (3 lokale Kopien) – nur wenn dort noch keine Planung eingerichtet ist – und lädt neue
  Backups nach Edge (siehe unten).
- **Werkzeuge im Browser:** Immer installiert und gestartet, mit Eintrag in der
  Seitenleiste: **Terminal & SSH** (nur das Web-Terminal, kein SSH-Port) und **File editor**.
- **Watchdog:** für sich selbst, NetBird, Terminal und File editor, damit der Supervisor sie nach
  einem Absturz neu startet. Alle starten mit dem Gerät.

Den Stand sieht man im Log dieses Add-ons und in Edge unter „Anmeldung & Einrichtung“. Der
Agent prüft die Einrichtung alle 15 Minuten erneut; ein gestopptes Add-on startet er wieder.

## Was der Agent meldet

Jede Minute:

- Ressourcen des Gateways: CPU, Arbeitsspeicher, Speicherplatz, Temperatur, Laufzeit
- Versionen und verfügbare Updates von Home Assistant Core, OS, Supervisor und Add-ons
- Updates von Integrationen (z. B. HACS) und Geräte-Firmware
- Zustand der Integrationen
- Netzwerk-Interfaces des Hosts (Name, IPv4, MAC), damit Edge das Gateway seinem
  NetBird-Gerät zuordnen kann

Updates, die SecuDomo in Edge startet, führt der Agent hier aus. Vor Updates von
Core und Add-ons legt Home Assistant auf Wunsch ein Teil-Backup an.

**Backups:** Neue Backups von Home Assistant lädt der Agent stündlich über SecuDomo Edge in
die Backup-Ablage von SecuDomo. Zugangsdaten zu Microsoft 365 liegen dafür nicht auf diesem
Gerät; Edge gibt für jede Datei eine Adresse heraus, die nur diese eine Datei schreiben darf.
Den Schlüssel der Backup-Verschlüsselung überträgt der Agent ebenfalls an Edge, damit ein
Backup auch auf neuer Hardware wiederhergestellt werden kann.

**Wiederherstellen:** Startet SecuDomo in Edge eine Wiederherstellung, lädt der Agent das
Backup und stellt Home Assistant, Einstellungen und Add-ons wieder her – außer dem Agenten
selbst und NetBird, damit das Gateway erreichbar bleibt.

Der Agent baut nur ausgehende HTTPS-Verbindungen zu SecuDomo auf. Am Router muss nichts
freigegeben werden.

## Optionen

| Option         | Bedeutung                                                          |
| -------------- | ------------------------------------------------------------------ |
| `api_url`      | Adresse der Edge-API, normalerweise `https://api.edge.secudomo.de` |
| `install_code` | Installationscode vom Installationsblatt aus Edge (`EDGE-XXXX-…`)  |

Nach dem Speichern das Add-on starten. Der Agent erzeugt einen eigenen Schlüssel, meldet ihn
mit dem Code bei Edge an und wechselt innerhalb einer Minute auf „Online“. Der Code ist danach
verbraucht und wird nicht mehr gebraucht. Ein neuer Code (in Edge „Neu anmelden“) löst beim
nächsten Start eine neue Anmeldung aus.

Der Schlüssel liegt in `/data/device-key.json` und ist von Backups ausgenommen. Geht er
verloren (z. B. Add-on neu installiert), in Edge „Neu anmelden“ und den neuen Code eintragen.
