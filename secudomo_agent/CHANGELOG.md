# Changelog

## 0.7.0

- Meldet die Benachrichtigungen von Home Assistant (Glocke in der Seitenleiste) an Edge.

## 0.6.0

- Meldet Eckdaten von Home Assistant an Edge: Version, Port, HTTPS, interne und externe URL,
  Zahl der Entitäten, Bereiche und Automationen sowie offene Reparaturen (mit Titel in der
  Sprache von Home Assistant).
- „Backup jetzt erstellen“ aus Edge: vollständiges Backup, verschlüsselt mit dem Schlüssel der
  automatischen Backups, und sofortiger Upload.
- Installiert zusätzlich den **File editor**; Terminal & SSH nur noch als Web-Terminal (keine
  SSH-Schlüssel, kein Port 22). Beide kommen in die Seitenleiste.

## 0.5.0

- Richtet das Gateway nach der Anmeldung selbst ein, wie in Edge eingestellt:
  - **Fernzugriff:** installiert NetBird (Repository wird hinzugefügt), holt den Setup-Key
    bei Edge ab, trägt ihn ein und startet NetBird; installiert und startet Terminal & SSH
    (mit den SSH-Schlüsseln aus Edge wird Port 22 geöffnet).
  - **Backup:** schaltet tägliche, verschlüsselte automatische Backups in Home Assistant ein
    (3 lokale Kopien), sofern dort noch nichts eingerichtet ist, und lädt sie nach Edge.
  - Watchdog für den Agenten, NetBird und Terminal & SSH.
- Eigenes Icon und Logo.

## 0.4.0

- Anmeldung nur noch mit Installationscode; die Option `token` und der Umstieg vom alten
  Gateway-Token sind entfernt.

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
