---
title: Per sviluppatori
description: Feed, un’API in sola lettura e dati settimanali del catalogo di GTA6MODS. Gratis, senza account e senza chiave.
updated: 2026-12-23
---

Usa il catalogo di GTA6MODS nella tua app, nel tuo bot o nel tuo sito. È gratis e non servono account né chiave. Gli indirizzi qui sotto iniziano con l’indirizzo di questo sito.

## Feed

Per i lettori di feed, in formato Atom, con un massimo di 30 elementi:

- Nuove mod di un gioco: [`/it/gta-6/feed.xml`](/it/gta-6/feed.xml)
- Nuove mod di un autore: `/it/creators/{creator}/feed.xml`
- Notizie: [`/it/news/feed.xml`](/it/news/feed.xml)

## API

In sola lettura, con risposte in JSON:

- [`/api/v1/games`](/api/v1/games): giochi e categorie.
- [`/api/v1/tags`](/api/v1/tags): tag.
- [`/api/v1/mods?game=gta-6&sort=rating`](/api/v1/mods?game=gta-6&sort=rating): mod, 20 alla volta. La pagina successiva è in `next`.
- `/api/v1/mods/{game}/{mod}`: una mod, con versioni, link, requisiti e lo SHA-256 del file.

L’elenco accetta `game`, `category`, `tag`, `creator`, `sort` (`new`, `week`, `top`, `rating`, `featured`), `compat`, `source=open`, `source=github` e `mature=1`. Con `lang=it`, nomi e indirizzi arrivano in italiano. Senza `game`, `tag` o `creator` funziona solo l’ordine `new`, e `compat` e `source` vengono rifiutati.

## Dati settimanali

[`/api/v1/data`](/api/v1/data) apre l’elenco dei file con tutto il catalogo. Ogni riga è una mod, con gli stessi campi dell’API. Una mod rimossa esce anche dai file, quasi sempre entro un’ora.

## Limiti

- 60 richieste al minuto. La stessa risposta resta salvata per un minuto.
- Con un errore 429 o 503, aspetta i secondi indicati in `Retry-After`. Un 503 può voler dire che l’API è in pausa fino a mezzanotte UTC, così il sito resta online.
- Ogni mod indica la classificazione in `contentRating`. L’API mostra i contenuti per adulti solo con `mature=1`. I dati settimanali li contengono, segnati come `mature`.
- Possono arrivare campi nuovi in qualsiasi momento. Se uno sparisce o cambia significato, l’indirizzo diventa `/api/v2`.

## Regole

- Cita l’autore e metti un link alla pagina della mod, che è in `url`.
- Le mod sono dei loro autori. Prima di pubblicarne una altrove, rispetta `permission`.
- I dati del catalogo sono sotto [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Testi e immagini degli autori restano loro.
- Quando una mod esce da GTA6MODS, toglila anche dalla tua copia.

## Contatti

Hai trovato un problema o manca un campo? [Apri una issue](https://github.com/yurifp/6mods/issues). Per far togliere una mod, usa la [richiesta di rimozione](/it/takedown).
