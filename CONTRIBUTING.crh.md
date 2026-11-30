# Hisse qoşuv — Atelier de verificare

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · **Qırımtatarca** · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

Versiya: 0.2.1 · Soñki yañartuv: 2026-11-20

1. Bu repozitoriyni fork et.
2. `data/checks/example.json`'nı `data/checks/<id>.json` olaraq köçür ve tüzet (şema `schema.json` içinde), soñra `python scripts/validate.py` çalıştır.
3. `checks/<id>.js` yaz (bak: `docs/check-api.md`): `async function run(input, ctx)` ihraç etken ve kodlı bulğularnı qaytarğan ES modul.
4. Tekşerüv içün ve er bulğu kodu içün metinlerni sekiz tilniñ cümlesinde `src/i18n.mjs` içine qoş.
5. `test/` içinde sınavlar yaz, `npm test` ve `node scripts/build.mjs` çalıştır, ve pull request aç.

## Qaideler

- Bir tekşerüv = bir tarifleyici (`data/checks/<id>.json`) + bir plugin (`checks/<id>.js`) + sınavlar.
- Er vaqıt çeşmeni köster.
- Yalıñız qanuniy paylaşa bilgen materialnı qoş (köçürilgen telif aqlı metin yoq).
- Yahşı ol: Davranış qaidelerine bak.

## Tekşerüv qoşmaq

1. `data/checks/<id>.json` qoş (`data/checks/example.json`'dan başla; şema `schema.json` içinde) ve `python scripts/validate.py` çalıştır. `id`, dosye adı ve plugin adı tüşmeli.
2. `checks/<id>.js` yaz: `async function run(input, ctx)` ihraç etken ve `ctx.lib.result(findings, data, artifacts)` qaytarğan ES modul (ES2017 sintaksisi, import yoq). Er bulğu `ctx.lib.finding(code, level, args)` dir, `level` `ok`, `info`, `warn` yaki `fail`'dan biri ve `args` satırlar yaki sanlar massividir. Bulğuğa asla cümleler qoyma: kod — mesajdır (bak: `docs/check-api.md`).
3. Metinlerni `src/i18n.mjs` içine sekiz tilniñ cümlesinde qoş: `c_<id>_name`, `c_<id>_desc` ve er kod içün `f_<code with dots as underscores>`. Bir tilde anahtar yoq olsa yaki bir kodnıñ metni olmasa, `npm test` muvaffaqiyetsiz ola.
4. Tarmaqqa muhtac tekşerüv `"offline": false` sazlay ve er hostnı `"network"` içine yaza; aynı originlerni `src/app.json` içindeki `connect`'ke qoş, yalıñız `ctx.net.json(url)` çağır ve tarifte neniñ yibergenini ayt. Oflayn çalışqan tekşerüvni tercih et: yañı host içün pull request'te sebep kerek.
5. `test/` içinde yaratılğan yaki ommaviy mülk nümuneler ile sınavlar yaz (asla aqiqiy adamlarnıñ fotoları degil) ve `npm test` çalıştır.
6. `node scripts/build.mjs` çalıştır ve yañıdan yaratılğan `index.html`, `sw.js` ve `app.json`'nı `src/` ile bile commit et.
