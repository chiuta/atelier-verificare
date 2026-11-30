# Zoznam zmien

[English](CHANGELOG.md) · [Română](CHANGELOG.ro.md) · [Français](CHANGELOG.fr.md) · [Italiano](CHANGELOG.it.md) · [Español](CHANGELOG.es.md) · [Português](CHANGELOG.pt.md) · [Deutsch](CHANGELOG.de.md) · [Magyar](CHANGELOG.hu.md) · [Українська](CHANGELOG.uk.md) · [Romani čhib](CHANGELOG.rmy.md) · [Türkçe](CHANGELOG.tr.md) · [Qırımtatarca](CHANGELOG.crh.md) · [Русский](CHANGELOG.ru.md) · [Српски](CHANGELOG.sr.md) · **Slovenčina** · [Български](CHANGELOG.bg.md) · [Hrvatski](CHANGELOG.hr.md) · [Ελληνικά](CHANGELOG.el.md) · [ייִדיש](CHANGELOG.yi.md) · [Čeština](CHANGELOG.cs.md) · [Polski](CHANGELOG.pl.md) · [Հայերեն](CHANGELOG.hy.md) · [Русиньскый язык](CHANGELOG.rue.md) · [Shqip](CHANGELOG.sq.md) · [Македонски](CHANGELOG.mk.md) · [Esperanto](CHANGELOG.eo.md) · [Latina](CHANGELOG.la.md)

Formát: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) · [SemVer](https://semver.org/).

## [Unreleased]

## [0.2.1] - 2026-11-20

### Changed
- fff-kit 1.8.1: keď prehliadač úložisko blokuje alebo ho nemá (`localStorage`/`sessionStorage` vyhodia výnimku alebo chýbajú), stránka sa teraz spustí s dočasným úložiskom v pamäti namiesto zastavenia; údaje sa po zatvorení stránky neuchovajú.
- fff-kit 1.8.1: sprievodca, ktorý zväčšuje malé ovládacie prvky na 44 px, teraz meria aj šírku tela stránky a rodiča, takže rad tlačidiel už nemôže vybehnúť z obrazovky (skupina sa nechá nedotknutá, ak by zväčšenie spravilo príliš širokou).

## [0.2.0] - 2026-11-17

### Added
- Jedenásť funkčných kontrol: štruktúra súboru so SHA-256, inšpektor EXIF, iné vložené metadáta (XMP, IPTC, text PNG), čítačka Content Credentials (C2PA), analýza úrovne chýb pre JPEG, metadáta videa, kľúčové snímky videa, anatómia odkazu, hygiena textu, súhrn DNS a vyhľadávanie v Internet Archive (posledné dve iba na požiadanie, po súhlase).
- Spoločné API kontrol (`docs/check-api.md`): kódované zistenia so štyrmi úrovňami, jeden deskriptor a jeden plugin na kontrolu a simulovaná sieť a canvas pre testy.
- Zobrazenie prípadu: pridávanie súborov, odkazov, domén a textu presunutím myšou, výberom súboru alebo vložením; spustenie kontrol po položkách alebo všetkých naraz; správa v Markdown, JSON alebo na tlač/PDF s dátumom, každým SHA-256 a obmedzeniami; sekcia o obmedzeniach a etike (`docs/ethics.md`).
- Rozhranie v ôsmich jazykoch (291 textov v každom, skontrolované na rovnaké kľúče a zástupné symboly), tmavá a svetlá téma, podpora klávesnice a čítačky obrazovky, rozloženie pre mobil.
- Content-Security-Policy uvádza presne tri hostiteľov, ktoré používajú sieťové kontroly (`connect` v `src/app.json`); sieťové kontroly zostávajú vypnuté, kým používateľ nezaškrtne políčko súhlasu.
- Testy: `node --test` pre parsery, pluginy, preklady a zmluvu deskriptor/CSP; testy v prehliadači v hube (všetky jazyky, prístupnosť, nepriateľské súbory, simulovaná sieť).
- `src/`, `checks/` a `scripts/build.mjs`: jediný `index.html` sa teraz zostavuje zo zdrojov a `--check` ho overuje.
- ISSUES_GOOD_FIRST a CODE_OF_CONDUCT preložené do všetkých ôsmich jazykov.
- README v angličtine, rumunčine, francúzštine, taliančine, španielčine, portugalčine, nemčine a maďarčine: sekcie o stave a plánovanom rozsahu (odvodené z `ISSUES_GOOD_FIRST.md`).
- Inštalovateľné (PWA): `manifest.webmanifest`, `sw.js` a ikony vygenerované spoločnou sadou (`fff-kit/pwa`); stránka funguje offline po prvej návšteve cez HTTPS.

### Changed
- `data/checks/example.json` je teraz šablónový deskriptor a `docs/examples/my-check.js` je zodpovedajúci šablónový plugin.
- `schema.json`: `input` akceptuje `file`, `image`, `video`, `url`, `domain` a `text` (samostatne alebo ako zoznam) a `network` uvádza hostiteľov kontroly, ktorá nie je offline.
- `scripts/validate.py` kontroluje aj to, že každý deskriptor má svoj plugin, že `id` zodpovedá názvu súboru a že každý sieťový hostiteľ je deklarovaný v `src/app.json`.
- Workflow beží na Ubuntu 26.04 s Node.js 26 a spúšťa aj testy a kontrolu zostavenia.

## [0.1.0] - 2026-11-13

### Added
- Úvodná kostra: štruktúra, dátová schéma alebo prvé príklady, príručky pre prispievateľov v ôsmich jazykoch.
