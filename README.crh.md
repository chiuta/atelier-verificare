# Atelier de verificare

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

Versiya: 0.2.1 · Soñki yañalama: 2026 senesi noyabr 22

🌐 https://atelier-verificare.chiuta.ro

> Gazetacılar içün yerli-ewel tekşerüv aletleri toplamı: körünişniñ menşesi, metaveri, bağlantılar ve domen adları.

Trade-free (ticaretsiz): közetüv yoq, reklama yoq, hesap yoq, oflayn çalışa.

## Hal

Alfa, qullanıla: on bir tekşerüv (doqquzı oflayn, ekisi talap üzerine tor vasıtasınen) bir `index.html` içinde çalışa (oflayn açıñız, server kerek degil). Tekşerüv — `data/checks/` içindeki bir tasvirleyici ve `checks/` içindeki bir eklenti; bu tekşerüvler neni isbat ete bilmegeni aşağıda keltirilgen.

## Ne yapa

- Körünişler, videolar, bağlantılar, domen adları yaki yapıştırılğan metin ekleñiz (sürükle-bırak, dosya saylayıcısı, yapıştırıv) ve tekşerüvlerni er bir unsur üzerinde çalıştırıñız; hiç bir şey yüklenmey.
- Dosya yapısı: mazmundan kelgen aqiqiy tür, kenişlemege uymamazlıq, ölçüler, dosya soñundan soñ qoşulğan veriler, JPEG sıfat tahmini, kesilüv ve soñra tahlil etken nusxañıznıñ alğan nusxañız olğanını köstere bilmek içün bir SHA-256.
- EXIF tekşerüvçisi: kamera, linza, yazılım (ve bir körünüş redaktorınıñ adını kösterip köstermegeni), tarihler ve saat quşağı, çekimden soñraki deñişiklik, GPS yeri, ornatılğan kiçik resim ve ölçü uyğunsızlıqları, seriya nomerleri.
- Diger ornatılğan metaveri: XMP (alet, redaktelev tarihı, bildirilgen yapay zeka menşesi), IPTC matbuat saalar, JPEG añlatmaları ve yapay zeka körünüş yaratıcılarınıñ çıqışına uyğun kelgen PNG metin saaları.
- Mazmun Şahadetnameleri (C2PA): JPEG, PNG, WebP, MP4, MOV, HEIC ve AVIF içindeki manifestlerni (kim imzalağan, neynen, qaysı areketler, yapay zeka beyanatları) oqula; oqula, amma imzalarnı tasdiqlamay.
- JPEG içün hata-seviye tahlili (error-level analysis), PNG olaraq saqlap olğan haritanen; video metaverisi (qap, tarihler, saqlanğan yer, qayta kodlav imzaları); ters körünüş qıdırıvı içün yerli çıqarılğan açar kadrlar.
- Bağlantı anatomiyası (`@` hilesi, oşağan körünüşli arifler, IP adresleri, qısqartqıçlar, közetüv parametrleri) ve metin gigiyenası (körünmegen işaretler, metin istikameti idare işaretleri, oşağan körünüşli arifler), hiç bir şey açmadan.
- Ekisi ihtiyariy tor tekşerüvi, yalnız razılıq qutusını işaretlep, olarnıñ tuğmesine basqanıñızdan soñ: ekisi umumiy çözümleyiciden DNS hulâsası (domen adını `cloudflare-dns.com` ve `dns.google` adreslerine yollay) ve Internet Archive sorğusı (adresni `archive.org` adresine yollay). Arhivlengen nusxalarnı saqlamaq yaki körmek içün bağlantılar — özüñiz açqan adiy bağlantılar.
- Bütün iş içün Markdown, JSON yaki basma/PDF olaraq, interfeys tilinde, tarihnen, er dosyanıñ SHA-256 degerinen, er bir bulğunen ve usulnıñ çegaralarınen bir rapor.
- Sekiz tilde interfeys, qaranğı ve açıq temalar, klaviatura ve ekran oquvcı desteği, mobil tertip; közetüv yoq, hesap yoq.
- HTTPS vasıtasınen berilgende, ilâve olaraq ornatıla bile ve ilk ziyaretten soñ oflayn mevcut (service worker saifeniñ özünü saqlay; yuqarıda tasvirlengen ihtiyariy tor tekşerüvleri saife yapqan yalğız talaplardır ve service worker olarğa asla toqunmay). Yüklengen dosyadan açılğanda ornatuvsız, aynı şekilde çalışa.

## Nasıl çalışa

- `node scripts/build.mjs` bir `index.html` dosyasını `src/` ğa köre cıyışdıra: `src/engine.mjs` (ayrıştırıcılar ve sade funksiyalar), `checks/*.js` (er tekşerüv içün bir eklenti; API `docs/check-api.md` içinde), `data/checks/*.json` (`schema.json` tarafından tasdiqlanğan tasvirleyiciler), `src/ui.js`, `src/app.css` ve `src/i18n.mjs`; `--check` saifeniñ menbalarğa uyğunlığını tekşere.
- Tekşerüv cümleler degil, kodlanğan bulğular (`{code, level, args}`) qaytara: interfeys olarnı oquvcınıñ tiline çevire; bunıñ içün til qoşmaq yaki bir cümleni tüzetmek ayrıştırıcılarğa asla toqunmay.
- Dosyalar brauzerde oqulalar (File API) ve aygıttan asla çıqmaylar. Yalnız iş başlığı ve notlar brauzerniñ yerli saqlavında saqlanalar; unsurlar ve netijeler saifeni yañılağanıñızda yoq ola.
- Content-Security-Policy tor talaplarına yalnız tasvirleyiciler bildirgen hostlarğa (`archive.org`, `cloudflare-dns.com`, `dns.google`) izin bere. Interfeys razılıq qapusını, kimlik malümatı yollamamaqnı, referrer yollamamaqnı ve 10 san. vaqıt çegarasını qoşa; eklenti `fetch` funksiyasını özü çağıra bilmey.
- `npm test` ayrıştırıcılarnı yaratılğan test verileri (JPEG, PNG, WebP, MP4, WebM, C2PA saqlavları) üzerinde, eklentilerni taqlit tor ve canvas menen, sekiz tildeki tercimelerni ve tasvirleyici/CSP şartnamesini çalıştıra; merkezniñ (hub) brauzer testleri bütün saifeni sınay. Ösüv içün Node.js 24 yaki yañısı kerek; saifeniñ özü yalnız ES2017 destekleygen brauzerni talap ete.
- `manifest.webmanifest`, `sw.js` ve işaretler `node scripts/build.mjs` tarafından ümumiy küt (`src/app.json` içindeki `pwa`) vasıtasınen yaratıla; `--check` olarnı da tekşere ve `npm test` manifestniñ, service worker versiyasınıñ ve CSP niñ saifege uyğunlığını tekşere.

## Bu alet saña ne ayta bilmey

- Körünişniñ yaki videonıñ aqiqiy olğanını isbat ete bilmey. Yalnız bir iddianı destekleygen yaki red etken alametlerni köstere bile.
- Metaveri (EXIF, XMP, IPTC) kolay silinä, kopiyalana yaki sahtelene. Onıñ yoqluğı az şey ayta; barlığı — ipucı, isbat degil. Sosyal tarmaqlar ve mesaj uyğulamaları onıñ çoqusını sile.
- Mazmun Şahadetnameleri (C2PA) oqulalar, tasdiqlanmaylar: imza, şahadetname zincirı ve mazmun hashı bu yerde tekşerilmey. Bunıñ içün resmiy tasdiqlayıcını qullanıñız.
- Hata-seviye tahlili — bir ipucı: keskin qıyılarnı, doygun yerlerni ve bir neçe kere saqlanğan körünişlerni de yaqtıta. Mutahassıslar onı diger delillernen bir arada oqurlar.
- Bağlantı tekşerüvi yalnız adresniñ metini üzerinde çalışa. Veb saife yönlendirmelerni ardından barıp bilmey, TLS şahadetnamelerini oqup bilmey yaki maqsat saifeni sizin içün açıp bilmey; şunıñ içün saytnıñ ışanıçlı olğanını ayta bilmey.
- DNS sorğuları eki umumiy çözümleyicinin şimdi ne cevap berğenini köstere. Domenniñ yazılma tarihını yaki saibini bermeyler.
- Internet Archive sorğusı yalnız nusxanıñ bar olğanını ve qaysı alda olğanını ayta; nusxanıñ yoqluğı hiç bir şeyni isbat etmey.
- Yapay zeka ile yaratılğan körünişlerni metaverige köre añlamaq yalnız bildirilgen yaki qalğan izlerni tapa. Temiz dosya yine de sintetik ola bile, işaretlengen dosya ise yapay zeka aleti ile redakte etilgen aqiqiy fotoğraf ola bile.
- Interfeys sekiz tilde bar; tercimeler maşina yardımınen yazılğan ve ana tilinde laf etkenler tarafından közden keçirilmegen. Romen ve ingliz metinleri esas metinlerdir.

## 5 daqiqada ağız qoşuñız

1. Bu saqlavnı çatallañız (fork).
2. `data/checks/example.json` dosyasını `data/checks/<id>.json` olaraq kopiyalañız ve tüzetiñiz (şema `schema.json` içinde), soñra `python scripts/validate.py` çalıştırıñız.
3. `checks/<id>.js` yazıñız (bax: `docs/check-api.md`): `async function run(input, ctx)` ihraç etken ve kodlanğan bulğular qaytarğan bir ES modülü.
4. Tekşerüvniñ ve er bulğu kodunıñ metinlerini `src/i18n.mjs` içinde sekiz tilniñ episine qoşuñız.
5. `test/` içinde testler yazıñız, `npm test` ve `node scripts/build.mjs` çalıştırıñız ve pull request açıñız.

## İlk iş içün yaraşqan meseleler

Azır vazifeler içün `ISSUES_GOOD_FIRST.md` dosyasına bakıñız.

## Lisenziya

Kod: MIT. Ağız qoşulğan veriler: menbasını kösteriñiz; dosya başqasını aytmasa, o da aynı lisenziya altında yayımlana.

## Destek

Bu proyekt faydalı olsa, [maña bir fincan qave alıp bere bilesiñiz](https://buymeacoffee.com/echo.of.the.strings).

## Ağız qoşqanlar

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

Pull request-ıñızda `@all-contributors please add @you for data` yazıp, özüñizni qoşuñız.
