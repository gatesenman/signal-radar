# signal-radar

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · **Deutsch** · [Português](README.pt.md) · [Русский](README.ru.md)

Desktop-App, die Startup-Chancen aus öffentlichen Signalen entdeckt

**Aktuelle Version:** [v6.1.0](https://github.com/gatesenman/signal-radar/releases/tag/v6.1.0)

Desktop-App, die Startup-Chancen aus öffentlichen Signalen entdeckt

## Screenshots

![Radaransicht](shots/v31-light-radar.png)

*Radaransicht*

![Detailüberblick](shots/v32-detail-overview.png)

*Detailüberblick*

![Monatliche Zeitlinie](shots/v22-light-timeline-month.png)

*Monatliche Zeitlinie*

![Vergleichen](shots/v27-light-compare.png)

*Vergleichen*

![Dashboard](shots/dashboard.png)

*Dashboard*

![Tafel](shots/board.png)

*Tafel*

## Installation

Dieses Repository stellt Quellcode bereit und enthält keinen Installer. 6.1 ist eine Iteration auf der Ende-zu-Ende-Werkbank von 6.0 (die Seitenleiste „Arbeitsschleife“: Werkbank → Posteingang → Chancen-Arbeitsbereich → Pipeline → Arbeitsbriefing): standardmäßig wird die Werkbank geöffnet, Erinnerungen an fällige Aufgaben, Tastatur- und Massensortierung im Posteingang, Pipeline-Disziplin, anspringbare Briefings, Aufgabenerstellung über die Befehlspalette, ein Einseiter für eine Chance und dauerhaft speicherbare Beobachtungsfilter. Siehe `NOTES-6.1.md` und `NOTES-6.0.md`.

Ein selbst erstellter Installer ist nicht codesigniert. Windows SmartScreen kann „Windows hat Ihren PC geschützt“ anzeigen; Sie können **Weitere Informationen → Trotzdem ausführen** wählen. Daten liegen unter Windows `%APPDATA%\signal-radar` (SQLite-Datenbank, CC-NEWS-Cache). Systemanforderungen: Windows 10/11 x64, mindestens 4 GB Speicher und mindestens 1 GB Festplatte. Das semantische Einbettungsmodell muss in `models/` liegen (offline nutzbar, etwa 130 MB). Die erste Erfassung braucht eine Netzwerkverbindung.

## Mitwirken

Issues und Pull Requests sind willkommen. Siehe [CONTRIBUTING.md](CONTRIBUTING.md). Falls [SECURITY.md](SECURITY.md) vorhanden ist, melden Sie Sicherheitsprobleme vertraulich gemäß dieser Datei, und halten Sie sich beim Mitwirken an [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Lizenz

Dieses Repository enthält keine LICENSE-Datei; die Lizenz ist daher nicht angegeben.
