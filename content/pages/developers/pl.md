---
title: Dla programistów
description: Kanały Atom, API tylko do odczytu i cotygodniowe dane z katalogu GTA6MODS. Za darmo, bez konta i bez klucza.
updated: 2026-12-23
---

Użyj katalogu GTA6MODS w swojej aplikacji, bocie albo stronie. To nic nie kosztuje i nie wymaga konta ani klucza. Poniższe adresy zaczynają się od adresu tej strony.

## Kanały

Dla czytników kanałów, w formacie Atom, do 30 pozycji:

- Nowe mody do gry: [`/pl/gta-6/feed.xml`](/pl/gta-6/feed.xml)
- Nowe mody jednego twórcy: `/pl/creators/{creator}/feed.xml`
- Aktualności: [`/pl/news/feed.xml`](/pl/news/feed.xml)

## API

Tylko do odczytu, z odpowiedziami w JSON:

- [`/api/v1/games`](/api/v1/games): gry i kategorie.
- [`/api/v1/tags`](/api/v1/tags): tagi.
- [`/api/v1/mods?game=gta-6&sort=rating`](/api/v1/mods?game=gta-6&sort=rating): mody, po 20 naraz. Następna strona jest w `next`.
- `/api/v1/mods/{game}/{mod}`: jeden mod, z wersjami, linkami, wymaganiami i sumą SHA-256 pliku.

Lista przyjmuje `game`, `category`, `tag`, `creator`, `sort` (`new`, `week`, `top`, `rating`, `featured`), `compat`, `source=open`, `source=github` i `mature=1`. Z `lang=pl` nazwy i adresy są po polsku. Bez `game`, `tag` ani `creator` działa tylko kolejność `new`, a `compat` i `source` są odrzucane.

## Dane cotygodniowe

[`/api/v1/data`](/api/v1/data) otwiera listę plików z całym katalogiem. Każdy wiersz to jeden mod, z tymi samymi polami co w API. Usunięty mod znika też z plików, zwykle w ciągu godziny.

## Limity

- 60 zapytań na minutę. Ta sama odpowiedź jest przechowywana przez minutę.
- Przy błędzie 429 lub 503 odczekaj tyle sekund, ile podaje `Retry-After`. Błąd 503 może oznaczać, że API ma przerwę do północy UTC, żeby strona działała dalej.
- Każdy mod podaje klasyfikację w `contentRating`. Treści dla dorosłych API pokazuje tylko z `mature=1`. Dane cotygodniowe je zawierają, oznaczone jako `mature`.
- Nowe pola mogą pojawić się w każdej chwili. Jeśli jakieś zniknie albo zmieni znaczenie, adres zmieni się na `/api/v2`.

## Zasady

- Podaj twórcę i link do strony moda, który jest w `url`.
- Mody należą do swoich autorów. Zanim opublikujesz mod gdzie indziej, zastosuj się do `permission`.
- Dane katalogu są na licencji [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Teksty i obrazy autorów pozostają ich własnością.
- Gdy mod zniknie z GTA6MODS, usuń go też ze swojej kopii.

## Kontakt

Coś nie działa albo brakuje pola? [Otwórz zgłoszenie](https://github.com/yurifp/6mods/issues). Aby usunąć mod, skorzystaj z [wniosku o usunięcie](/pl/takedown).
