# Regjistri i ndryshimeve

[English](CHANGELOG.md) · [Română](CHANGELOG.ro.md) · [Français](CHANGELOG.fr.md) · [Italiano](CHANGELOG.it.md) · [Español](CHANGELOG.es.md) · [Português](CHANGELOG.pt.md) · [Deutsch](CHANGELOG.de.md) · [Magyar](CHANGELOG.hu.md) · [Українська](CHANGELOG.uk.md) · [Romani čhib](CHANGELOG.rmy.md) · [Türkçe](CHANGELOG.tr.md) · [Qırımtatarca](CHANGELOG.crh.md) · [Русский](CHANGELOG.ru.md) · [Српски](CHANGELOG.sr.md) · [Slovenčina](CHANGELOG.sk.md) · [Български](CHANGELOG.bg.md) · [Hrvatski](CHANGELOG.hr.md) · [Ελληνικά](CHANGELOG.el.md) · [ייִדיש](CHANGELOG.yi.md) · [Čeština](CHANGELOG.cs.md) · [Polski](CHANGELOG.pl.md) · [Հայերեն](CHANGELOG.hy.md) · [Русиньскый язык](CHANGELOG.rue.md) · **Shqip** · [Македонски](CHANGELOG.mk.md) · [Esperanto](CHANGELOG.eo.md) · [Latina](CHANGELOG.la.md)

Formati: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) · [SemVer](https://semver.org/).

## [Unreleased]

## [0.2.1] - 2026-11-20

### Changed
- fff-kit 1.8.1: kur shfletuesi e bllokon ose i mungon ruajtja (`localStorage`/`sessionStorage` hedhin gabim ose mungojnë), faqja tani niset me ruajtje të përkohshme në memorie në vend që të ndalojë; të dhënat nuk ruhen pas mbylljes së faqes.
- fff-kit 1.8.1: udhëzuesi që zmadhon kontrollet e vogla në 44 px tani mat edhe gjerësinë e trupit të faqes dhe të prindit, kështu që një rresht butonash nuk mund të dalë më jashtë ekranit (grupi lihet i paprekur kur zmadhimi do ta bënte shumë të gjerë).

## [0.2.0] - 2026-11-17

### Added
- Njëmbëdhjetë kontrolle funksionale: struktura e skedarit me SHA-256, inspektori EXIF, metadata të tjera të ngulitura (XMP, IPTC, tekst PNG), lexuesi i Content Credentials (C2PA), analiza e nivelit të gabimit për JPEG, metadata e videos, kornizat kyç të videos, anatomia e lidhjes, higjiena e tekstit, përmbledhja DNS dhe kërkimi në Internet Archive (dy të fundit vetëm me kërkesë, pas pëlqimit).
- Një API e përbashkët kontrollesh (`docs/check-api.md`): gjetje të koduara me katër nivele, një përshkrues dhe një shtojcë për çdo kontroll, si dhe një rrjet dhe canvas i simuluar për teste.
- Pamja e rastit: shtoni skedarë, lidhje, domene dhe tekst me zvarritje, zgjedhës skedarësh ose ngjitje; ekzekutoni kontrollet për çdo send ose të gjitha njëherësh; një raport në Markdown, JSON ose print/PDF me datën, çdo SHA-256 dhe kufijtë; një seksion mbi kufijtë dhe etikën (`docs/ethics.md`).
- Ndërfaqe në tetë gjuhë (291 tekste secila, të kontrolluara për të njëjtat çelësa dhe vendmbajtës), tema e errët dhe e çelët, mbështetje për tastierë dhe lexues ekrani, faqosje për celular.
- Content-Security-Policy liston saktësisht tre hostet që përdorin kontrollet e rrjetit (`connect` te `src/app.json`); kontrollet e rrjetit mbeten joaktive derisa përdoruesi shënon një kuti pëlqimi.
- Teste: `node --test` për parserët, shtojcat, përkthimet dhe kontratën përshkrues/CSP; teste shfletuesi në hub (të gjitha gjuhët, aksesueshmëria, skedarë armiqësorë, rrjet i simuluar).
- `src/`, `checks/` dhe `scripts/build.mjs`: `index.html` i vetëm tani ndërtohet nga burimet, dhe `--check` e verifikon.
- ISSUES_GOOD_FIRST dhe CODE_OF_CONDUCT të përkthyera në të tetë gjuhët.
- README në anglisht, rumanisht, frëngjisht, italisht, spanjisht, portugalisht, gjermanisht dhe hungarisht: seksione statusi dhe fushëveprimi të planifikuar (nxjerrë nga `ISSUES_GOOD_FIRST.md`).
- I instalueshëm (PWA): `manifest.webmanifest`, `sw.js` dhe ikonat e gjeneruara nga kit-i i përbashkët (`fff-kit/pwa`); faqja funksionon offline pas vizitës së parë mbi HTTPS.

### Changed
- `data/checks/example.json` tani është përshkruesi shabllon, dhe `docs/examples/my-check.js` është shtojca shabllon përkatëse.
- `schema.json`: `input` pranon `file`, `image`, `video`, `url`, `domain` dhe `text` (veç e veç ose si listë), dhe `network` liston hostet e një kontrolli që nuk është offline.
- `scripts/validate.py` kontrollon gjithashtu që çdo përshkrues ka shtojcën e vet, që `id` përputhet me emrin e skedarit dhe që çdo host rrjeti është deklaruar te `src/app.json`.
- Workflow ekzekutohet në Ubuntu 26.04 me Node.js 26 dhe ekzekuton gjithashtu testet dhe kontrollin e ndërtimit.

## [0.1.0] - 2026-11-13

### Added
- Skeleti fillestar: struktura, skema e të dhënave ose shembujt e parë, udhëzues kontributi në tetë gjuhë.
