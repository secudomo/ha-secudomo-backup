# Changelog

## 0.3.0

- Anmeldung mit Installationscode und eigenem Geräteschlüssel (Ed25519) statt Token. Jede
  Anfrage an Edge ist signiert; der Schlüssel ist von Backups ausgenommen. Gateways mit altem
  Token stellen beim ersten Start von selbst um.
- Backups: neue Backups von Home Assistant werden stündlich über Edge nach SharePoint geladen
  (direkt zu Microsoft, ohne Zugangsdaten auf dem Gateway); der Schlüssel der
  Backup-Verschlüsselung geht verschlüsselt an Edge.
- Wiederherstellen aus Edge: Teilwiederherstellung ohne Agent und NetBird.
- Braucht Zugriff auf `/backup` (lesen und schreiben).

## 0.2.0

- Meldet die Netzwerk-Interfaces des Hosts (Name, IPv4, MAC) aus dem Supervisor. Edge ordnet
  das Gateway darüber automatisch seinem NetBird-Gerät zu.

## 0.1.0

- Erste Version: Heartbeat mit Ressourcen, Versionen, Updates und Integrationen; Updates aus
  Edge ausführen.
