# Prispievanie — Atelier de verificare

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · **Slovenčina** · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

Verzia: 0.2.1 · Posledná aktualizácia: 2026-11-20

1. Forknite tento repozitár.
2. Skopírujte `data/checks/example.json` do `data/checks/<id>.json` a upravte ho (schéma v `schema.json`), potom spustite `python scripts/validate.py`.
3. Napíšte `checks/<id>.js` (pozri `docs/check-api.md`): modul ES, ktorý exportuje `async function run(input, ctx)` a vracia kódované zistenia.
4. Pridajte texty pre kontrolu a pre každý kód zistenia vo všetkých ôsmich jazykoch do `src/i18n.mjs`.
5. Napíšte testy v `test/`, spustite `npm test` a `node scripts/build.mjs` a otvorte pull request.

## Pravidlá

- Jedna kontrola = jeden deskriptor (`data/checks/<id>.json`) + jeden plugin (`checks/<id>.js`) + testy.
- Vždy uveďte zdroj.
- Prispievajte iba materiálom, ktorý môžete legálne zdieľať (žiadny skopírovaný text chránený autorským právom).
- Buďte milí: pozri Kódex správania.

## Pridanie kontroly

1. Pridajte `data/checks/<id>.json` (začnite od `data/checks/example.json`; schéma v `schema.json`) a spustite `python scripts/validate.py`. `id`, názov súboru a názov pluginu sa musia zhodovať.
2. Napíšte `checks/<id>.js` ako modul ES (syntax ES2017, bez importov), ktorý exportuje `async function run(input, ctx)` a vracia `ctx.lib.result(findings, data, artifacts)`. Každé zistenie je `ctx.lib.finding(code, level, args)`, kde `level` je jedno z `ok`, `info`, `warn` alebo `fail` a `args` je pole reťazcov alebo čísel. Do zistenia nikdy nedávajte vety: kód je správa (pozri `docs/check-api.md`).
3. Pridajte texty do `src/i18n.mjs` vo všetkých ôsmich jazykoch: `c_<id>_name`, `c_<id>_desc` a `f_<code with dots as underscores>` pre každý kód. `npm test` zlyhá, keď jazyku chýba kľúč alebo kód nemá text.
4. Kontrola, ktorá potrebuje sieť, nastaví `"offline": false` a uvedie každého hostiteľa v `"network"`; pridajte rovnaké pôvody do `connect` v `src/app.json`, volajte iba `ctx.net.json(url)` a v popise uveďte, čo sa odosiela. Uprednostnite kontrolu, ktorá funguje offline: nový hostiteľ potrebuje v pull requeste zdôvodnenie.
5. Napíšte testy v `test/` s vygenerovanými vzorkami alebo vzorkami vo verejnej doméne (nikdy nie fotografie skutočných ľudí) a spustite `npm test`.
6. Spustite `node scripts/build.mjs` a commitnite znovu vygenerované `index.html`, `sw.js` a `app.json` spolu so `src/`.
