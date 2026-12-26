---
title: Geliştiriciler için
description: GTA6MODS kataloğundan akışlar, salt okunur bir API ve haftalık veriler. Ücretsiz, hesapsız ve anahtarsız.
updated: 2026-12-23
---

GTA6MODS kataloğunu uygulamanda, botunda veya sitende kullan. Ücretsizdir, hesap ve anahtar istemez. Aşağıdaki adresler bu sitenin adresiyle başlar.

## Akışlar

Akış okuyucular için, Atom biçiminde, en çok 30 öğe:

- Bir oyunun yeni modları: [`/tr/gta-6/feed.xml`](/tr/gta-6/feed.xml)
- Bir yapımcının yeni modları: `/tr/creators/{creator}/feed.xml`
- Haberler: [`/tr/news/feed.xml`](/tr/news/feed.xml)

## API

Salt okunur, yanıtlar JSON olarak gelir:

- [`/api/v1/games`](/api/v1/games): oyunlar ve kategoriler.
- [`/api/v1/tags`](/api/v1/tags): etiketler.
- [`/api/v1/mods?game=gta-6&sort=rating`](/api/v1/mods?game=gta-6&sort=rating): modlar, 20’şer 20’şer. Sonraki sayfa `next` içinde.
- `/api/v1/mods/{game}/{mod}`: tek bir mod: sürümler, bağlantılar, gereksinimler ve dosyanın SHA-256 değeri.

Liste şunları kabul eder: `game`, `category`, `tag`, `creator`, `sort` (`new`, `week`, `top`, `rating`, `featured`), `compat`, `source=open`, `source=github` ve `mature=1`. `lang=tr` ile adlar ve adresler Türkçe gelir. `game`, `tag` veya `creator` yoksa yalnızca `new` sıralaması çalışır, `compat` ve `source` reddedilir.

## Haftalık veriler

[`/api/v1/data`](/api/v1/data), kataloğun tamamını içeren dosyaların listesini açar. Her satır bir moddur ve API ile aynı alanları taşır. Kaldırılan mod dosyalardan da çıkar, çoğunlukla bir saat içinde.

## Sınırlar

- Dakikada 60 istek. Aynı yanıt bir dakika saklanır.
- 429 veya 503 hatasında `Retry-After` içindeki saniye kadar bekle. 503, site açık kalsın diye API’nin UTC gece yarısına kadar durduğu anlamına gelebilir.
- Her mod sınıfını `contentRating` içinde söyler. API yetişkin içeriği yalnızca `mature=1` ile gösterir. Haftalık verilerde bu içerik `mature` işaretiyle yer alır.
- Her an yeni alanlar gelebilir. Bir alan kaybolur veya anlamı değişirse adres `/api/v2` olur.

## Kurallar

- Yapımcının adını ver ve modun sayfasına bağlantı koy. Adres `url` içinde.
- Modlar yapımcılarına aittir. Birini başka yerde yayımlamadan önce `permission` değerine uy.
- Katalog verileri [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) lisanslıdır. Yapımcıların metinleri ve görselleri onların kalır.
- Bir mod GTA6MODS’tan çıkınca kendi kopyandan da çıkar.

## İletişim

Bir sorun mu var, bir alan mı eksik? [Kayıt aç](https://github.com/yurifp/6mods/issues). Bir modun kaldırılması için [kaldırma isteğini](/tr/takedown) kullan.
