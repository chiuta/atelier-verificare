# Współtworzenie — Atelier de verificare

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · **Polski** · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

Wersja: 0.2.1 · Ostatnia aktualizacja: 2026-11-20

1. Zrób fork tego repozytorium.
2. Skopiuj `data/checks/example.json` do `data/checks/<id>.json` i edytuj go (schemat w `schema.json`), a następnie uruchom `python scripts/validate.py`.
3. Napisz `checks/<id>.js` (zob. `docs/check-api.md`): moduł ES eksportujący `async function run(input, ctx)` i zwracający zakodowane ustalenia.
4. Dodaj teksty dla kontroli i dla każdego kodu ustalenia we wszystkich ośmiu językach w `src/i18n.mjs`.
5. Napisz testy w `test/`, uruchom `npm test` i `node scripts/build.mjs`, po czym otwórz pull request.

## Zasady

- Jedna kontrola = jeden deskryptor (`data/checks/<id>.json`) + jedna wtyczka (`checks/<id>.js`) + testy.
- Zawsze podawaj źródło.
- Wnoś tylko materiał, który możesz legalnie udostępniać (bez kopiowanych tekstów chronionych prawem autorskim).
- Bądź uprzejmy: zob. Kodeks postępowania.

## Dodawanie kontroli

1. Dodaj `data/checks/<id>.json` (zacznij od `data/checks/example.json`; schemat w `schema.json`) i uruchom `python scripts/validate.py`. `id`, nazwa pliku i nazwa wtyczki muszą się zgadzać.
2. Napisz `checks/<id>.js` jako moduł ES (składnia ES2017, bez importów) eksportujący `async function run(input, ctx)` i zwracający `ctx.lib.result(findings, data, artifacts)`. Każde ustalenie to `ctx.lib.finding(code, level, args)`, gdzie `level` to jedno z `ok`, `info`, `warn` lub `fail`, a `args` to tablica łańcuchów lub liczb. Nigdy nie umieszczaj zdań w ustaleniu: komunikatem jest kod (zob. `docs/check-api.md`).
3. Dodaj teksty do `src/i18n.mjs` we wszystkich ośmiu językach: `c_<id>_name`, `c_<id>_desc` oraz `f_<code with dots as underscores>` dla każdego kodu. `npm test` kończy się niepowodzeniem, gdy w którymś języku brakuje klucza lub kod nie ma tekstu.
4. Kontrola wymagająca sieci ustawia `"offline": false` i wymienia każdy host w `"network"`; dodaj te same źródła do `connect` w `src/app.json`, wywołuj tylko `ctx.net.json(url)` i napisz w opisie, co jest wysyłane. Preferuj kontrolę działającą offline: nowy host wymaga uzasadnienia w pull requeście.
5. Napisz testy w `test/` z wygenerowanymi próbkami lub próbkami z domeny publicznej (nigdy zdjęciami prawdziwych osób) i uruchom `npm test`.
6. Uruchom `node scripts/build.mjs` i zatwierdź ponownie wygenerowane `index.html`, `sw.js` i `app.json` razem z `src/`.
