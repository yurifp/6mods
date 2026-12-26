---
title: Para desenvolvedores
description: Feeds, uma API só de leitura e dados semanais do catálogo do GTA6MODS. De graça, sem conta e sem chave.
updated: 2026-12-23
---

Use o catálogo do GTA6MODS no seu app, bot ou site. É de graça e não pede conta nem chave. Os endereços abaixo começam com o endereço deste site.

## Feeds

Para leitores de feed, no formato Atom, com até 30 itens:

- Mods novos de um jogo: [`/pt-br/gta-6/feed.xml`](/pt-br/gta-6/feed.xml)
- Mods novos de um criador: `/pt-br/creators/{creator}/feed.xml`
- Notícias: [`/pt-br/news/feed.xml`](/pt-br/news/feed.xml)

## API

Só de leitura, com respostas em JSON:

- [`/api/v1/games`](/api/v1/games): jogos e categorias.
- [`/api/v1/tags`](/api/v1/tags): tags.
- [`/api/v1/mods?game=gta-6&sort=rating`](/api/v1/mods?game=gta-6&sort=rating): mods, de 20 em 20. A próxima página está em `next`.
- `/api/v1/mods/{game}/{mod}`: um mod, com versões, links, requisitos e o SHA-256 do arquivo.

A lista aceita `game`, `category`, `tag`, `creator`, `sort` (`new`, `week`, `top`, `rating`, `featured`), `compat`, `source=open`, `source=github` e `mature=1`. Com `lang=pt-br`, nomes e endereços vêm em português. Sem `game`, `tag` nem `creator`, só vale a ordem `new`, e `compat` e `source` são recusados.

## Dados semanais

[`/api/v1/data`](/api/v1/data) abre a lista de arquivos com o catálogo inteiro. Cada linha é um mod, com os mesmos campos da API. Mod removido também sai dos arquivos, quase sempre em até uma hora.

## Limites

- 60 consultas por minuto. A mesma resposta fica guardada por um minuto.
- Em um erro 429 ou 503, espere os segundos que estão em `Retry-After`. O 503 pode querer dizer que a API está em pausa até a meia-noite UTC, para o site continuar no ar.
- Todo mod diz a classificação em `contentRating`. A API só mostra conteúdo adulto com `mature=1`. Os dados semanais trazem esse conteúdo, marcado como `mature`.
- Campos novos podem aparecer a qualquer momento. Se um sumir ou mudar de sentido, o endereço passa a ser `/api/v2`.

## Regras

- Dê crédito ao criador e link para a página do mod, que está em `url`.
- Os mods são dos autores. Antes de publicar um em outro lugar, respeite `permission`.
- Os dados do catálogo estão sob [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Textos e imagens dos autores continuam deles.
- Quando um mod sair do GTA6MODS, tire também da sua cópia.

## Contato

Achou um problema ou falta um campo? [Abra uma issue](https://github.com/yurifp/6mods/issues). Para tirar um mod do ar, use o [pedido de remoção](/pt-br/takedown).
