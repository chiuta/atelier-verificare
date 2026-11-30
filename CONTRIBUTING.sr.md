# Допринос — Atelier de verificare

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · **Српски** · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

Version: 0.2.1 · Last updated: 2026-11-20

1. Направите fork овог репозиторијума.
2. Копирајте `data/checks/example.json` у `data/checks/<id>.json` и уредите га (шема у `schema.json`), затим покрените `python scripts/validate.py`.
3. Напишите `checks/<id>.js` (видети `docs/check-api.md`): ES модул који извози `async function run(input, ctx)` и враћа кодиране налазе.
4. Додајте текстове за проверу и за сваки код налаза на свих осам језика у `src/i18n.mjs`.
5. Напишите тестове у `test/`, покрените `npm test` и `node scripts/build.mjs`, и отворите pull request.

## Правила

- Једна провера = један дескриптор (`data/checks/<id>.json`) + један додатак (`checks/<id>.js`) + тестови.
- Увек наведите извор.
- Доприносите само материјал који можете законито да делите (без копираног текста заштићеног ауторским правима).
- Будите љубазни: видети Кодекс понашања.

## Додавање провере

1. Додајте `data/checks/<id>.json` (почните од `data/checks/example.json`; шема у `schema.json`) и покрените `python scripts/validate.py`. `id`, име датотеке и име додатка морају се поклапати.
2. Напишите `checks/<id>.js` као ES модул (ES2017 синтакса, без увоза) који извози `async function run(input, ctx)` и враћа `ctx.lib.result(findings, data, artifacts)`. Сваки налаз је `ctx.lib.finding(code, level, args)` где је `level` једно од `ok`, `info`, `warn` или `fail`, а `args` низ ниски или бројева. Никада не стављајте реченице у налаз: код је порука (видети `docs/check-api.md`).
3. Додајте текстове у `src/i18n.mjs` на свих осам језика: `c_<id>_name`, `c_<id>_desc` и `f_<code with dots as underscores>` за сваки код. `npm test` пада када језику недостаје кључ или када код нема текст.
4. Провера којој је потребна мрежа поставља `"offline": false` и наводи сваки хост у `"network"`; додајте исте изворе у `connect` у `src/app.json`, позивајте само `ctx.net.json(url)` и у опису наведите шта се шаље. Дајте предност провери која ради офлајн: нови хост захтева образложење у pull request-у.
5. Напишите тестове у `test/` са генерисаним узорцима или узорцима из јавног домена (никада фотографије стварних људи) и покрените `npm test`.
6. Покрените `node scripts/build.mjs` и комитујте поново генерисане `index.html`, `sw.js` и `app.json` заједно са `src/`.
