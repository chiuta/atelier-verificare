# Ŝanĝoprotokolo

[English](CHANGELOG.md) · [Română](CHANGELOG.ro.md) · [Français](CHANGELOG.fr.md) · [Italiano](CHANGELOG.it.md) · [Español](CHANGELOG.es.md) · [Português](CHANGELOG.pt.md) · [Deutsch](CHANGELOG.de.md) · [Magyar](CHANGELOG.hu.md) · [Українська](CHANGELOG.uk.md) · [Romani čhib](CHANGELOG.rmy.md) · [Türkçe](CHANGELOG.tr.md) · [Qırımtatarca](CHANGELOG.crh.md) · [Русский](CHANGELOG.ru.md) · [Српски](CHANGELOG.sr.md) · [Slovenčina](CHANGELOG.sk.md) · [Български](CHANGELOG.bg.md) · [Hrvatski](CHANGELOG.hr.md) · [Ελληνικά](CHANGELOG.el.md) · [ייִדיש](CHANGELOG.yi.md) · [Čeština](CHANGELOG.cs.md) · [Polski](CHANGELOG.pl.md) · [Հայերեն](CHANGELOG.hy.md) · [Русиньскый язык](CHANGELOG.rue.md) · [Shqip](CHANGELOG.sq.md) · [Македонски](CHANGELOG.mk.md) · **Esperanto** · [Latina](CHANGELOG.la.md)

Formato: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) · [SemVer](https://semver.org/).

## [Unreleased]

## [0.2.1] - 2026-11-20

### Changed
- fff-kit 1.8.1: kiam la retumilo blokas aŭ mankas stokado (`localStorage`/`sessionStorage` ĵetas eraron aŭ mankas), la paĝo nun komencas kun portempa stokado en memoro anstataŭ halti; datumoj ne estas konservataj post la fermo de la paĝo.
- fff-kit 1.8.1: la gvidilo, kiu pligrandigas malgrandajn regilojn ĝis 44 px, nun mezuras ankaŭ la larĝon de la paĝa korpo kaj de la gepatro, por ke vico da butonoj ne plu elŝoviĝu el la ekrano (la grupo restas netuŝita, kiam pligrandigo igus ĝin tro larĝa).

## [0.2.0] - 2026-11-17

### Added
- Dek unu funkciantaj kontroloj: dosierstrukturo kun SHA-256, EXIF-inspektilo, aliaj enigitaj metadatumoj (XMP, IPTC, PNG-teksto), leganto de Content Credentials (C2PA), erarnivela analizo por JPEG, videaj metadatumoj, videaj ŝlosilkadroj, anatomio de ligiloj, tekstohigieno, DNS-resumo kaj serĉo en Internet Archive (la lastaj du nur laŭ peto, post konsento).
- Komuna API por kontroloj (`docs/check-api.md`): kodigitaj trovaĵoj kun kvar niveloj, unu priskribilo kaj unu kromprogramo por ĉiu kontrolo, kaj simulita reto kaj kanvaso por testoj.
- Kaza vido: aldonu dosierojn, ligilojn, domajnojn kaj tekston per treni-kaj-faligi, dosierelektilo aŭ algluo; rulu la kontrolojn po ero aŭ ĉiujn samtempe; raporto en Markdown, JSON aŭ presado/PDF kun la dato, ĉiu SHA-256 kaj la limoj; sekcio pri limoj kaj etiko (`docs/ethics.md`).
- Interfaco en ok lingvoj (291 tekstoj ĉiu, kontrolitaj por la samaj ŝlosiloj kaj lokokupiloj), malhela kaj hela etosoj, subteno de klavaro kaj ekranlegilo, poŝtelefona aranĝo.
- La Content-Security-Policy listigas precize la tri gastigantojn, kiujn uzas la retaj kontroloj (`connect` en `src/app.json`); la retaj kontroloj restas malŝaltitaj ĝis la uzanto markas konsentan skatolon.
- Testoj: `node --test` por analiziloj, kromprogramoj, tradukoj kaj la kontrakto priskribilo/CSP; retumilaj testoj en la nabo (ĉiuj lingvoj, alirebleco, malamikaj dosieroj, simulita reto).
- `src/`, `checks/` kaj `scripts/build.mjs`: la unusola `index.html` nun estas konstruata el fontoj, kaj `--check` kontrolas ĝin.
- ISSUES_GOOD_FIRST kaj CODE_OF_CONDUCT tradukitaj en ĉiujn ok lingvojn.
- README en la angla, rumana, franca, itala, hispana, portugala, germana kaj hungara: sekcioj pri stato kaj planita amplekso (derivitaj el `ISSUES_GOOD_FIRST.md`).
- Instalebla (PWA): `manifest.webmanifest`, `sw.js` kaj piktogramoj generitaj de la komuna ilaro (`fff-kit/pwa`); la paĝo funkcias senrete post la unua vizito per HTTPS.

### Changed
- `data/checks/example.json` nun estas la ŝablona priskribilo, kaj `docs/examples/my-check.js` estas la respondanta ŝablona kromprogramo.
- `schema.json`: `input` akceptas `file`, `image`, `video`, `url`, `domain` kaj `text` (solaj aŭ kiel listo), kaj `network` listigas la gastigantojn de kontrolo, kiu ne estas senreta.
- `scripts/validate.py` kontrolas ankaŭ, ke ĉiu priskribilo havas sian kromprogramon, ke la `id` kongruas kun la dosiernomo kaj ke ĉiu reta gastiganto estas deklarita en `src/app.json`.
- La laborfluo rulas sur Ubuntu 26.04 kun Node.js 26 kaj rulas ankaŭ la testojn kaj la konstrukontrolon.

## [0.1.0] - 2026-11-13

### Added
- Komenca skeleto: strukturo, datuma skemo aŭ unuaj ekzemploj, kontribuaj gvidiloj en ok lingvoj.
