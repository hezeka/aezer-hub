# Open-source parts · Открытые компоненты

Aether is built on the work of many people. Their parts stay under their own licenses. Full license texts are in [`licenses`](licenses) and, together with the Chromium list, in the `third-party-licenses.zip` file of each browser release.

Aether построен на труде многих людей. Их части остаются под своими лицензиями. Полные тексты лежат в папке [`licenses`](licenses), а вместе со списком Chromium — в файле `third-party-licenses.zip` каждого выпуска браузера.

## In the browser · В браузере

| Part · Часть | License · Лицензия | Notes · Пояснения |
|---|---|---|
| [Chromium](https://www.chromium.org/) and the projects in it, Blink included · и проекты в его составе, включая Blink | BSD-3-Clause, LGPL-2.1 and others · и другие | Aether is a modified Chromium. The full list has 476 entries; it is in `chromium-credits.html` · Aether — изменённый Chromium. В полном списке 476 пунктов, он лежит в `chromium-credits.html` |
| [Blink](https://www.chromium.org/blink/), Chromium’s engine: the `html.css` file · движок Chromium, файл `html.css` | LGPL-2.0 or later ([2.1](licenses/LGPL-2.1.txt)) | Three lines removed, so saved logins keep the site’s colors. The file before and after: `blink-changes-source.zip` in the release · Убраны три строки, чтобы подставленный логин сохранял цвета сайта. Файл до и после: `blink-changes-source.zip` в выпуске |
| [FFmpeg](https://ffmpeg.org/), the Chromium version · версия из Chromium | [LGPL-2.1](licenses/LGPL-2.1.txt) or later | Unmodified. Source: `ffmpeg-…-source.tar.gz` in the release · Без изменений. Исходный текст: `ffmpeg-…-source.tar.gz` в выпуске |
| [uBlock Origin](https://github.com/gorhill/uBlock): `shield\resources.json` | [GPL-3.0](licenses/GPL-3.0.txt) or later | A separate file next to the browser. Source and build script: `ublock-origin-…-source.zip` in the release · Отдельный файл рядом с браузером. Исходный текст и сценарий сборки: `ublock-origin-…-source.zip` в выпуске |
| Filter lists · Списки фильтров: [EasyList, EasyPrivacy](https://easylist.to/pages/licence.html) | GPL-3.0 or CC BY-SA 3.0 | Unmodified text files in `shield` · Текстовые файлы без изменений в папке `shield` |
| [EasyList Cookie List](https://easylist.to/) | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) | Same · То же |
| [uBlock Origin filters](https://github.com/uBlockOrigin/uAssets), [RU AdList](https://github.com/dimisa-RUAdList/RUAdListCDN) | [GPL-3.0](licenses/GPL-3.0.txt) | Same · То же |
| [Bergamot Translator](https://browser.mt/) 0.4.9 | [MPL-2.0](licenses/MPL-2.0-bergamot.txt) | Unmodified. [Source](https://github.com/browsermt/bergamot-translator). Mozilla’s language models are downloaded when you first translate a page · Без изменений. [Исходный текст](https://github.com/browsermt/bergamot-translator). Языковые модели Mozilla скачиваются при первом переводе |
| [Lucide](https://lucide.dev/) icons · значки | [ISC](licenses/ISC-lucide.txt) | |
| [flag-icons](https://github.com/lipis/flag-icons) | [MIT](licenses/MIT-flag-icons.txt) | |
| [Simple Icons](https://simpleicons.org/): search engine and Telegram logos · знаки поисковых систем и Telegram | CC0 1.0 | The logos are trademarks of their owners · Знаки принадлежат их владельцам |
| [gilbarbara/logos](https://github.com/gilbarbara/logos): Chrome, Edge, Firefox, Opera logos · знаки Chrome, Edge, Firefox, Opera | CC0 1.0 | Same · То же |
| [Yandex Browser logo](https://commons.wikimedia.org/wiki/File:Yandex_Browser_icon.svg) and [Yandex letter](https://commons.wikimedia.org/wiki/File:Yandex_icon.svg) · знак Яндекс Браузера и буква Яндекса | Public domain · Общественное достояние | Trademarks of Yandex, from Wikimedia Commons · Товарные знаки Яндекса, взяты с Wikimedia Commons |

Countries by IP address come from the [api.country.is](https://country.is/) service, which uses Cloudflare and GeoLite2 data. This product includes GeoLite2 data created by MaxMind, available from https://www.maxmind.com. · Страну по IP-адресу сообщает сервис [api.country.is](https://country.is/) по данным Cloudflare и GeoLite2, созданным [MaxMind](https://www.maxmind.com).

## In Aether Shot and Aether Duet · В Aether Shot и Aether Duet

| Part · Часть | License · Лицензия |
|---|---|
| [Inter](https://rsms.me/inter/), the font in Aether Shot · шрифт в Aether Shot | [OFL 1.1](licenses/OFL-1.1-inter.txt) |
| [Svelte](https://svelte.dev/), [Tauri API](https://tauri.app/) in Aether Duet · в Aether Duet | [MIT](licenses/MIT-aether-duet-interface.txt) |

## Rust libraries · Библиотеки Rust

Used unmodified. License texts are in [`licenses/rust-crates.txt`](licenses/rust-crates.txt). Source code of each library, including those under MPL-2.0, is on its page at crates.io.

Используются без изменений. Тексты лицензий — в [`licenses/rust-crates.txt`](licenses/rust-crates.txt). Исходный код каждой библиотеки, в том числе под MPL-2.0, — на её странице в crates.io.

<details>
<summary>The whole list · Весь список</summary>

<!-- crates:start -->
| Library | Version | License | Used in |
|---|---|---|---|
| [adblock](https://crates.io/crates/adblock/0.13.3) | 0.13.3 | MPL-2.0 | Aether |
| [addr](https://crates.io/crates/addr/0.15.6) | 0.15.6 | MIT/Apache-2.0 | Aether |
| [adler2](https://crates.io/crates/adler2/2.0.1) | 2.0.1 | 0BSD OR MIT OR Apache-2.0 | Aether, Aether Duet |
| [aead](https://crates.io/crates/aead/0.5.2) | 0.5.2 | MIT OR Apache-2.0 | Aether |
| [aes](https://crates.io/crates/aes/0.8.4) | 0.8.4 | MIT OR Apache-2.0 | Aether |
| [aho-corasick](https://crates.io/crates/aho-corasick/1.1.5) | 1.1.5 | Unlicense OR MIT | Aether, Aether Duet |
| [alloc-no-stdlib](https://crates.io/crates/alloc-no-stdlib/3.0.0) | 3.0.0 | BSD-3-Clause | Aether Duet |
| [alloc-stdlib](https://crates.io/crates/alloc-stdlib/0.3.0) | 0.3.0 | BSD-3-Clause | Aether Duet |
| [anstream](https://crates.io/crates/anstream/1.0.0) | 1.0.0 | MIT OR Apache-2.0 | Aether |
| [anstyle](https://crates.io/crates/anstyle/1.0.14) | 1.0.14 | MIT OR Apache-2.0 | Aether |
| [anstyle-parse](https://crates.io/crates/anstyle-parse/1.0.0) | 1.0.0 | MIT OR Apache-2.0 | Aether |
| [anstyle-query](https://crates.io/crates/anstyle-query/1.1.5) | 1.1.5 | MIT OR Apache-2.0 | Aether |
| [anstyle-wincon](https://crates.io/crates/anstyle-wincon/3.0.11) | 3.0.11 | MIT OR Apache-2.0 | Aether |
| [anyhow](https://crates.io/crates/anyhow/1.0.104) | 1.0.104 | MIT OR Apache-2.0 | Aether, Aether Duet |
| [argon2](https://crates.io/crates/argon2/0.5.3) | 0.5.3 | MIT OR Apache-2.0 | Aether |
| [arrayvec](https://crates.io/crates/arrayvec/0.7.8) | 0.7.8 | MIT OR Apache-2.0 | Aether |
| [atomic-waker](https://crates.io/crates/atomic-waker/1.1.2) | 1.1.2 | Apache-2.0 OR MIT | Aether Duet |
| [base64](https://crates.io/crates/base64/0.22.1) | 0.22.1 | MIT OR Apache-2.0 | Aether, Aether Duet |
| [base64](https://crates.io/crates/base64/0.23.1) | 0.23.1 | MIT OR Apache-2.0 | Aether Duet |
| [base64ct](https://crates.io/crates/base64ct/1.8.3) | 1.8.3 | Apache-2.0 OR MIT | Aether |
| [bit-set](https://crates.io/crates/bit-set/0.8.0) | 0.8.0 | Apache-2.0 OR MIT | Aether Duet |
| [bit-vec](https://crates.io/crates/bit-vec/0.8.0) | 0.8.0 | Apache-2.0 OR MIT | Aether Duet |
| [bitflags](https://crates.io/crates/bitflags/1.3.2) | 1.3.2 | MIT/Apache-2.0 | Aether Duet |
| [bitflags](https://crates.io/crates/bitflags/2.13.2) | 2.13.2 | MIT OR Apache-2.0 | Aether, Aether Duet |
| [blake2](https://crates.io/crates/blake2/0.10.6) | 0.10.6 | MIT OR Apache-2.0 | Aether |
| [block-buffer](https://crates.io/crates/block-buffer/0.10.4) | 0.10.4 | MIT OR Apache-2.0 | Aether |
| [block-padding](https://crates.io/crates/block-padding/0.3.3) | 0.3.3 | MIT OR Apache-2.0 | Aether |
| [brotli](https://crates.io/crates/brotli/9.1.1) | 9.1.1 | BSD-3-Clause AND MIT | Aether Duet |
| [brotli-decompressor](https://crates.io/crates/brotli-decompressor/6.2.0) | 6.2.0 | BSD-3-Clause/MIT | Aether Duet |
| [bs58](https://crates.io/crates/bs58/0.5.1) | 0.5.1 | MIT/Apache-2.0 | Aether Duet |
| [bytemuck](https://crates.io/crates/bytemuck/1.25.2) | 1.25.2 | Zlib OR Apache-2.0 OR MIT | Aether Duet |
| [byteorder-lite](https://crates.io/crates/byteorder-lite/0.1.0) | 0.1.0 | Unlicense OR MIT | Aether Duet |
| [bytes](https://crates.io/crates/bytes/1.12.1) | 1.12.1 | MIT | Aether Duet |
| [camino](https://crates.io/crates/camino/1.2.6) | 1.2.6 | MIT OR Apache-2.0 | Aether Duet |
| [cargo-platform](https://crates.io/crates/cargo-platform/0.1.9) | 0.1.9 | MIT OR Apache-2.0 | Aether Duet |
| [cargo_metadata](https://crates.io/crates/cargo_metadata/0.19.2) | 0.19.2 | MIT | Aether Duet |
| [cbc](https://crates.io/crates/cbc/0.1.2) | 0.1.2 | MIT OR Apache-2.0 | Aether |
| [cfb](https://crates.io/crates/cfb/0.14.0) | 0.14.0 | MIT | Aether Duet |
| [cfg-if](https://crates.io/crates/cfg-if/1.0.5) | 1.0.5 | MIT OR Apache-2.0 | Aether, Aether Duet |
| [chacha20](https://crates.io/crates/chacha20/0.9.1) | 0.9.1 | Apache-2.0 OR MIT | Aether |
| [chacha20poly1305](https://crates.io/crates/chacha20poly1305/0.10.1) | 0.10.1 | Apache-2.0 OR MIT | Aether |
| [chrono](https://crates.io/crates/chrono/0.4.45) | 0.4.45 | MIT OR Apache-2.0 | Aether, Aether Duet |
| [cipher](https://crates.io/crates/cipher/0.4.4) | 0.4.4 | MIT OR Apache-2.0 | Aether |
| [clap](https://crates.io/crates/clap/4.6.1) | 4.6.1 | MIT OR Apache-2.0 | Aether |
| [clap_builder](https://crates.io/crates/clap_builder/4.6.0) | 4.6.0 | MIT OR Apache-2.0 | Aether |
| [clap_lex](https://crates.io/crates/clap_lex/1.1.0) | 1.1.0 | MIT OR Apache-2.0 | Aether |
| [colorchoice](https://crates.io/crates/colorchoice/1.0.5) | 1.0.5 | MIT OR Apache-2.0 | Aether |
| [constant_time_eq](https://crates.io/crates/constant_time_eq/0.6.2) | 0.6.2 | CC0-1.0 OR MIT-0 OR Apache-2.0 | Aether |
| [cookie](https://crates.io/crates/cookie/0.18.2) | 0.18.2 | MIT OR Apache-2.0 | Aether Duet |
| [core_detect](https://crates.io/crates/core_detect/1.0.0) | 1.0.0 | MIT/Apache-2.0 | Aether Duet |
| [cpufeatures](https://crates.io/crates/cpufeatures/0.2.17) | 0.2.17 | MIT OR Apache-2.0 | Aether |
| [crc32fast](https://crates.io/crates/crc32fast/1.5.4) | 1.5.4 | MIT OR Apache-2.0 | Aether Duet |
| [crc32fast](https://crates.io/crates/crc32fast/1.5.6) | 1.5.6 | MIT OR Apache-2.0 | Aether |
| [crossbeam-channel](https://crates.io/crates/crossbeam-channel/0.5.17) | 0.5.17 | MIT OR Apache-2.0 | Aether Duet |
| [crossbeam-utils](https://crates.io/crates/crossbeam-utils/0.8.23) | 0.8.23 | MIT OR Apache-2.0 | Aether Duet |
| [crypto-common](https://crates.io/crates/crypto-common/0.1.7) | 0.1.7 | MIT OR Apache-2.0 | Aether |
| [cssparser](https://crates.io/crates/cssparser/0.35.0) | 0.35.0 | MPL-2.0 | Aether |
| [cssparser](https://crates.io/crates/cssparser/0.37.0) | 0.37.0 | MPL-2.0 | Aether Duet |
| [csv](https://crates.io/crates/csv/1.4.0) | 1.4.0 | Unlicense/MIT | Aether |
| [csv-core](https://crates.io/crates/csv-core/0.1.13) | 0.1.13 | Unlicense/MIT | Aether |
| [ctor](https://crates.io/crates/ctor/1.0.13) | 1.0.13 | Apache-2.0 OR MIT | Aether Duet |
| [defmt](https://crates.io/crates/defmt/1.2.0) | 1.2.0 | MIT OR Apache-2.0 | Aether Duet |
| [deranged](https://crates.io/crates/deranged/0.5.9) | 0.5.9 | MIT OR Apache-2.0 | Aether Duet |
| [derive_more](https://crates.io/crates/derive_more/2.1.1) | 2.1.1 | MIT | Aether, Aether Duet |
| [digest](https://crates.io/crates/digest/0.10.7) | 0.10.7 | MIT OR Apache-2.0 | Aether |
| [dirs](https://crates.io/crates/dirs/7.0.0) | 7.0.0 | MIT OR Apache-2.0 | Aether Duet |
| [dirs-sys](https://crates.io/crates/dirs-sys/0.5.0) | 0.5.0 | MIT OR Apache-2.0 | Aether Duet |
| [dom_query](https://crates.io/crates/dom_query/0.28.0) | 0.28.0 | MIT | Aether Duet |
| [dpi](https://crates.io/crates/dpi/0.1.2) | 0.1.2 | Apache-2.0 AND MIT | Aether Duet |
| [dtoa](https://crates.io/crates/dtoa/1.0.11) | 1.0.11 | MIT OR Apache-2.0 | Aether, Aether Duet |
| [dtoa-short](https://crates.io/crates/dtoa-short/0.3.5) | 0.3.5 | MPL-2.0 | Aether, Aether Duet |
| [dunce](https://crates.io/crates/dunce/1.0.5) | 1.0.5 | CC0-1.0 OR MIT-0 OR Apache-2.0 | Aether Duet |
| [dyn-clone](https://crates.io/crates/dyn-clone/1.0.20) | 1.0.20 | MIT OR Apache-2.0 | Aether Duet |
| [either](https://crates.io/crates/either/1.19.0) | 1.19.0 | MIT OR Apache-2.0 | Aether |
| [encoding_rs](https://crates.io/crates/encoding_rs/0.8.44) | 0.8.44 | (Apache-2.0 OR MIT) AND BSD-3-Clause | Aether Duet |
| [equivalent](https://crates.io/crates/equivalent/1.0.3) | 1.0.3 | Apache-2.0 OR MIT | Aether, Aether Duet |
| [erased-serde](https://crates.io/crates/erased-serde/0.4.11) | 0.4.11 | MIT OR Apache-2.0 | Aether Duet |
| [fallible-iterator](https://crates.io/crates/fallible-iterator/0.3.0) | 0.3.0 | MIT/Apache-2.0 | Aether |
| [fallible-streaming-iterator](https://crates.io/crates/fallible-streaming-iterator/0.1.9) | 0.1.9 | MIT/Apache-2.0 | Aether |
| [fdeflate](https://crates.io/crates/fdeflate/0.3.7) | 0.3.7 | MIT OR Apache-2.0 | Aether Duet |
| [flatbuffers](https://crates.io/crates/flatbuffers/25.12.19) | 25.12.19 | Apache-2.0 | Aether |
| [flate2](https://crates.io/crates/flate2/1.1.10) | 1.1.10 | MIT OR Apache-2.0 | Aether Duet |
| [flate2](https://crates.io/crates/flate2/1.1.11) | 1.1.11 | MIT OR Apache-2.0 | Aether |
| [fnv](https://crates.io/crates/fnv/1.0.7) | 1.0.7 | Apache-2.0 / MIT | Aether Duet |
| [foldhash](https://crates.io/crates/foldhash/0.2.0) | 0.2.0 | Zlib | Aether, Aether Duet |
| [form_urlencoded](https://crates.io/crates/form_urlencoded/1.2.2) | 1.2.2 | MIT OR Apache-2.0 | Aether, Aether Duet |
| [futures-channel](https://crates.io/crates/futures-channel/0.3.34) | 0.3.34 | MIT OR Apache-2.0 | Aether Duet |
| [futures-core](https://crates.io/crates/futures-core/0.3.34) | 0.3.34 | MIT OR Apache-2.0 | Aether Duet |
| [futures-io](https://crates.io/crates/futures-io/0.3.34) | 0.3.34 | MIT OR Apache-2.0 | Aether Duet |
| [futures-sink](https://crates.io/crates/futures-sink/0.3.34) | 0.3.34 | MIT OR Apache-2.0 | Aether Duet |
| [futures-task](https://crates.io/crates/futures-task/0.3.34) | 0.3.34 | MIT OR Apache-2.0 | Aether Duet |
| [futures-util](https://crates.io/crates/futures-util/0.3.34) | 0.3.34 | MIT OR Apache-2.0 | Aether Duet |
| [generic-array](https://crates.io/crates/generic-array/0.14.7) | 0.14.7 | MIT | Aether |
| [getrandom](https://crates.io/crates/getrandom/0.2.17) | 0.2.17 | MIT OR Apache-2.0 | Aether, Aether Duet |
| [getrandom](https://crates.io/crates/getrandom/0.3.4) | 0.3.4 | MIT OR Apache-2.0 | Aether Duet |
| [getrandom](https://crates.io/crates/getrandom/0.4.3) | 0.4.3 | MIT OR Apache-2.0 | Aether, Aether Duet |
| [glob](https://crates.io/crates/glob/0.3.4) | 0.3.4 | MIT OR Apache-2.0 | Aether Duet |
| [h2](https://crates.io/crates/h2/0.4.20) | 0.4.20 | MIT | Aether Duet |
| [hashbrown](https://crates.io/crates/hashbrown/0.12.3) | 0.12.3 | MIT OR Apache-2.0 | Aether Duet |
| [hashbrown](https://crates.io/crates/hashbrown/0.17.1) | 0.17.1 | MIT OR Apache-2.0 | Aether, Aether Duet |
| [hashlink](https://crates.io/crates/hashlink/0.12.2) | 0.12.2 | MIT OR Apache-2.0 | Aether |
| [heck](https://crates.io/crates/heck/0.5.0) | 0.5.0 | MIT OR Apache-2.0 | Aether Duet |
| [hex](https://crates.io/crates/hex/0.4.3) | 0.4.3 | MIT OR Apache-2.0 | Aether Duet |
| [hmac](https://crates.io/crates/hmac/0.12.1) | 0.12.1 | MIT OR Apache-2.0 | Aether |
| [html5ever](https://crates.io/crates/html5ever/0.39.0) | 0.39.0 | MIT OR Apache-2.0 | Aether Duet |
| [http](https://crates.io/crates/http/1.5.0) | 1.5.0 | MIT OR Apache-2.0 | Aether Duet |
| [http-body](https://crates.io/crates/http-body/1.1.0) | 1.1.0 | MIT | Aether Duet |
| [http-body-util](https://crates.io/crates/http-body-util/0.1.5) | 0.1.5 | MIT | Aether Duet |
| [httparse](https://crates.io/crates/httparse/1.10.1) | 1.10.1 | MIT OR Apache-2.0 | Aether Duet |
| [hyper](https://crates.io/crates/hyper/1.12.0) | 1.12.0 | MIT | Aether Duet |
| [hyper-rustls](https://crates.io/crates/hyper-rustls/0.27.10) | 0.27.10 | Apache-2.0 OR ISC OR MIT | Aether Duet |
| [hyper-tls](https://crates.io/crates/hyper-tls/0.6.0) | 0.6.0 | MIT/Apache-2.0 | Aether Duet |
| [hyper-util](https://crates.io/crates/hyper-util/0.1.21) | 0.1.21 | MIT | Aether Duet |
| [icu_collections](https://crates.io/crates/icu_collections/2.3.0) | 2.3.0 | Unicode-3.0 | Aether |
| [icu_collections](https://crates.io/crates/icu_collections/2.4.0) | 2.4.0 | Unicode-3.0 | Aether Duet |
| [icu_locale_core](https://crates.io/crates/icu_locale_core/2.3.0) | 2.3.0 | Unicode-3.0 | Aether |
| [icu_locale_core](https://crates.io/crates/icu_locale_core/2.4.0) | 2.4.0 | Unicode-3.0 | Aether Duet |
| [icu_normalizer](https://crates.io/crates/icu_normalizer/2.3.0) | 2.3.0 | Unicode-3.0 | Aether |
| [icu_normalizer](https://crates.io/crates/icu_normalizer/2.4.0) | 2.4.0 | Unicode-3.0 | Aether Duet |
| [icu_normalizer_data](https://crates.io/crates/icu_normalizer_data/2.3.0) | 2.3.0 | Unicode-3.0 | Aether |
| [icu_normalizer_data](https://crates.io/crates/icu_normalizer_data/2.4.0) | 2.4.0 | Unicode-3.0 | Aether Duet |
| [icu_properties](https://crates.io/crates/icu_properties/2.3.0) | 2.3.0 | Unicode-3.0 | Aether |
| [icu_properties](https://crates.io/crates/icu_properties/2.4.0) | 2.4.0 | Unicode-3.0 | Aether Duet |
| [icu_properties_data](https://crates.io/crates/icu_properties_data/2.3.0) | 2.3.0 | Unicode-3.0 | Aether |
| [icu_properties_data](https://crates.io/crates/icu_properties_data/2.4.0) | 2.4.0 | Unicode-3.0 | Aether Duet |
| [icu_provider](https://crates.io/crates/icu_provider/2.3.1) | 2.3.1 | Unicode-3.0 | Aether |
| [icu_provider](https://crates.io/crates/icu_provider/2.4.0) | 2.4.0 | Unicode-3.0 | Aether Duet |
| [idna](https://crates.io/crates/idna/1.1.0) | 1.1.0 | MIT OR Apache-2.0 | Aether, Aether Duet |
| [idna_adapter](https://crates.io/crates/idna_adapter/1.2.2) | 1.2.2 | Apache-2.0 OR MIT | Aether, Aether Duet |
| [image](https://crates.io/crates/image/0.25.10) | 0.25.10 | MIT OR Apache-2.0 | Aether Duet |
| [indexmap](https://crates.io/crates/indexmap/1.9.3) | 1.9.3 | Apache-2.0 OR MIT | Aether Duet |
| [indexmap](https://crates.io/crates/indexmap/2.14.2) | 2.14.2 | Apache-2.0 OR MIT | Aether, Aether Duet |
| [infer](https://crates.io/crates/infer/0.22.0) | 0.22.0 | MIT | Aether Duet |
| [inout](https://crates.io/crates/inout/0.1.4) | 0.1.4 | MIT OR Apache-2.0 | Aether |
| [ipnet](https://crates.io/crates/ipnet/2.12.2) | 2.12.2 | MIT OR Apache-2.0 | Aether Duet |
| [is_terminal_polyfill](https://crates.io/crates/is_terminal_polyfill/1.70.2) | 1.70.2 | MIT OR Apache-2.0 | Aether |
| [itertools](https://crates.io/crates/itertools/0.14.0) | 0.14.0 | MIT OR Apache-2.0 | Aether |
| [itoa](https://crates.io/crates/itoa/1.0.18) | 1.0.18 | MIT OR Apache-2.0 | Aether, Aether Duet |
| [jiff](https://crates.io/crates/jiff/0.2.39) | 0.2.39 | Unlicense OR MIT | Aether Duet |
| [jiff-core](https://crates.io/crates/jiff-core/0.1.2) | 0.1.2 | Unlicense OR MIT | Aether Duet |
| [jiff-tzdb](https://crates.io/crates/jiff-tzdb/0.1.9) | 0.1.9 | Unlicense OR MIT | Aether Duet |
| [jiff-tzdb-platform](https://crates.io/crates/jiff-tzdb-platform/0.1.3) | 0.1.3 | Unlicense OR MIT | Aether Duet |
| [json-patch](https://crates.io/crates/json-patch/4.2.0) | 4.2.0 | MIT/Apache-2.0 | Aether Duet |
| [jsonptr](https://crates.io/crates/jsonptr/0.7.1) | 0.7.1 | MIT OR Apache-2.0 | Aether Duet |
| [keyboard-types](https://crates.io/crates/keyboard-types/0.8.3) | 0.8.3 | MIT OR Apache-2.0 | Aether Duet |
| [libc](https://crates.io/crates/libc/0.2.191) | 0.2.191 | MIT OR Apache-2.0 | Aether Duet |
| [libsqlite3-sys](https://crates.io/crates/libsqlite3-sys/0.38.2) | 0.38.2 | MIT | Aether |
| [litemap](https://crates.io/crates/litemap/0.8.3) | 0.8.3 | Unicode-3.0 | Aether, Aether Duet |
| [lock_api](https://crates.io/crates/lock_api/0.4.14) | 0.4.14 | MIT OR Apache-2.0 | Aether Duet |
| [log](https://crates.io/crates/log/0.4.35) | 0.4.35 | MIT OR Apache-2.0 | Aether, Aether Duet |
| [m3u8-rs](https://crates.io/crates/m3u8-rs/6.0.1) | 6.0.1 | MIT | Aether |
| [markup5ever](https://crates.io/crates/markup5ever/0.39.0) | 0.39.0 | MIT OR Apache-2.0 | Aether Duet |
| [memchr](https://crates.io/crates/memchr/2.8.3) | 2.8.3 | Unlicense OR MIT | Aether, Aether Duet |
| [mime](https://crates.io/crates/mime/0.3.17) | 0.3.17 | MIT OR Apache-2.0 | Aether Duet |
| [minimal-lexical](https://crates.io/crates/minimal-lexical/0.2.1) | 0.2.1 | MIT/Apache-2.0 | Aether |
| [miniz_oxide](https://crates.io/crates/miniz_oxide/0.8.9) | 0.8.9 | MIT OR Zlib OR Apache-2.0 | Aether Duet |
| [miniz_oxide](https://crates.io/crates/miniz_oxide/0.9.1) | 0.9.1 | MIT OR Zlib OR Apache-2.0 | Aether, Aether Duet |
| [mio](https://crates.io/crates/mio/1.2.4) | 1.2.4 | MIT | Aether Duet |
| [moxcms](https://crates.io/crates/moxcms/0.8.1) | 0.8.1 | BSD-3-Clause OR Apache-2.0 | Aether Duet |
| [mp4-atom](https://crates.io/crates/mp4-atom/0.17.1) | 0.17.1 | MIT OR Apache-2.0 | Aether |
| [muda](https://crates.io/crates/muda/0.20.0) | 0.20.0 | Apache-2.0 OR MIT | Aether Duet |
| [native-tls](https://crates.io/crates/native-tls/0.2.18) | 0.2.18 | MIT OR Apache-2.0 | Aether Duet |
| [new_debug_unreachable](https://crates.io/crates/new_debug_unreachable/1.0.6) | 1.0.6 | MIT | Aether, Aether Duet |
| [nom](https://crates.io/crates/nom/7.1.3) | 7.1.3 | MIT | Aether |
| [num](https://crates.io/crates/num/0.4.3) | 0.4.3 | MIT OR Apache-2.0 | Aether |
| [num-bigint](https://crates.io/crates/num-bigint/0.4.8) | 0.4.8 | MIT OR Apache-2.0 | Aether |
| [num-complex](https://crates.io/crates/num-complex/0.4.6) | 0.4.6 | MIT OR Apache-2.0 | Aether |
| [num-conv](https://crates.io/crates/num-conv/0.2.2) | 0.2.2 | MIT OR Apache-2.0 | Aether Duet |
| [num-integer](https://crates.io/crates/num-integer/0.1.47) | 0.1.47 | MIT OR Apache-2.0 | Aether |
| [num-iter](https://crates.io/crates/num-iter/0.1.46) | 0.1.46 | MIT OR Apache-2.0 | Aether |
| [num-rational](https://crates.io/crates/num-rational/0.4.2) | 0.4.2 | MIT OR Apache-2.0 | Aether |
| [num-traits](https://crates.io/crates/num-traits/0.2.19) | 0.2.19 | MIT OR Apache-2.0 | Aether, Aether Duet |
| [once_cell](https://crates.io/crates/once_cell/1.21.4) | 1.21.4 | MIT OR Apache-2.0 | Aether, Aether Duet |
| [once_cell_polyfill](https://crates.io/crates/once_cell_polyfill/1.70.2) | 1.70.2 | MIT OR Apache-2.0 | Aether |
| [opaque-debug](https://crates.io/crates/opaque-debug/0.3.1) | 0.3.1 | MIT OR Apache-2.0 | Aether |
| [option-ext](https://crates.io/crates/option-ext/0.2.0) | 0.2.0 | MPL-2.0 | Aether Duet |
| [parking_lot](https://crates.io/crates/parking_lot/0.12.5) | 0.12.5 | MIT OR Apache-2.0 | Aether Duet |
| [parking_lot_core](https://crates.io/crates/parking_lot_core/0.9.12) | 0.9.12 | MIT OR Apache-2.0 | Aether Duet |
| [password-hash](https://crates.io/crates/password-hash/0.5.0) | 0.5.0 | MIT OR Apache-2.0 | Aether |
| [percent-encoding](https://crates.io/crates/percent-encoding/2.3.2) | 2.3.2 | MIT OR Apache-2.0 | Aether, Aether Duet |
| [phf](https://crates.io/crates/phf/0.11.3) | 0.11.3 | MIT | Aether |
| [phf](https://crates.io/crates/phf/0.13.1) | 0.13.1 | MIT | Aether Duet |
| [phf_shared](https://crates.io/crates/phf_shared/0.11.3) | 0.11.3 | MIT | Aether |
| [phf_shared](https://crates.io/crates/phf_shared/0.13.1) | 0.13.1 | MIT | Aether Duet |
| [pin-project-lite](https://crates.io/crates/pin-project-lite/0.2.17) | 0.2.17 | Apache-2.0 OR MIT | Aether, Aether Duet |
| [plist](https://crates.io/crates/plist/1.10.3) | 1.10.3 | MIT | Aether Duet |
| [png](https://crates.io/crates/png/0.18.1) | 0.18.1 | MIT OR Apache-2.0 | Aether Duet |
| [poly1305](https://crates.io/crates/poly1305/0.8.0) | 0.8.0 | Apache-2.0 OR MIT | Aether |
| [potential_utf](https://crates.io/crates/potential_utf/0.1.6) | 0.1.6 | Unicode-3.0 | Aether, Aether Duet |
| [powerfmt](https://crates.io/crates/powerfmt/0.2.1) | 0.2.1 | MIT OR Apache-2.0 | Aether Duet |
| [precomputed-hash](https://crates.io/crates/precomputed-hash/0.1.1) | 0.1.1 | MIT | Aether, Aether Duet |
| [proc-macro2](https://crates.io/crates/proc-macro2/1.0.107) | 1.0.107 | MIT OR Apache-2.0 | Aether Duet |
| [psl](https://crates.io/crates/psl/2.1.245) | 2.1.245 | MIT/Apache-2.0 | Aether |
| [psl-types](https://crates.io/crates/psl-types/2.0.11) | 2.0.11 | MIT/Apache-2.0 | Aether |
| [pxfm](https://crates.io/crates/pxfm/0.1.30) | 0.1.30 | BSD-3-Clause OR Apache-2.0 | Aether Duet |
| [quick-xml](https://crates.io/crates/quick-xml/0.42.0) | 0.42.0 | MIT | Aether Duet |
| [quote](https://crates.io/crates/quote/1.0.47) | 1.0.47 | MIT OR Apache-2.0 | Aether Duet |
| [rand_core](https://crates.io/crates/rand_core/0.6.4) | 0.6.4 | MIT OR Apache-2.0 | Aether |
| [raw-window-handle](https://crates.io/crates/raw-window-handle/0.6.2) | 0.6.2 | MIT OR Apache-2.0 OR Zlib | Aether Duet |
| [ref-cast](https://crates.io/crates/ref-cast/1.0.27) | 1.0.27 | MIT OR Apache-2.0 | Aether Duet |
| [regex](https://crates.io/crates/regex/1.13.1) | 1.13.1 | MIT OR Apache-2.0 | Aether, Aether Duet |
| [regex-automata](https://crates.io/crates/regex-automata/0.4.18) | 0.4.18 | MIT OR Apache-2.0 | Aether, Aether Duet |
| [regex-syntax](https://crates.io/crates/regex-syntax/0.8.11) | 0.8.11 | MIT OR Apache-2.0 | Aether, Aether Duet |
| [reqwest](https://crates.io/crates/reqwest/0.12.28) | 0.12.28 | MIT OR Apache-2.0 | Aether Duet |
| [ring](https://crates.io/crates/ring/0.17.14) | 0.17.14 | Apache-2.0 AND ISC | Aether, Aether Duet |
| [roxmltree](https://crates.io/crates/roxmltree/0.21.2) | 0.21.2 | MIT OR Apache-2.0 | Aether |
| [rusqlite](https://crates.io/crates/rusqlite/0.40.2) | 0.40.2 | MIT | Aether |
| [rustc-hash](https://crates.io/crates/rustc-hash/2.1.3) | 2.1.3 | Apache-2.0 OR MIT | Aether, Aether Duet |
| [rustls](https://crates.io/crates/rustls/0.23.46) | 0.23.46 | Apache-2.0 OR ISC OR MIT | Aether Duet |
| [rustls](https://crates.io/crates/rustls/0.23.49) | 0.23.49 | Apache-2.0 OR ISC OR MIT | Aether |
| [rustls-pki-types](https://crates.io/crates/rustls-pki-types/1.15.1) | 1.15.1 | MIT OR Apache-2.0 | Aether Duet |
| [rustls-pki-types](https://crates.io/crates/rustls-pki-types/1.16.0) | 1.16.0 | MIT OR Apache-2.0 | Aether |
| [rustls-webpki](https://crates.io/crates/rustls-webpki/0.103.16) | 0.103.16 | ISC | Aether Duet |
| [rustls-webpki](https://crates.io/crates/rustls-webpki/0.103.17) | 0.103.17 | ISC | Aether |
| [ryu](https://crates.io/crates/ryu/1.0.23) | 1.0.23 | Apache-2.0 OR BSL-1.0 | Aether, Aether Duet |
| [same-file](https://crates.io/crates/same-file/1.0.6) | 1.0.6 | Unlicense/MIT | Aether Duet |
| [schannel](https://crates.io/crates/schannel/0.1.30) | 0.1.30 | MIT | Aether Duet |
| [schemars](https://crates.io/crates/schemars/0.8.22) | 0.8.22 | MIT | Aether Duet |
| [schemars](https://crates.io/crates/schemars/0.9.0) | 0.9.0 | MIT | Aether Duet |
| [schemars](https://crates.io/crates/schemars/1.2.3) | 1.2.3 | MIT | Aether Duet |
| [scopeguard](https://crates.io/crates/scopeguard/1.2.0) | 1.2.0 | MIT OR Apache-2.0 | Aether Duet |
| [seahash](https://crates.io/crates/seahash/4.1.0) | 4.1.0 | MIT | Aether |
| [selectors](https://crates.io/crates/selectors/0.32.0) | 0.32.0 | MPL-2.0 | Aether |
| [selectors](https://crates.io/crates/selectors/0.38.0) | 0.38.0 | MPL-2.0 | Aether Duet |
| [semver](https://crates.io/crates/semver/1.0.28) | 1.0.28 | MIT OR Apache-2.0 | Aether Duet |
| [serde](https://crates.io/crates/serde/1.0.229) | 1.0.229 | MIT OR Apache-2.0 | Aether, Aether Duet |
| [serde-untagged](https://crates.io/crates/serde-untagged/0.1.9) | 0.1.9 | MIT OR Apache-2.0 | Aether Duet |
| [serde_core](https://crates.io/crates/serde_core/1.0.229) | 1.0.229 | MIT OR Apache-2.0 | Aether, Aether Duet |
| [serde_json](https://crates.io/crates/serde_json/1.0.151) | 1.0.151 | MIT OR Apache-2.0 | Aether |
| [serde_json](https://crates.io/crates/serde_json/1.0.154) | 1.0.154 | MIT OR Apache-2.0 | Aether Duet |
| [serde_spanned](https://crates.io/crates/serde_spanned/1.1.2) | 1.1.2 | MIT OR Apache-2.0 | Aether Duet |
| [serde_urlencoded](https://crates.io/crates/serde_urlencoded/0.7.1) | 0.7.1 | MIT/Apache-2.0 | Aether Duet |
| [serde_with](https://crates.io/crates/serde_with/3.24.0) | 3.24.0 | MIT OR Apache-2.0 | Aether Duet |
| [serialize-to-javascript](https://crates.io/crates/serialize-to-javascript/0.1.2) | 0.1.2 | MIT OR Apache-2.0 | Aether Duet |
| [servo_arc](https://crates.io/crates/servo_arc/0.4.3) | 0.4.3 | MIT OR Apache-2.0 | Aether, Aether Duet |
| [sha1](https://crates.io/crates/sha1/0.10.6) | 0.10.6 | MIT OR Apache-2.0 | Aether |
| [sha2](https://crates.io/crates/sha2/0.10.9) | 0.10.9 | MIT OR Apache-2.0 | Aether |
| [simd-adler32](https://crates.io/crates/simd-adler32/0.3.10) | 0.3.10 | MIT | Aether, Aether Duet |
| [simdutf8](https://crates.io/crates/simdutf8/0.1.5) | 0.1.5 | MIT OR Apache-2.0 | Aether Duet |
| [siphasher](https://crates.io/crates/siphasher/1.0.4) | 1.0.4 | MIT OR Apache-2.0 | Aether, Aether Duet |
| [slab](https://crates.io/crates/slab/0.4.12) | 0.4.12 | MIT | Aether Duet |
| [smallvec](https://crates.io/crates/smallvec/1.16.2) | 1.16.2 | MIT OR Apache-2.0 | Aether |
| [smallvec](https://crates.io/crates/smallvec/1.16.4) | 1.16.4 | MIT OR Apache-2.0 | Aether Duet |
| [socket2](https://crates.io/crates/socket2/0.6.5) | 0.6.5 | MIT OR Apache-2.0 | Aether, Aether Duet |
| [softbuffer](https://crates.io/crates/softbuffer/0.4.8) | 0.4.8 | MIT OR Apache-2.0 | Aether Duet |
| [stable_deref_trait](https://crates.io/crates/stable_deref_trait/1.2.1) | 1.2.1 | MIT OR Apache-2.0 | Aether, Aether Duet |
| [string_cache](https://crates.io/crates/string_cache/0.9.0) | 0.9.0 | MIT OR Apache-2.0 | Aether Duet |
| [strsim](https://crates.io/crates/strsim/0.11.1) | 0.11.1 | MIT | Aether |
| [subtle](https://crates.io/crates/subtle/2.6.1) | 2.6.1 | BSD-3-Clause | Aether, Aether Duet |
| [sync_wrapper](https://crates.io/crates/sync_wrapper/1.0.2) | 1.0.2 | Apache-2.0 | Aether Duet |
| [tao](https://crates.io/crates/tao/0.37.2) | 0.37.2 | Apache-2.0 | Aether Duet |
| [tauri](https://crates.io/crates/tauri/2.12.5) | 2.12.5 | Apache-2.0 OR MIT | Aether Duet |
| [tauri-plugin-single-instance](https://crates.io/crates/tauri-plugin-single-instance/2.5.5) | 2.5.5 | Apache-2.0 OR MIT | Aether Duet |
| [tauri-runtime](https://crates.io/crates/tauri-runtime/2.12.2) | 2.12.2 | Apache-2.0 OR MIT | Aether Duet |
| [tauri-runtime-wry](https://crates.io/crates/tauri-runtime-wry/2.12.3) | 2.12.3 | Apache-2.0 OR MIT | Aether Duet |
| [tauri-utils](https://crates.io/crates/tauri-utils/2.10.2) | 2.10.2 | Apache-2.0 OR MIT | Aether Duet |
| [tendril](https://crates.io/crates/tendril/0.5.1) | 0.5.1 | MIT OR Apache-2.0 | Aether Duet |
| [thiserror](https://crates.io/crates/thiserror/1.0.69) | 1.0.69 | MIT OR Apache-2.0 | Aether |
| [thiserror](https://crates.io/crates/thiserror/2.0.21) | 2.0.21 | MIT OR Apache-2.0 | Aether, Aether Duet |
| [time](https://crates.io/crates/time/0.3.55) | 0.3.55 | MIT OR Apache-2.0 | Aether Duet |
| [time-core](https://crates.io/crates/time-core/0.1.9) | 0.1.9 | MIT OR Apache-2.0 | Aether Duet |
| [tinystr](https://crates.io/crates/tinystr/0.8.4) | 0.8.4 | Unicode-3.0 | Aether |
| [tinystr](https://crates.io/crates/tinystr/0.8.5) | 0.8.5 | Unicode-3.0 | Aether Duet |
| [tinyvec](https://crates.io/crates/tinyvec/1.13.3) | 1.13.3 | Zlib OR Apache-2.0 OR MIT | Aether Duet |
| [tokio](https://crates.io/crates/tokio/1.54.1) | 1.54.1 | MIT | Aether Duet |
| [tokio-native-tls](https://crates.io/crates/tokio-native-tls/0.3.1) | 0.3.1 | MIT | Aether Duet |
| [tokio-rustls](https://crates.io/crates/tokio-rustls/0.26.6) | 0.26.6 | MIT OR Apache-2.0 | Aether Duet |
| [tokio-util](https://crates.io/crates/tokio-util/0.7.20) | 0.7.20 | MIT | Aether Duet |
| [toml](https://crates.io/crates/toml/1.1.8+spec-1.1.0) | 1.1.8+spec-1.1.0 | MIT OR Apache-2.0 | Aether Duet |
| [toml_datetime](https://crates.io/crates/toml_datetime/1.1.2+spec-1.1.0) | 1.1.2+spec-1.1.0 | MIT OR Apache-2.0 | Aether Duet |
| [toml_parser](https://crates.io/crates/toml_parser/1.1.5+spec-1.1.0) | 1.1.5+spec-1.1.0 | MIT OR Apache-2.0 | Aether Duet |
| [toml_writer](https://crates.io/crates/toml_writer/1.1.3+spec-1.1.0) | 1.1.3+spec-1.1.0 | MIT OR Apache-2.0 | Aether Duet |
| [tower](https://crates.io/crates/tower/0.5.3) | 0.5.3 | MIT | Aether Duet |
| [tower-http](https://crates.io/crates/tower-http/0.6.11) | 0.6.11 | MIT | Aether Duet |
| [tower-layer](https://crates.io/crates/tower-layer/0.3.3) | 0.3.3 | MIT | Aether Duet |
| [tower-service](https://crates.io/crates/tower-service/0.3.3) | 0.3.3 | MIT | Aether Duet |
| [tracing](https://crates.io/crates/tracing/0.1.44) | 0.1.44 | MIT | Aether, Aether Duet |
| [tracing-core](https://crates.io/crates/tracing-core/0.1.36) | 0.1.36 | MIT | Aether, Aether Duet |
| [tray-icon](https://crates.io/crates/tray-icon/0.25.1) | 0.25.1 | MIT OR Apache-2.0 | Aether Duet |
| [try-lock](https://crates.io/crates/try-lock/0.2.5) | 0.2.5 | MIT | Aether Duet |
| [typed-path](https://crates.io/crates/typed-path/0.13.0) | 0.13.0 | MIT OR Apache-2.0 | Aether |
| [typeid](https://crates.io/crates/typeid/1.0.3) | 1.0.3 | MIT OR Apache-2.0 | Aether Duet |
| [typenum](https://crates.io/crates/typenum/1.20.1) | 1.20.1 | MIT OR Apache-2.0 | Aether |
| [unicode-ident](https://crates.io/crates/unicode-ident/1.0.27) | 1.0.27 | (MIT OR Apache-2.0) AND Unicode-3.0 | Aether Duet |
| [unicode-segmentation](https://crates.io/crates/unicode-segmentation/1.13.3) | 1.13.3 | MIT OR Apache-2.0 | Aether Duet |
| [universal-hash](https://crates.io/crates/universal-hash/0.5.1) | 0.5.1 | MIT OR Apache-2.0 | Aether |
| [untrusted](https://crates.io/crates/untrusted/0.9.0) | 0.9.0 | ISC | Aether, Aether Duet |
| [url](https://crates.io/crates/url/2.5.8) | 2.5.8 | MIT OR Apache-2.0 | Aether, Aether Duet |
| [urlpattern](https://crates.io/crates/urlpattern/0.6.0) | 0.6.0 | MIT | Aether Duet |
| [utf8_iter](https://crates.io/crates/utf8_iter/1.0.4) | 1.0.4 | Apache-2.0 OR MIT | Aether |
| [utf8_iter](https://crates.io/crates/utf8_iter/1.1.0) | 1.1.0 | Apache-2.0 OR MIT | Aether Duet |
| [utf8parse](https://crates.io/crates/utf8parse/0.2.2) | 0.2.2 | Apache-2.0 OR MIT | Aether |
| [utf_types](https://crates.io/crates/utf_types/1.0.0) | 1.0.0 | Apache-2.0 OR MIT | Aether Duet |
| [uuid](https://crates.io/crates/uuid/1.29.0) | 1.29.0 | Apache-2.0 OR MIT | Aether Duet |
| [walkdir](https://crates.io/crates/walkdir/2.5.0) | 2.5.0 | Unlicense/MIT | Aether Duet |
| [want](https://crates.io/crates/want/0.3.2) | 0.3.2 | MIT | Aether Duet |
| [web-time](https://crates.io/crates/web-time/1.1.0) | 1.1.0 | MIT OR Apache-2.0 | Aether Duet |
| [web_atoms](https://crates.io/crates/web_atoms/0.2.6) | 0.2.6 | MIT OR Apache-2.0 | Aether Duet |
| [webpki-roots](https://crates.io/crates/webpki-roots/1.0.12) | 1.0.12 | CDLA-Permissive-2.0 | Aether |
| [webview2-com](https://crates.io/crates/webview2-com/0.39.1) | 0.39.1 | MIT | Aether Duet |
| [webview2-com-sys](https://crates.io/crates/webview2-com-sys/0.39.1) | 0.39.1 | MIT | Aether Duet |
| [winapi-util](https://crates.io/crates/winapi-util/0.1.11) | 0.1.11 | Unlicense OR MIT | Aether Duet |
| [window-vibrancy](https://crates.io/crates/window-vibrancy/0.8.1) | 0.8.1 | Apache-2.0 OR MIT | Aether Duet |
| [windows](https://crates.io/crates/windows/0.62.2) | 0.62.2 | MIT OR Apache-2.0 | Aether, Aether Duet, Aether Shot |
| [windows-collections](https://crates.io/crates/windows-collections/0.3.2) | 0.3.2 | MIT OR Apache-2.0 | Aether, Aether Duet, Aether Shot |
| [windows-core](https://crates.io/crates/windows-core/0.62.2) | 0.62.2 | MIT OR Apache-2.0 | Aether, Aether Duet, Aether Shot |
| [windows-future](https://crates.io/crates/windows-future/0.3.2) | 0.3.2 | MIT OR Apache-2.0 | Aether, Aether Duet, Aether Shot |
| [windows-link](https://crates.io/crates/windows-link/0.2.1) | 0.2.1 | MIT OR Apache-2.0 | Aether, Aether Duet, Aether Shot |
| [windows-numerics](https://crates.io/crates/windows-numerics/0.3.1) | 0.3.1 | MIT OR Apache-2.0 | Aether, Aether Duet, Aether Shot |
| [windows-result](https://crates.io/crates/windows-result/0.4.1) | 0.4.1 | MIT OR Apache-2.0 | Aether, Aether Duet, Aether Shot |
| [windows-strings](https://crates.io/crates/windows-strings/0.5.1) | 0.5.1 | MIT OR Apache-2.0 | Aether, Aether Duet, Aether Shot |
| [windows-sys](https://crates.io/crates/windows-sys/0.61.2) | 0.61.2 | MIT OR Apache-2.0 | Aether, Aether Duet |
| [windows-threading](https://crates.io/crates/windows-threading/0.2.1) | 0.2.1 | MIT OR Apache-2.0 | Aether, Aether Duet, Aether Shot |
| [windows-version](https://crates.io/crates/windows-version/0.1.7) | 0.1.7 | MIT OR Apache-2.0 | Aether Duet |
| [winnow](https://crates.io/crates/winnow/1.0.4) | 1.0.4 | MIT | Aether Duet |
| [winreg](https://crates.io/crates/winreg/0.56.0) | 0.56.0 | MIT | Aether |
| [writeable](https://crates.io/crates/writeable/0.6.4) | 0.6.4 | Unicode-3.0 | Aether, Aether Duet |
| [wry](https://crates.io/crates/wry/0.57.1) | 0.57.1 | Apache-2.0 OR MIT | Aether Duet |
| [yoke](https://crates.io/crates/yoke/0.8.3) | 0.8.3 | Unicode-3.0 | Aether |
| [yoke](https://crates.io/crates/yoke/0.8.4) | 0.8.4 | Unicode-3.0 | Aether Duet |
| [zerofrom](https://crates.io/crates/zerofrom/0.1.8) | 0.1.8 | Unicode-3.0 | Aether, Aether Duet |
| [zeroize](https://crates.io/crates/zeroize/1.9.0) | 1.9.0 | Apache-2.0 OR MIT | Aether |
| [zeroize](https://crates.io/crates/zeroize/1.9.1) | 1.9.1 | Apache-2.0 OR MIT | Aether Duet |
| [zerotrie](https://crates.io/crates/zerotrie/0.2.5) | 0.2.5 | Unicode-3.0 | Aether, Aether Duet |
| [zerovec](https://crates.io/crates/zerovec/0.11.8) | 0.11.8 | Unicode-3.0 | Aether |
| [zerovec](https://crates.io/crates/zerovec/0.11.9) | 0.11.9 | Unicode-3.0 | Aether Duet |
| [zip](https://crates.io/crates/zip/9.10.0) | 9.10.0 | MIT | Aether |
| [zlib-rs](https://crates.io/crates/zlib-rs/0.6.10) | 0.6.10 | Zlib | Aether |
| [zlib-rs](https://crates.io/crates/zlib-rs/0.6.8) | 0.6.8 | Zlib | Aether Duet |
| [zmij](https://crates.io/crates/zmij/1.0.23) | 1.0.23 | MIT | Aether, Aether Duet |
<!-- crates:end -->

</details>
