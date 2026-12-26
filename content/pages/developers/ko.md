---
title: 개발자용
description: GTA6MODS 카탈로그의 피드, 읽기 전용 API, 주간 데이터. 무료이고 계정도 키도 필요 없습니다.
updated: 2026-12-23
---

GTA6MODS 카탈로그를 앱, 봇, 사이트에서 써 보세요. 무료이고 계정도 키도 필요 없습니다. 아래 주소는 이 사이트의 주소 뒤에 붙여 씁니다.

## 피드

피드 리더용입니다. Atom 형식이고 최대 30개입니다.

- 게임의 새 모드: [`/ko/gta-6/feed.xml`](/ko/gta-6/feed.xml)
- 제작자의 새 모드: `/ko/creators/{creator}/feed.xml`
- 소식: [`/ko/news/feed.xml`](/ko/news/feed.xml)

## API

읽기 전용이며 JSON으로 답합니다.

- [`/api/v1/games`](/api/v1/games): 게임과 카테고리.
- [`/api/v1/tags`](/api/v1/tags): 태그.
- [`/api/v1/mods?game=gta-6&sort=rating`](/api/v1/mods?game=gta-6&sort=rating): 모드 목록. 20개씩 나오고 다음 페이지는 `next`에 있습니다.
- `/api/v1/mods/{game}/{mod}`: 모드 하나. 버전, 링크, 필요한 것, 파일의 SHA-256이 들어 있습니다.

목록에는 `game`, `category`, `tag`, `creator`, `sort`(`new`, `week`, `top`, `rating`, `featured`), `compat`, `source=open`, `source=github`, `mature=1`을 쓸 수 있습니다. `lang=ko`를 붙이면 이름과 주소가 한국어로 나옵니다. `game`, `tag`, `creator`가 모두 없으면 `new` 순서만 되고, `compat`와 `source`는 거부됩니다.

## 주간 데이터

[`/api/v1/data`](/api/v1/data)를 열면 카탈로그 전체가 담긴 파일 목록이 나옵니다. 한 줄이 모드 하나이고 항목은 API와 같습니다. 삭제된 모드는 파일에서도 빠지며, 대개 한 시간 안에 빠집니다.

## 제한

- 1분에 60번까지입니다. 같은 답은 1분 동안 저장됩니다.
- 429나 503 오류가 나면 `Retry-After`에 적힌 초만큼 기다려 주세요. 503은 사이트를 계속 열어 두려고 API가 UTC 자정까지 쉬고 있다는 뜻일 수 있습니다.
- 모든 모드는 `contentRating`에 등급이 있습니다. API는 `mature=1`을 붙였을 때만 성인용 콘텐츠를 보여 줍니다. 주간 데이터에는 `mature` 표시와 함께 들어 있습니다.
- 새 항목은 언제든 생길 수 있습니다. 항목이 없어지거나 뜻이 바뀌면 주소가 `/api/v2`가 됩니다.

## 규칙

- 제작자를 밝히고 모드 페이지로 링크해 주세요. 주소는 `url`에 있습니다.
- 모드는 제작자의 것입니다. 다른 곳에 올리기 전에 `permission`을 따라 주세요.
- 카탈로그 데이터에는 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)이 적용됩니다. 제작자의 글과 이미지는 계속 제작자의 것입니다.
- 모드가 GTA6MODS에서 빠지면 가지고 있는 사본에서도 빼 주세요.

## 문의

문제가 있거나 빠진 항목이 있나요? [이슈를 열어 주세요](https://github.com/yurifp/6mods/issues). 모드를 내리려면 [삭제 요청](/ko/takedown)을 이용해 주세요.
