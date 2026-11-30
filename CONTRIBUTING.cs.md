# Přispívání — Atelier de verificare

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · **Čeština** · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

Verze: 0.2.1 · Poslední aktualizace: 2026-11-20

1. Vytvořte fork tohoto repozitáře.
2. Zkopírujte `data/checks/example.json` do `data/checks/<id>.json` a upravte jej (schéma v `schema.json`), pak spusťte `python scripts/validate.py`.
3. Napište `checks/<id>.js` (viz `docs/check-api.md`): modul ES, který exportuje `async function run(input, ctx)` a vrací kódovaná zjištění.
4. Přidejte texty kontroly a každého kódu zjištění ve všech osmi jazycích do `src/i18n.mjs`.
5. Napište testy do `test/`, spusťte `npm test` a `node scripts/build.mjs` a otevřete pull request.

## Pravidla

- Jedna kontrola = jeden deskriptor (`data/checks/<id>.json`) + jeden plugin (`checks/<id>.js`) + testy.
- Vždy uveďte zdroj.
- Přispívejte jen materiálem, který smíte legálně sdílet (žádný zkopírovaný text chráněný autorským právem).
- Buďte laskaví: viz Kodex chování.

## Přidání kontroly

1. Přidejte `data/checks/<id>.json` (začněte od `data/checks/example.json`; schéma v `schema.json`) a spusťte `python scripts/validate.py`. `id`, název souboru a název pluginu musí odpovídat.
2. Napište `checks/<id>.js` jako modul ES (syntaxe ES2017, bez importů), který exportuje `async function run(input, ctx)` a vrací `ctx.lib.result(findings, data, artifacts)`. Každé zjištění je `ctx.lib.finding(code, level, args)`, kde `level` je jedno z `ok`, `info`, `warn` nebo `fail` a `args` je pole řetězců nebo čísel. Nikdy do zjištění nevkládejte věty: zpráva je kód (viz `docs/check-api.md`).
3. Přidejte texty do `src/i18n.mjs` ve všech osmi jazycích: `c_<id>_name`, `c_<id>_desc` a `f_<code with dots as underscores>` pro každý kód. `npm test` selže, pokud jazyku chybí klíč nebo kód nemá text.
4. Kontrola, která potřebuje síť, nastaví `"offline": false` a uvede každého hostitele v `"network"`; přidejte stejné originy do `connect` v `src/app.json`, volejte jen `ctx.net.json(url)` a v popisu uveďte, co se odesílá. Dávejte přednost kontrole, která funguje offline: nový hostitel potřebuje v pull requestu zdůvodnění.
5. Napište testy do `test/` s generovanými vzorky nebo vzorky z public domain (nikdy fotografie skutečných lidí) a spusťte `npm test`.
6. Spusťte `node scripts/build.mjs` a odevzdejte (commit) znovu vygenerované `index.html`, `sw.js` a `app.json` společně se `src/`.
