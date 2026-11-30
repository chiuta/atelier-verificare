# Kontribuado — Atelier de verificare

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · **Esperanto** · [Latina](CONTRIBUTING.la.md)

Versio: 0.2.1 · Lasta ĝisdatigo: 2026-11-20

1. Forku ĉi tiun deponejon.
2. Kopiu `data/checks/example.json` al `data/checks/<id>.json` kaj redaktu ĝin (skemo en `schema.json`), poste rulu `python scripts/validate.py`.
3. Skribu `checks/<id>.js` (vidu `docs/check-api.md`): ES-modulo, kiu eksportas `async function run(input, ctx)` kaj redonas kodigitajn trovaĵojn.
4. Aldonu la tekstojn por la kontrolo kaj por ĉiu trovaĵa kodo en ĉiuj ok lingvoj en `src/i18n.mjs`.
5. Skribu testojn en `test/`, rulu `npm test` kaj `node scripts/build.mjs`, kaj malfermu tirpeton (pull request).

## Reguloj

- Unu kontrolo = unu priskribilo (`data/checks/<id>.json`) + unu kromprogramo (`checks/<id>.js`) + testoj.
- Ĉiam citu fonton.
- Kontribuu nur materialon, kiun vi rajtas legale kunhavigi (neniu kopiita kopirajta teksto).
- Estu afabla: vidu la Kondutkodon.

## Aldoni kontrolon

1. Aldonu `data/checks/<id>.json` (komencu de `data/checks/example.json`; skemo en `schema.json`) kaj rulu `python scripts/validate.py`. La `id`, la dosiernomo kaj la nomo de la kromprogramo devas kongrui.
2. Skribu `checks/<id>.js` kiel ES-modulon (sintakso ES2017, neniuj importoj), kiu eksportas `async function run(input, ctx)` kaj redonas `ctx.lib.result(findings, data, artifacts)`. Ĉiu trovaĵo estas `ctx.lib.finding(code, level, args)` kun `level` unu el `ok`, `info`, `warn` aŭ `fail` kaj `args` tabelo de ĉenoj aŭ nombroj. Neniam metu frazojn en trovaĵon: la kodo estas la mesaĝo (vidu `docs/check-api.md`).
3. Aldonu la tekstojn al `src/i18n.mjs` en ĉiuj ok lingvoj: `c_<id>_name`, `c_<id>_desc` kaj `f_<code with dots as underscores>` por ĉiu kodo. `npm test` malsukcesas, kiam lingvo mankas ŝlosilon aŭ kodo ne havas tekston.
4. Kontrolo, kiu bezonas la reton, agordas `"offline": false` kaj listigas ĉiun gastiganton en `"network"`; aldonu la samajn originojn al `connect` en `src/app.json`, vokru nur `ctx.net.json(url)` kaj diru en la priskribo, kio estas sendata. Preferu kontrolon, kiu funkcias senrete: nova gastiganto bezonas kialon en la tirpeto.
5. Skribu testojn en `test/` kun generitaj aŭ publikdomenaj specimenoj (neniam fotoj de realaj homoj) kaj rulu `npm test`.
6. Rulu `node scripts/build.mjs` kaj enmetu la regeneritajn `index.html`, `sw.js` kaj `app.json` kune kun `src/`.
