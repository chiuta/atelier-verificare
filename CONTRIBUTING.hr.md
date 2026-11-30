# Doprinos — Atelier de verificare

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · **Hrvatski** · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

Version: 0.2.1 · Last updated: 2026-11-20

1. Forkajte ovaj repozitorij.
2. Kopirajte `data/checks/example.json` u `data/checks/<id>.json` i uredite ga (shema u `schema.json`), zatim pokrenite `python scripts/validate.py`.
3. Napišite `checks/<id>.js` (vidi `docs/check-api.md`): ES modul koji izvozi `async function run(input, ctx)` i vraća kodirane nalaze.
4. Dodajte tekstove za provjeru i za svaki kôd nalaza na svih osam jezika u `src/i18n.mjs`.
5. Napišite testove u `test/`, pokrenite `npm test` i `node scripts/build.mjs` te otvorite pull request.

## Pravila

- Jedna provjera = jedan deskriptor (`data/checks/<id>.json`) + jedan dodatak (`checks/<id>.js`) + testovi.
- Uvijek navedite izvor.
- Doprinosite samo materijal koji smijete zakonito dijeliti (bez kopiranog teksta zaštićenog autorskim pravom).
- Budite ljubazni: vidi Kodeks ponašanja.

## Dodavanje provjere

1. Dodajte `data/checks/<id>.json` (krenite od `data/checks/example.json`; shema u `schema.json`) i pokrenite `python scripts/validate.py`. `id`, ime datoteke i ime dodatka moraju se podudarati.
2. Napišite `checks/<id>.js` kao ES modul (sintaksa ES2017, bez importa) koji izvozi `async function run(input, ctx)` i vraća `ctx.lib.result(findings, data, artifacts)`. Svaki nalaz je `ctx.lib.finding(code, level, args)` s `level` jednim od `ok`, `info`, `warn` ili `fail` i `args` kao nizom stringova ili brojeva. Nikad ne stavljajte rečenice u nalaz: kôd je poruka (vidi `docs/check-api.md`).
3. Dodajte tekstove u `src/i18n.mjs` na svih osam jezika: `c_<id>_name`, `c_<id>_desc` i `f_<code with dots as underscores>` za svaki kôd. `npm test` pada kad jeziku nedostaje ključ ili kôd nema tekst.
4. Provjera kojoj treba mreža postavlja `"offline": false` i navodi svaki poslužitelj u `"network"`; dodajte iste origine u `connect` u `src/app.json`, pozivajte samo `ctx.net.json(url)` i u opisu navedite što se šalje. Radije birajte provjeru koja radi izvanmrežno: novi poslužitelj treba obrazloženje u pull requestu.
5. Napišite testove u `test/` s generiranim uzorcima ili uzorcima u javnoj domeni (nikad fotografije stvarnih ljudi) i pokrenite `npm test`.
6. Pokrenite `node scripts/build.mjs` i commitajte regenerirane `index.html`, `sw.js` i `app.json` zajedno s `src/`.
