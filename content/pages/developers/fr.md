---
title: Pour les développeurs
description: Des flux, une API en lecture seule et des données hebdomadaires du catalogue GTA6MODS. Gratuit, sans compte ni clé.
updated: 2026-12-23
---

Utilise le catalogue de GTA6MODS dans ton appli, ton bot ou ton site. C’est gratuit, sans compte ni clé. Les adresses ci-dessous commencent par l’adresse de ce site.

## Flux

Pour les lecteurs de flux, au format Atom, avec 30 éléments au plus :

- Nouveaux mods d’un jeu : [`/fr/gta-6/feed.xml`](/fr/gta-6/feed.xml)
- Nouveaux mods d’un créateur : `/fr/creators/{creator}/feed.xml`
- Actualités : [`/fr/news/feed.xml`](/fr/news/feed.xml)

## API

En lecture seule, avec des réponses en JSON :

- [`/api/v1/games`](/api/v1/games) : jeux et catégories.
- [`/api/v1/tags`](/api/v1/tags) : tags.
- [`/api/v1/mods?game=gta-6&sort=rating`](/api/v1/mods?game=gta-6&sort=rating) : mods, 20 à la fois. La page suivante est dans `next`.
- `/api/v1/mods/{game}/{mod}` : un mod, avec ses versions, ses liens, ce qu’il demande et le SHA-256 du fichier.

La liste accepte `game`, `category`, `tag`, `creator`, `sort` (`new`, `week`, `top`, `rating`, `featured`), `compat`, `source=open`, `source=github` et `mature=1`. Avec `lang=fr`, les noms et les adresses sont en français. Sans `game`, `tag` ni `creator`, seul l’ordre `new` fonctionne, et `compat` et `source` sont refusés.

## Données hebdomadaires

[`/api/v1/data`](/api/v1/data) ouvre la liste des fichiers avec tout le catalogue. Chaque ligne est un mod, avec les mêmes champs que l’API. Un mod retiré quitte aussi les fichiers, presque toujours en moins d’une heure.

## Limites

- 60 requêtes par minute. Une même réponse est gardée pendant une minute.
- En cas d’erreur 429 ou 503, attends le nombre de secondes indiqué dans `Retry-After`. Une erreur 503 peut vouloir dire que l’API est en pause jusqu’à minuit UTC, pour que le site reste en ligne.
- Chaque mod donne sa classification dans `contentRating`. L’API ne montre le contenu adulte qu’avec `mature=1`. Les données hebdomadaires le contiennent, marqué `mature`.
- De nouveaux champs peuvent apparaître à tout moment. Si un champ disparaît ou change de sens, l’adresse devient `/api/v2`.

## Règles

- Crédite le créateur et mets un lien vers la page du mod, qui est dans `url`.
- Les mods appartiennent à leurs auteurs. Avant d’en publier un ailleurs, respecte `permission`.
- Les données du catalogue sont sous [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Les textes et les images des auteurs restent à eux.
- Quand un mod quitte GTA6MODS, retire-le aussi de ta copie.

## Contact

Un problème, un champ qui manque ? [Ouvre une issue](https://github.com/yurifp/6mods/issues). Pour faire retirer un mod, passe par la [demande de retrait](/fr/takedown).
