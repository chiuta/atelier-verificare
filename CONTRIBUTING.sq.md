# Kontribut — Atelier de verificare

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · **Shqip** · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

Versioni: 0.2.1 · Përditësuar së fundi: 2026-11-20

1. Bëni fork të këtij repozitori.
2. Kopjoni `data/checks/example.json` te `data/checks/<id>.json` dhe redaktojeni (skema te `schema.json`), pastaj ekzekutoni `python scripts/validate.py`.
3. Shkruani `checks/<id>.js` (shihni `docs/check-api.md`): një modul ES që eksporton `async function run(input, ctx)` dhe kthen gjetje të koduara.
4. Shtoni tekstet për kontrollin dhe për çdo kod gjetjeje në të tetë gjuhët te `src/i18n.mjs`.
5. Shkruani teste te `test/`, ekzekutoni `npm test` dhe `node scripts/build.mjs`, dhe hapni një pull request.

## Rregullat

- Një kontroll = një përshkrues (`data/checks/<id>.json`) + një shtojcë (`checks/<id>.js`) + teste.
- Citoni gjithmonë një burim.
- Kontribuoni vetëm material që mund ta ndani ligjërisht (pa tekst të kopjuar me të drejta autori).
- Jini të sjellshëm: shihni Kodin e Sjelljes.

## Shtimi i një kontrolli

1. Shtoni `data/checks/<id>.json` (filloni nga `data/checks/example.json`; skema te `schema.json`) dhe ekzekutoni `python scripts/validate.py`. `id`, emri i skedarit dhe emri i shtojcës duhet të përputhen.
2. Shkruani `checks/<id>.js` si modul ES (sintaksë ES2017, pa import) që eksporton `async function run(input, ctx)` dhe kthen `ctx.lib.result(findings, data, artifacts)`. Çdo gjetje është `ctx.lib.finding(code, level, args)` me `level` një nga `ok`, `info`, `warn` ose `fail` dhe `args` një varg me vargje ose numra. Mos vendosni kurrë fjali në një gjetje: kodi është mesazhi (shihni `docs/check-api.md`).
3. Shtoni tekstet te `src/i18n.mjs` në të tetë gjuhët: `c_<id>_name`, `c_<id>_desc` dhe `f_<code with dots as underscores>` për çdo kod. `npm test` dështon kur një gjuhë nuk ka një çelës ose një kod nuk ka tekst.
4. Një kontroll që ka nevojë për rrjetin vendos `"offline": false` dhe liston çdo host te `"network"`; shtoni të njëjtat origjina te `connect` në `src/app.json`, thërrisni vetëm `ctx.net.json(url)` dhe tregoni në përshkrim çfarë dërgohet. Preferoni një kontroll që funksionon offline: një host i ri kërkon një arsye në pull request.
5. Shkruani teste te `test/` me mostra të gjeneruara ose në domen publik (kurrë foto njerëzish realë) dhe ekzekutoni `npm test`.
6. Ekzekutoni `node scripts/build.mjs` dhe bëni commit `index.html`, `sw.js` dhe `app.json` të rigjeneruara bashkë me `src/`.
