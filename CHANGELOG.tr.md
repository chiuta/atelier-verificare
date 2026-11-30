# Changelog

[English](CHANGELOG.md) · [Română](CHANGELOG.ro.md) · [Français](CHANGELOG.fr.md) · [Italiano](CHANGELOG.it.md) · [Español](CHANGELOG.es.md) · [Português](CHANGELOG.pt.md) · [Deutsch](CHANGELOG.de.md) · [Magyar](CHANGELOG.hu.md) · [Українська](CHANGELOG.uk.md) · [Romani čhib](CHANGELOG.rmy.md) · **Türkçe** · [Qırımtatarca](CHANGELOG.crh.md) · [Русский](CHANGELOG.ru.md) · [Српски](CHANGELOG.sr.md) · [Slovenčina](CHANGELOG.sk.md) · [Български](CHANGELOG.bg.md) · [Hrvatski](CHANGELOG.hr.md) · [Ελληνικά](CHANGELOG.el.md) · [ייִדיש](CHANGELOG.yi.md) · [Čeština](CHANGELOG.cs.md) · [Polski](CHANGELOG.pl.md) · [Հայերեն](CHANGELOG.hy.md) · [Русиньскый язык](CHANGELOG.rue.md) · [Shqip](CHANGELOG.sq.md) · [Македонски](CHANGELOG.mk.md) · [Esperanto](CHANGELOG.eo.md) · [Latina](CHANGELOG.la.md)

Biçim: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) · [SemVer](https://semver.org/).

## [Unreleased]

## [0.2.1] - 2026-11-20

### Changed
- fff-kit 1.8.1: tarayıcı depolamayı engellediğinde veya depolama bulunmadığında (`localStorage`/`sessionStorage` hata verir veya yoktur), sayfa artık durmak yerine geçici bellek içi depolamayla başlar; sayfa kapatıldıktan sonra veriler korunmaz.
- fff-kit 1.8.1: küçük denetimleri 44 px'e büyüten kılavuz artık sayfa gövdesinin ve üst öğenin genişliğini de ölçer; böylece bir düğme sırası ekranın dışına taşamaz (büyütme grubu çok genişletecekse grup olduğu gibi bırakılır).

## [0.2.0] - 2026-11-17

### Added
- On bir çalışan denetim: SHA-256 ile dosya yapısı, EXIF denetçisi, diğer gömülü üst veriler (XMP, IPTC, PNG metni), Content Credentials (C2PA) okuyucusu, JPEG için hata düzeyi analizi, video üst verisi, video anahtar kareleri, bağlantı anatomisi, metin hijyeni, DNS özeti ve Internet Archive sorgusu (son ikisi yalnızca istek üzerine, onaydan sonra).
- Ortak bir denetim API'si (`docs/check-api.md`): dört düzeyli kodlu bulgular, denetim başına bir tanımlayıcı ve bir eklenti, testler için benzetimli ağ ve canvas.
- Vaka görünümü: dosyaları, bağlantıları, alan adlarını ve metni sürükle-bırak, dosya seçici veya yapıştırma ile ekleyin; denetimleri öğe başına veya hepsi birden çalıştırın; tarih, her SHA-256 ve sınırlarla birlikte Markdown, JSON veya yazdırma/PDF biçiminde rapor; sınırlar ve etik üzerine bir bölüm (`docs/ethics.md`).
- Sekiz dilde arayüz (her biri 291 metin, aynı anahtarlar ve yer tutucular için denetlendi), koyu ve açık temalar, klavye ve ekran okuyucu desteği, mobil yerleşim.
- Content-Security-Policy, ağ denetimlerinin kullandığı üç sunucuyu tam olarak listeler (`src/app.json` içindeki `connect`); ağ denetimleri kullanıcı bir onay kutusunu işaretleyene kadar kapalı kalır.
- Testler: ayrıştırıcılar, eklentiler, çeviriler ve tanımlayıcı/CSP sözleşmesi için `node --test`; hub'da tarayıcı testleri (tüm diller, erişilebilirlik, düşmanca dosyalar, benzetimli ağ).
- `src/`, `checks/` ve `scripts/build.mjs`: tek `index.html` artık kaynaklardan derleniyor ve `--check` bunu doğruluyor.
- ISSUES_GOOD_FIRST ve CODE_OF_CONDUCT sekiz dilin hepsine çevrildi.
- İngilizce, Rumence, Fransızca, İtalyanca, İspanyolca, Portekizce, Almanca ve Macarca README: durum ve planlanan kapsam bölümleri (`ISSUES_GOOD_FIRST.md` içinden türetilmiştir).
- Kurulabilir (PWA): `manifest.webmanifest`, `sw.js` ve paylaşılan kit (`fff-kit/pwa`) tarafından üretilen simgeler; sayfa, HTTPS üzerinden ilk ziyaretten sonra çevrimdışı çalışır.

### Changed
- `data/checks/example.json` artık şablon tanımlayıcıdır ve `docs/examples/my-check.js` eşleşen şablon eklentidir.
- `schema.json`: `input`, `file`, `image`, `video`, `url`, `domain` ve `text` değerlerini (tek başına veya liste olarak) kabul eder ve `network`, çevrimdışı olmayan bir denetimin sunucularını listeler.
- `scripts/validate.py` ayrıca her tanımlayıcının eklentisinin olduğunu, `id` değerinin dosya adıyla eşleştiğini ve her ağ sunucusunun `src/app.json` içinde bildirildiğini denetler.
- İş akışı Ubuntu 26.04 ve Node.js 26 üzerinde çalışır ve ayrıca testleri ile derleme denetimini çalıştırır.

## [0.1.0] - 2026-11-13

### Added
- İlk iskelet: yapı, veri şeması veya ilk örnekler, sekiz dilde katkı rehberleri.
