---
title: Für Entwickler
description: Feeds, eine API nur zum Lesen und wöchentliche Daten aus dem Katalog von GTA6MODS. Kostenlos, ohne Konto und ohne Schlüssel.
updated: 2026-12-23
---

Nutze den Katalog von GTA6MODS in deiner App, deinem Bot oder deiner Website. Das ist kostenlos und braucht weder Konto noch Schlüssel. Die Adressen unten beginnen mit der Adresse dieser Website.

## Feeds

Für Feedreader, im Format Atom, mit bis zu 30 Einträgen:

- Neue Mods für ein Spiel: [`/de/gta-6/feed.xml`](/de/gta-6/feed.xml)
- Neue Mods von einem Ersteller: `/de/creators/{creator}/feed.xml`
- News: [`/de/news/feed.xml`](/de/news/feed.xml)

## API

Nur zum Lesen, mit Antworten in JSON:

- [`/api/v1/games`](/api/v1/games): Spiele und Kategorien.
- [`/api/v1/tags`](/api/v1/tags): Tags.
- [`/api/v1/mods?game=gta-6&sort=rating`](/api/v1/mods?game=gta-6&sort=rating): Mods, jeweils 20. Die nächste Seite steht in `next`.
- `/api/v1/mods/{game}/{mod}`: eine Mod mit Versionen, Links, Voraussetzungen und dem SHA-256 der Datei.

Die Liste nimmt `game`, `category`, `tag`, `creator`, `sort` (`new`, `week`, `top`, `rating`, `featured`), `compat`, `source=open`, `source=github` und `mature=1` an. Mit `lang=de` kommen Namen und Adressen auf Deutsch. Ohne `game`, `tag` oder `creator` geht nur die Reihenfolge `new`, und `compat` und `source` werden abgelehnt.

## Wöchentliche Daten

[`/api/v1/data`](/api/v1/data) öffnet die Liste der Dateien mit dem ganzen Katalog. Jede Zeile ist eine Mod, mit denselben Feldern wie in der API. Eine entfernte Mod verschwindet auch aus den Dateien, meist innerhalb einer Stunde.

## Grenzen

- 60 Anfragen pro Minute. Dieselbe Antwort bleibt eine Minute lang gespeichert.
- Bei Fehler 429 oder 503 warte so viele Sekunden, wie in `Retry-After` steht. 503 kann heißen, dass die API bis Mitternacht UTC pausiert, damit die Website erreichbar bleibt.
- Jede Mod nennt ihre Einstufung in `contentRating`. Inhalte für Erwachsene zeigt die API nur mit `mature=1`. In den wöchentlichen Daten sind sie dabei und als `mature` markiert.
- Neue Felder können jederzeit dazukommen. Wenn eines verschwindet oder etwas anderes bedeutet, wird die Adresse zu `/api/v2`.

## Regeln

- Nenne den Ersteller und verlinke die Seite der Mod. Sie steht in `url`.
- Mods gehören ihren Autoren. Beachte `permission`, bevor du eine woanders veröffentlichst.
- Die Daten des Katalogs stehen unter [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Texte und Bilder der Autoren bleiben ihre.
- Wenn eine Mod GTA6MODS verlässt, nimm sie auch aus deiner Kopie.

## Kontakt

Ein Fehler, oder fehlt ein Feld? [Eröffne ein Issue](https://github.com/yurifp/6mods/issues). Soll eine Mod entfernt werden, nutze den [Antrag auf Entfernung](/de/takedown).
