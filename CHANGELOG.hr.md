# Dnevnik promjena

[English](CHANGELOG.md) · [Română](CHANGELOG.ro.md) · [Français](CHANGELOG.fr.md) · [Italiano](CHANGELOG.it.md) · [Español](CHANGELOG.es.md) · [Português](CHANGELOG.pt.md) · [Deutsch](CHANGELOG.de.md) · [Magyar](CHANGELOG.hu.md) · [Українська](CHANGELOG.uk.md) · [Romani čhib](CHANGELOG.rmy.md) · [Türkçe](CHANGELOG.tr.md) · [Qırımtatarca](CHANGELOG.crh.md) · [Русский](CHANGELOG.ru.md) · [Српски](CHANGELOG.sr.md) · [Slovenčina](CHANGELOG.sk.md) · [Български](CHANGELOG.bg.md) · **Hrvatski** · [Ελληνικά](CHANGELOG.el.md) · [ייִדיש](CHANGELOG.yi.md) · [Čeština](CHANGELOG.cs.md) · [Polski](CHANGELOG.pl.md) · [Հայերեն](CHANGELOG.hy.md) · [Русиньскый язык](CHANGELOG.rue.md) · [Shqip](CHANGELOG.sq.md) · [Македонски](CHANGELOG.mk.md) · [Esperanto](CHANGELOG.eo.md) · [Latina](CHANGELOG.la.md)

Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) · [SemVer](https://semver.org/).

## [Unreleased]

## [0.2.1] - 2026-11-20

### Changed
- fff-kit 1.8.1: kad preglednik blokira pohranu ili je nema (`localStorage`/`sessionStorage` bacaju iznimku ili nedostaju), stranica se sada pokreće s privremenom pohranom u memoriji umjesto da stane; podaci se ne zadržavaju nakon zatvaranja stranice.
- fff-kit 1.8.1: vodič koji povećava male kontrole na 44 px sada mjeri i širinu tijela stranice i roditelja, pa red tipki više ne može izaći izvan zaslona (skupina se ne dira kad bi povećanje bilo preširoko).

## [0.2.0] - 2026-11-17

### Added
- Jedanaest radnih provjera: struktura datoteke sa SHA-256, EXIF inspektor, ostali ugrađeni metapodaci (XMP, IPTC, PNG tekst), čitač Content Credentials (C2PA), analiza razine pogreške za JPEG, metapodaci videa, ključni okviri videa, anatomija poveznice, higijena teksta, DNS sažetak i pretraga Internet Archivea (posljednja dva samo na zahtjev, nakon pristanka).
- Zajednički API provjera (`docs/check-api.md`): kodirani nalazi s četiri razine, jedan deskriptor i jedan dodatak po provjeri te simulirana mreža i canvas za testove.
- Prikaz slučaja: dodajte datoteke, poveznice, domene i tekst povlačenjem i ispuštanjem, odabirom datoteke ili lijepljenjem; pokrenite provjere po stavci ili sve odjednom; izvješće u Markdownu, JSON‑u ili za ispis/PDF s datumom, svakim SHA-256 i ograničenjima; odjeljak o ograničenjima i etici (`docs/ethics.md`).
- Sučelje na osam jezika (po 291 tekst, provjereno na iste ključeve i rezervirana mjesta), tamna i svijetla tema, podrška za tipkovnicu i čitače zaslona, mobilni raspored.
- Content-Security-Policy navodi točno tri poslužitelja koje koriste mrežne provjere (`connect` u `src/app.json`); mrežne provjere ostaju isključene dok korisnik ne označi okvir za pristanak.
- Testovi: `node --test` za parsere, dodatke, prijevode i ugovor deskriptor/CSP; testovi preglednika u hubu (svi jezici, pristupačnost, neprijateljske datoteke, simulirana mreža).
- `src/`, `checks/` i `scripts/build.mjs`: jedinstveni `index.html` sada se gradi iz izvora, a `--check` ga provjerava.
- ISSUES_GOOD_FIRST i CODE_OF_CONDUCT prevedeni na svih osam jezika.
- README na engleskom, rumunjskom, francuskom, talijanskom, španjolskom, portugalskom, njemačkom i mađarskom: odjeljci o statusu i planiranom opsegu (izvedeni iz `ISSUES_GOOD_FIRST.md`).
- Instalabilno (PWA): `manifest.webmanifest`, `sw.js` i ikone generirane zajedničkim kitom (`fff-kit/pwa`); stranica radi izvanmrežno nakon prvog posjeta preko HTTPS‑a.

### Changed
- `data/checks/example.json` sada je predložak deskriptora, a `docs/examples/my-check.js` je odgovarajući predložak dodatka.
- `schema.json`: `input` prihvaća `file`, `image`, `video`, `url`, `domain` i `text` (samostalno ili kao popis), a `network` navodi poslužitelje provjere koja nije izvanmrežna.
- `scripts/validate.py` također provjerava da svaki deskriptor ima svoj dodatak, da se `id` podudara s imenom datoteke i da je svaki mrežni poslužitelj deklariran u `src/app.json`.
- Tijek rada izvodi se na Ubuntu 26.04 s Node.js 26 te također izvodi testove i provjeru izgradnje.

## [0.1.0] - 2026-11-13

### Added
- Početni kostur: struktura, shema podataka ili prvi primjeri, vodiči za doprinos na osam jezika.
