---
title: 开发者
description: GTA6MODS 目录的订阅源、只读 API 和每周数据。免费，无需账号，也无需密钥。
updated: 2026-12-23
---

你可以在自己的应用、机器人或网站中使用 GTA6MODS 的目录。免费，无需账号，也无需密钥。下面的地址都接在本站网址之后。

## 订阅源

供订阅阅读器使用，Atom 格式，最多 30 条：

- 某个游戏的新 Mod：[`/zh-hans/gta-6/feed.xml`](/zh-hans/gta-6/feed.xml)
- 某位作者的新 Mod：`/zh-hans/creators/{creator}/feed.xml`
- 新闻：[`/zh-hans/news/feed.xml`](/zh-hans/news/feed.xml)

## API

只读，以 JSON 返回：

- [`/api/v1/games`](/api/v1/games)：游戏和分类。
- [`/api/v1/tags`](/api/v1/tags)：标签。
- [`/api/v1/mods?game=gta-6&sort=rating`](/api/v1/mods?game=gta-6&sort=rating)：Mod 列表，每次 20 个。下一页的地址在 `next` 中。
- `/api/v1/mods/{game}/{mod}`：单个 Mod，包含版本、链接、前置要求和文件的 SHA-256。

列表可用 `game`、`category`、`tag`、`creator`、`sort`（`new`、`week`、`top`、`rating`、`featured`）、`compat`、`source=open`、`source=github` 和 `mature=1`。加上 `lang=zh-hans`，名称和地址会以中文返回。如果没有 `game`、`tag` 或 `creator`，只能用 `new` 排序，并且会拒绝 `compat` 和 `source`。

## 每周数据

[`/api/v1/data`](/api/v1/data) 会打开包含整个目录的文件列表。每行是一个 Mod，字段与 API 相同。被移除的 Mod 也会从文件中消失，通常在一小时内。

## 限制

- 每分钟 60 次请求。相同的结果会保存一分钟。
- 遇到 429 或 503 错误时，请按 `Retry-After` 给出的秒数等待。503 可能表示 API 已暂停到 UTC 零点，以保证网站继续运行。
- 每个 Mod 都在 `contentRating` 中标明分级。只有加上 `mature=1`，API 才会显示成人内容。每周数据包含这类内容，并标为 `mature`。
- 随时可能增加新字段。如果某个字段消失或含义改变，地址会变为 `/api/v2`。

## 规则

- 注明作者，并链接到 Mod 的页面，地址在 `url` 中。
- Mod 属于各自的作者。在其他地方发布之前，请遵守 `permission`。
- 目录数据采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 许可。作者的文字和图片仍归作者所有。
- Mod 从 GTA6MODS 移除后，也请从你的副本中删除。

## 联系

发现问题或缺少字段？请[提交 issue](https://github.com/yurifp/6mods/issues)。如需移除某个 Mod，请使用[移除申请](/zh-hans/takedown)。
