# Conferre — Atelier de verificare

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · **Latina**

Version: 0.2.1 · Last updated: 2026-11-20

1. Hoc repositorium furca (fork).
2. `data/checks/example.json` in `data/checks/<id>.json` copia et eum ede (schema in `schema.json`), deinde `python scripts/validate.py` curre.
3. `checks/<id>.js` scribe (vide `docs/check-api.md`): modulus ES qui `async function run(input, ctx)` exportat et inventa codificata reddit.
4. Textus pro probatione et pro quoque codice inventi in omnibus octo linguis in `src/i18n.mjs` adde.
5. Probationes in `test/` scribe, `npm test` et `node scripts/build.mjs` curre, et pull request aperi.

## Regulae

- Una probatio = unus descriptor (`data/checks/<id>.json`) + unum plugin (`checks/<id>.js`) + probationes.
- Semper fontem cita.
- Solum materiam confer quam legitime communicare licet (nullus textus iure auctoris protectus exscriptus).
- Benignus esto: vide Codicem morum.

## Probationem addere

1. `data/checks/<id>.json` adde (a `data/checks/example.json` incipe; schema in `schema.json`) et `python scripts/validate.py` curre. `id`, nomen fasciculi et nomen plugini congruere debent.
2. `checks/<id>.js` ut modulum ES scribe (syntaxis ES2017, sine importationibus) qui `async function run(input, ctx)` exportat et `ctx.lib.result(findings, data, artifacts)` reddit. Quodque inventum est `ctx.lib.finding(code, level, args)` cum `level` uno ex `ok`, `info`, `warn` vel `fail` et `args` indice catenarum vel numerorum. Numquam sententias in inventum pone: codex est nuntius (vide `docs/check-api.md`).
3. Textus in `src/i18n.mjs` in omnibus octo linguis adde: `c_<id>_name`, `c_<id>_desc` et `f_<code with dots as underscores>` pro quoque codice. `npm test` deficit cum lingua clavem non habet vel codex textu caret.
4. Probatio quae rete requirit `"offline": false` ponit et omnem hospitem in `"network"` enumerat; easdem origines in `connect` in `src/app.json` adde, solum `ctx.net.json(url)` voca et in descriptione dic quid mittatur. Probationem quae offline operatur praefer: novus hospes causam in pull request requirit.
5. Probationes in `test/` cum exemplis generatis vel in dominio publico scribe (numquam imagines hominum verorum) et `npm test` curre.
6. `node scripts/build.mjs` curre et `index.html`, `sw.js` et `app.json` regenerata cum `src/` committe.
