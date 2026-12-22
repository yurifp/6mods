# 6MODS

[English](README.md) · [Español](README.es.md) · **Português**

A interface do 6MODS, um site comunitário para achar mods, com foco em GTA 6. Também cobre GTA 5, em português, inglês e espanhol.

**Veja no ar: [gt6mods.netlify.app](https://gt6mods.netlify.app)**

> **Prévia.** Todos os mods, criadores e números aqui são inventados. Este repositório tem só a interface: contas, envios e moderação rodam em um servidor que não faz parte dele.

## O que faz

- Navegação por jogo, categoria, tag e criador, com ordem e filtros.
- Busca que ignora acento e maiúscula.
- Conteúdo adulto fica escondido até você escolher ver.
- Funciona sem JavaScript, no celular e no computador.
- Um mod diferente em destaque a cada dia. [Uma tarefa](.github/workflows/daily.yml) registra cada escolha.

## Como rodar

Você precisa do Node 24 e do [pnpm](https://pnpm.io/installation) 12.

```sh
pnpm i
pnpm dev
```

Abra http://127.0.0.1:4321.

## Onde fica cada coisa

| Pasta | O que tem |
|---|---|
| `src/` | Páginas, componentes e estilos, em [Astro](https://astro.build) |
| `content/` | Notícias e políticas, um arquivo por idioma |
| `packages/i18n/` | Textos da interface |
| `packages/catalog/`, `data/` | Catálogo de exemplo, busca e filtros |
| `packages/core/` | Idiomas, endereços e SEO |

## O que não aceitamos

Arquivo de jogo, build vazado ou link para eles.

## Licença

Código: [AGPL-3.0-or-later](LICENSE). Os mods são dos criadores. As imagens não entram nessas licenças: veja os [créditos](public/photos/CREDITS.md).

6MODS é um projeto independente de fãs, sem ligação com nenhuma editora de jogos nem aprovação delas. Nomes de jogos são marcas dos respectivos donos.
