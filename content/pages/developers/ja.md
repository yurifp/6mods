---
title: 開発者向け
description: GTA6MODSのカタログのフィード、読み取り専用のAPI、毎週のデータ。無料で、アカウントもキーも不要です。
updated: 2026-12-23
---

GTA6MODSのカタログを、アプリやボット、サイトで使えます。無料で、アカウントもキーもいりません。下のアドレスは、このサイトのアドレスに続けて使います。

## フィード

フィードリーダー向けです。Atom形式で、最大30件です。

- ゲームの新しいMOD：[`/ja/gta-6/feed.xml`](/ja/gta-6/feed.xml)
- 作者の新しいMOD：`/ja/creators/{creator}/feed.xml`
- ニュース：[`/ja/news/feed.xml`](/ja/news/feed.xml)

## API

読み取り専用で、JSONを返します。

- [`/api/v1/games`](/api/v1/games)：ゲームとカテゴリー。
- [`/api/v1/tags`](/api/v1/tags)：タグ。
- [`/api/v1/mods?game=gta-6&sort=rating`](/api/v1/mods?game=gta-6&sort=rating)：MODの一覧。20件ずつで、次のページは`next`にあります。
- `/api/v1/mods/{game}/{mod}`：MODの詳細。バージョン、リンク、必要なもの、ファイルのSHA-256が入ります。

一覧では`game`、`category`、`tag`、`creator`、`sort`（`new`、`week`、`top`、`rating`、`featured`）、`compat`、`source=open`、`source=github`、`mature=1`が使えます。`lang=ja`を付けると、名前とアドレスが日本語版になります。`game`、`tag`、`creator`のどれも指定しない場合、並び順は`new`だけで、`compat`と`source`は使えません。

## 毎週のデータ

[`/api/v1/data`](/api/v1/data)を開くと、カタログ全体のファイル一覧が見られます。1行が1つのMODで、項目はAPIと同じです。削除されたMODはファイルからも消えます。ほとんどの場合、1時間以内です。

## 制限

- 1分に60回まで。同じ答えは1分間保存されます。
- 429か503のエラーが出たら、`Retry-After`の秒数だけ待ってください。503は、サイトを止めないためにAPIがUTCの午前0時まで休んでいるという意味のことがあります。
- どのMODも`contentRating`に区分があります。APIが成人向けの内容を返すのは`mature=1`を付けたときだけです。毎週のデータには、`mature`の印付きで入っています。
- 新しい項目はいつでも増えることがあります。項目がなくなるか意味が変わるときは、アドレスが`/api/v2`になります。

## ルール

- 作者の名前を示し、MODのページにリンクしてください。アドレスは`url`にあります。
- MODは作者のものです。ほかの場所で公開する前に、`permission`に従ってください。
- カタログのデータは[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)で使えます。作者の文章と画像は、作者のもののままです。
- GTA6MODSから消えたMODは、手元のコピーからも消してください。

## 連絡先

問題を見つけたり、足りない項目があったりしたら、[Issueを作成](https://github.com/yurifp/6mods/issues)してください。MODを取り下げてほしいときは、[削除の依頼](/ja/takedown)を使ってください。
