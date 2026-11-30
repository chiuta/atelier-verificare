# Contributing — Atelier de verificare

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · **Romani čhib** · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

Version: 0.2.1 · Paluni aktualizacija: 2026-11-20

1. Kerel fork le kava repositoryosko.
2. Kopiin `data/checks/example.json` ko `data/checks/<id>.json` thaj paruv les (schema ando `schema.json`), pala kava starti `python scripts/validate.py`.
3. Pišin `checks/<id>.js` (dikh `docs/check-api.md`): jekh ES modulo so eksportil `async function run(input, ctx)` thaj irinel kodime arakhlipa.
4. Thov e textura vaś o check thaj vaś sako finding kod ando sa o oxto čhiba ando `src/i18n.mjs`.
5. Pišin testurja ando `test/`, startin `npm test` thaj `node scripts/build.mjs`, thaj ušťar jekh pull request.

## Pravilurja

- Jekh check = jekh descriptor (`data/checks/<id>.json`) + jekh plugin (`checks/<id>.js`) + testurja.
- Ni kana na bistrav jekh izvor.
- Kontribuin samo material so šaj te ažutines legalo (bi kopiime text le autorsko hakaja).
- Ker lačho: dikh o Code of Conduct.

## Sar te thos jekh check

1. Thov `data/checks/<id>.json` (starti katar `data/checks/example.json`; schema ando `schema.json`) thaj startin `python scripts/validate.py`. O `id`, o file nav thaj o plugin nav trebul te si jekh.
2. Pišin `checks/<id>.js` sar jekh ES modulo (ES2017 syntax, bi imports) so eksportil `async function run(input, ctx)` thaj irinel `ctx.lib.result(findings, data, artifacts)`. Sako finding si `ctx.lib.finding(code, level, args)` le `level` jekh katar `ok`, `info`, `warn` vaj `fail` thaj `args` jekh array katar string vaj numera. Ni kana na thov propozicije ande jekh finding: o kod si o mesaj (dikh `docs/check-api.md`).
3. Thov e textura ando `src/i18n.mjs` ando sa o oxto čhiba: `c_<id>_name`, `c_<id>_desc` thaj `f_<code with dots as underscores>` vaś sako kod. `npm test` na nakhel kana jekh čhib nane jekh key vaj jekh kod nane les text.
4. Jekh check so mangel rețea thol `"offline": false` thaj sikavel sako host ando `"network"`; thov e ista origins ando `connect` ando `src/app.json`, vičin samo `ctx.net.json(url)` thaj phen ando descripcija so bičhalel pes. Majlačho si jekh check so kerel buti offline: jekh nevo host mangel jekh motivo ando pull request.
5. Pišin testurja ando `test/` le kerde vaj public-domain samples (ni kana fotografije le čačipnaske manušenqe) thaj startin `npm test`.
6. Startin `node scripts/build.mjs` thaj kerel commit le regenerime `index.html`, `sw.js` thaj `app.json` jekhe le `src/`.
