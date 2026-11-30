# Seznam změn

[English](CHANGELOG.md) · [Română](CHANGELOG.ro.md) · [Français](CHANGELOG.fr.md) · [Italiano](CHANGELOG.it.md) · [Español](CHANGELOG.es.md) · [Português](CHANGELOG.pt.md) · [Deutsch](CHANGELOG.de.md) · [Magyar](CHANGELOG.hu.md) · [Українська](CHANGELOG.uk.md) · [Romani čhib](CHANGELOG.rmy.md) · [Türkçe](CHANGELOG.tr.md) · [Qırımtatarca](CHANGELOG.crh.md) · [Русский](CHANGELOG.ru.md) · [Српски](CHANGELOG.sr.md) · [Slovenčina](CHANGELOG.sk.md) · [Български](CHANGELOG.bg.md) · [Hrvatski](CHANGELOG.hr.md) · [Ελληνικά](CHANGELOG.el.md) · [ייִדיש](CHANGELOG.yi.md) · **Čeština** · [Polski](CHANGELOG.pl.md) · [Հայերեն](CHANGELOG.hy.md) · [Русиньскый язык](CHANGELOG.rue.md) · [Shqip](CHANGELOG.sq.md) · [Македонски](CHANGELOG.mk.md) · [Esperanto](CHANGELOG.eo.md) · [Latina](CHANGELOG.la.md)

Formát: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) · [SemVer](https://semver.org/).

## [Unreleased]

## [0.2.1] - 2026-11-20

### Changed
- fff-kit 1.8.1: když prohlížeč úložiště blokuje nebo nemá (`localStorage`/`sessionStorage` vyhazují chybu nebo chybí), stránka se nyní spustí s dočasným úložištěm v paměti místo zastavení; data se po zavření stránky neuchovají.
- fff-kit 1.8.1: průvodce, který zvětšuje malé ovládací prvky na 44 px, nyní měří také šířku těla stránky a rodiče, takže řada tlačítek už nemůže přetéct z obrazovky (skupina se nechá beze změny, pokud by zvětšení způsobilo, že bude příliš široká).

## [0.2.0] - 2026-11-17

### Added
- Jedenáct funkčních kontrol: struktura souboru se SHA-256, inspektor EXIF, další vložená metadata (XMP, IPTC, text PNG), čtečka Content Credentials (C2PA), analýza úrovně chyb (error-level analysis) pro JPEG, metadata videa, klíčové snímky videa, anatomie odkazu, hygiena textu, shrnutí DNS a vyhledávání v Internet Archive (poslední dvě jen na požádání, po souhlasu).
- Společné API kontrol (`docs/check-api.md`): kódovaná zjištění se čtyřmi úrovněmi, jeden deskriptor a jeden plugin na kontrolu a simulovaná síť a plátno pro testy.
- Pohled na případ: přidávejte soubory, odkazy, domény a text přetažením, výběrem souboru nebo vložením; spouštějte kontroly po položkách nebo všechny najednou; zpráva ve formátu Markdown, JSON nebo tisk/PDF s datem, každým SHA-256 a limity; sekce o limitech a etice (`docs/ethics.md`).
- Rozhraní v osmi jazycích (291 textů v každém, zkontrolováno na stejné klíče a zástupné symboly), tmavý a světlý motiv, podpora klávesnice a čtečky obrazovky, rozvržení pro mobily.
- Content-Security-Policy uvádí přesně tři hostitele, které síťové kontroly používají (`connect` v `src/app.json`); síťové kontroly zůstávají vypnuté, dokud uživatel nezaškrtne políčko souhlasu.
- Testy: `node --test` pro parsery, pluginy, překlady a smlouvu deskriptor/CSP; testy v prohlížeči v hubu (všechny jazyky, přístupnost, nepřátelské soubory, simulovaná síť).
- `src/`, `checks/` a `scripts/build.mjs`: jediný `index.html` se nyní sestavuje ze zdrojů a `--check` jej ověřuje.
- ISSUES_GOOD_FIRST a CODE_OF_CONDUCT přeloženy do všech osmi jazyků.
- README v angličtině, rumunštině, francouzštině, italštině, španělštině, portugalštině, němčině a maďarštině: sekce o stavu a plánovaném rozsahu (odvozené z `ISSUES_GOOD_FIRST.md`).
- Instalovatelné (PWA): `manifest.webmanifest`, `sw.js` a ikony vygenerované sdíleným kitem (`fff-kit/pwa`); stránka po první návštěvě přes HTTPS funguje offline.

### Changed
- `data/checks/example.json` je nyní šablonový deskriptor a `docs/examples/my-check.js` je odpovídající šablonový plugin.
- `schema.json`: `input` přijímá `file`, `image`, `video`, `url`, `domain` a `text` (samostatně nebo jako seznam) a `network` uvádí hostitele kontroly, která není offline.
- `scripts/validate.py` také kontroluje, že každý deskriptor má svůj plugin, že `id` odpovídá názvu souboru a že každý síťový hostitel je deklarován v `src/app.json`.
- Workflow běží na Ubuntu 26.04 s Node.js 26 a také spouští testy a kontrolu sestavení.

## [0.1.0] - 2026-11-13

### Added
- Úvodní kostra: struktura, datové schéma nebo první příklady, příručky pro přispěvatele v osmi jazycích.
