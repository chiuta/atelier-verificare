# Özgerişler jurnalı

[English](CHANGELOG.md) · [Română](CHANGELOG.ro.md) · [Français](CHANGELOG.fr.md) · [Italiano](CHANGELOG.it.md) · [Español](CHANGELOG.es.md) · [Português](CHANGELOG.pt.md) · [Deutsch](CHANGELOG.de.md) · [Magyar](CHANGELOG.hu.md) · [Українська](CHANGELOG.uk.md) · [Romani čhib](CHANGELOG.rmy.md) · [Türkçe](CHANGELOG.tr.md) · **Qırımtatarca** · [Русский](CHANGELOG.ru.md) · [Српски](CHANGELOG.sr.md) · [Slovenčina](CHANGELOG.sk.md) · [Български](CHANGELOG.bg.md) · [Hrvatski](CHANGELOG.hr.md) · [Ελληνικά](CHANGELOG.el.md) · [ייִדיש](CHANGELOG.yi.md) · [Čeština](CHANGELOG.cs.md) · [Polski](CHANGELOG.pl.md) · [Հայերեն](CHANGELOG.hy.md) · [Русиньскый язык](CHANGELOG.rue.md) · [Shqip](CHANGELOG.sq.md) · [Македонски](CHANGELOG.mk.md) · [Esperanto](CHANGELOG.eo.md) · [Latina](CHANGELOG.la.md)

Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) · [SemVer](https://semver.org/).

## [Unreleased]

## [0.2.1] - 2026-11-20

### Changed
- fff-kit 1.8.1: brauzer saqlavnı bloklağanda yaki saqlav olmağanda (`localStorage`/`sessionStorage` hata ata yaki yoq), saife toqtamaq yerine muvaqqat yad içindeki saqlav ile başlana; saife qapatılğanından soñ malümat saqlanmay.
- fff-kit 1.8.1: kiçik kontrollerni 44 px'ke büyütken rehber endi saife gövdesiniñ ve ata ögeniñ enini de ölçe, bunıñ içün tüyme sırası ekrannıñ tışına çıqamaz (büyütüv toplamnı çoq keniş yapacaq olsa, toplam tuqunılmay qala).

## [0.2.0] - 2026-11-17

### Added
- On bir çalışqan tekşerüv: SHA-256 ile dosye yapısı, EXIF teftişi, ğayrı içine qoşulğan meta malümat (XMP, IPTC, PNG metni), Content Credentials (C2PA) oquyıcısı, JPEG içün hata-seviyesi tahlili, video meta malümatı, video anahtar kadrları, bağlantı anatomiyası, metin gigiyenası, DNS hulâsası ve Internet Archive soruvı (soñki ekisi yalıñız soralğanda, razılıqtan soñ).
- Ortaq tekşerüv API'si (`docs/check-api.md`): dört seviyeli kodlı bulğular, er tekşerüv içün bir tarifleyici ve bir plugin, ve sınavlar içün taqlit etilgen tarmaq ve canvas.
- Vaqıa körünişi: dosyelerni, bağlantılarnı, domenlerni ve metinni sürüp taşlav, dosye saylavı yaki yapıştırma ile qoş; tekşerüvlerni er ögeden-ögege yaki cümlesini bir yolda çalıştır; Markdown, JSON yaki basma/PDF raporı tarih, er SHA-256 ve çeklemeler ile; çeklemeler ve etika bölüği (`docs/ethics.md`).
- Sekiz tilde interfeys (er biri 291 metin, bir aynı anahtarlar ve yer tutqıçlar tekşerilgen), qara ve açıq temalar, klaviatura ve ekran oquyıcı desteği, mobil yerleşim.
- Content-Security-Policy tarmaq tekşerüvleri qullanğan üç hostnı tam olaraq sanalay (`src/app.json` içinde `connect`); tarmaq tekşerüvleri qullanıcı razılıq quticiğini işaretlegence qapalı qala.
- Sınavlar: parser'ler, plugin'ler, tercimeler ve tarifleyici/CSP şartı içün `node --test`; hub'da brauzer sınavları (cümle tiller, erişilebilirlik, zararlı dosyeler, taqlit etilgen tarmaq).
- `src/`, `checks/` ve `scripts/build.mjs`: bir `index.html` endi çeşmelerden yığıla, ve `--check` onı tekşere.
- ISSUES_GOOD_FIRST ve CODE_OF_CONDUCT sekiz tilniñ cümlesine tercime etildi.
- İngliz, Romen, Fransuz, İtalyan, İspan, Portugal, Alman ve Macar tillerindeki README: vaziyet ve planlanğan çerçeve bölükleri (`ISSUES_GOOD_FIRST.md` esasında).
- Qurulabilir (PWA): `manifest.webmanifest`, `sw.js` ve paylaşılğan kit (`fff-kit/pwa`) yarattığı ikonlar; saife HTTPS üzerinde ilk ziyaretten soñ oflayn çalışa.

### Changed
- `data/checks/example.json` endi şablon tarifleyicidir, ve `docs/examples/my-check.js` uyğun şablon plugin'dir.
- `schema.json`: `input` `file`, `image`, `video`, `url`, `domain` ve `text` qabul ete (yalıñız yaki cedvel olaraq), ve `network` oflayn olmağan tekşerüvniñ hostlarını sanalay.
- `scripts/validate.py` ayrıca er tarifleyicide plugin'niñ barlığını, `id`'niñ dosye adı ile tüşkenini ve er tarmaq hostunıñ `src/app.json` içinde bildirilgenini tekşere.
- İş aqımı Ubuntu 26.04 ve Node.js 26 üzerinde çalışa ve sınavlarnı ve yığım tekşerüvini de çalıştıra.

## [0.1.0] - 2026-11-13

### Added
- İptidaiy iskelet: yapı, malümat şeması yaki ilk nümuneler, sekiz tilde hisse rehberleri.
