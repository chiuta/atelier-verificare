# Dziennik zmian

[English](CHANGELOG.md) · [Română](CHANGELOG.ro.md) · [Français](CHANGELOG.fr.md) · [Italiano](CHANGELOG.it.md) · [Español](CHANGELOG.es.md) · [Português](CHANGELOG.pt.md) · [Deutsch](CHANGELOG.de.md) · [Magyar](CHANGELOG.hu.md) · [Українська](CHANGELOG.uk.md) · [Romani čhib](CHANGELOG.rmy.md) · [Türkçe](CHANGELOG.tr.md) · [Qırımtatarca](CHANGELOG.crh.md) · [Русский](CHANGELOG.ru.md) · [Српски](CHANGELOG.sr.md) · [Slovenčina](CHANGELOG.sk.md) · [Български](CHANGELOG.bg.md) · [Hrvatski](CHANGELOG.hr.md) · [Ελληνικά](CHANGELOG.el.md) · [ייִדיש](CHANGELOG.yi.md) · [Čeština](CHANGELOG.cs.md) · **Polski** · [Հայերեն](CHANGELOG.hy.md) · [Русиньскый язык](CHANGELOG.rue.md) · [Shqip](CHANGELOG.sq.md) · [Македонски](CHANGELOG.mk.md) · [Esperanto](CHANGELOG.eo.md) · [Latina](CHANGELOG.la.md)

Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) · [SemVer](https://semver.org/).

## [Unreleased]

## [0.2.1] - 2026-11-20

### Changed
- fff-kit 1.8.1: gdy przeglądarka blokuje pamięć trwałą lub jej nie ma (`localStorage`/`sessionStorage` zgłaszają wyjątek lub nie istnieją), strona uruchamia się teraz z tymczasową pamięcią w RAM zamiast się zatrzymać; dane nie są zachowywane po zamknięciu strony.
- fff-kit 1.8.1: przewodnik powiększający małe kontrolki do 44 px mierzy teraz także szerokość treści strony i elementu nadrzędnego, więc rząd przycisków nie może już wyjść poza ekran (grupa pozostaje nietknięta, gdy powiększenie uczyniłoby ją zbyt szeroką).

## [0.2.0] - 2026-11-17

### Added
- Jedenaście działających kontroli: struktura pliku z SHA-256, inspektor EXIF, inne osadzone metadane (XMP, IPTC, tekst PNG), czytnik Content Credentials (C2PA), analiza poziomu błędu dla JPEG, metadane wideo, klatki kluczowe wideo, anatomia linku, higiena tekstu, podsumowanie DNS i wyszukiwanie w Internet Archive (dwie ostatnie tylko na żądanie, po wyrażeniu zgody).
- Wspólne API kontroli (`docs/check-api.md`): zakodowane ustalenia o czterech poziomach, jeden deskryptor i jedna wtyczka na kontrolę oraz symulowana sieć i canvas dla testów.
- Widok sprawy: dodawaj pliki, linki, domeny i tekst przez przeciągnięcie, wybór pliku lub wklejenie; uruchamiaj kontrole dla pojedynczego elementu lub wszystkich naraz; raport w Markdown, JSON lub do druku/PDF z datą, każdym SHA-256 i ograniczeniami; sekcja o ograniczeniach i etyce (`docs/ethics.md`).
- Interfejs w ośmiu językach (po 291 tekstów, sprawdzonych pod kątem tych samych kluczy i symboli zastępczych), motywy ciemny i jasny, obsługa klawiatury i czytników ekranu, układ mobilny.
- Content-Security-Policy wymienia dokładnie trzy hosty używane przez kontrole sieciowe (`connect` w `src/app.json`); kontrole sieciowe pozostają wyłączone, dopóki użytkownik nie zaznaczy pola zgody.
- Testy: `node --test` dla parserów, wtyczek, tłumaczeń i kontraktu deskryptor/CSP; testy przeglądarkowe w hubie (wszystkie języki, dostępność, wrogie pliki, symulowana sieć).
- `src/`, `checks/` i `scripts/build.mjs`: pojedynczy `index.html` jest teraz budowany ze źródeł, a `--check` go weryfikuje.
- ISSUES_GOOD_FIRST i CODE_OF_CONDUCT przetłumaczone na wszystkie osiem języków.
- README po angielsku, rumuńsku, francusku, włosku, hiszpańsku, portugalsku, niemiecku i węgiersku: sekcje statusu i planowanego zakresu (wyprowadzone z `ISSUES_GOOD_FIRST.md`).
- Instalowalne (PWA): `manifest.webmanifest`, `sw.js` i ikony generowane przez wspólny zestaw (`fff-kit/pwa`); strona działa offline po pierwszej wizycie przez HTTPS.

### Changed
- `data/checks/example.json` jest teraz deskryptorem-szablonem, a `docs/examples/my-check.js` odpowiadającą mu wtyczką-szablonem.
- `schema.json`: `input` akceptuje `file`, `image`, `video`, `url`, `domain` i `text` (pojedynczo lub jako listę), a `network` wymienia hosty kontroli, która nie działa offline.
- `scripts/validate.py` sprawdza także, czy każdy deskryptor ma swoją wtyczkę, czy `id` zgadza się z nazwą pliku i czy każdy host sieciowy jest zadeklarowany w `src/app.json`.
- Workflow działa na Ubuntu 26.04 z Node.js 26 i uruchamia także testy oraz kontrolę budowania.

## [0.1.0] - 2026-11-13

### Added
- Szkielet początkowy: struktura, schemat danych lub pierwsze przykłady, przewodniki dla współtwórców w ośmiu językach.
