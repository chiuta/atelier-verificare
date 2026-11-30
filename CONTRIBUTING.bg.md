# Принос — Atelier de verificare

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · **Български** · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

Версия: 0.2.1 · Последно обновяване: 2026-11-20

1. Направете fork на това хранилище.
2. Копирайте `data/checks/example.json` в `data/checks/<id>.json` и го редактирайте (схемата е в `schema.json`), после изпълнете `python scripts/validate.py`.
3. Напишете `checks/<id>.js` (вж. `docs/check-api.md`): ES модул, който експортира `async function run(input, ctx)` и връща кодирани находки.
4. Добавете текстовете за проверката и за всеки код на находка на всичките осем езика в `src/i18n.mjs`.
5. Напишете тестове в `test/`, изпълнете `npm test` и `node scripts/build.mjs` и отворете pull request.

## Правила

- Една проверка = един дескриптор (`data/checks/<id>.json`) + един плъгин (`checks/<id>.js`) + тестове.
- Винаги посочвайте източник.
- Давайте като принос само материал, който законно можете да споделяте (без копиран текст, защитен с авторско право).
- Бъдете любезни: вж. Кодекса за поведение.

## Добавяне на проверка

1. Добавете `data/checks/<id>.json` (започнете от `data/checks/example.json`; схемата е в `schema.json`) и изпълнете `python scripts/validate.py`. `id`, името на файла и името на плъгина трябва да съвпадат.
2. Напишете `checks/<id>.js` като ES модул (синтаксис ES2017, без импорти), който експортира `async function run(input, ctx)` и връща `ctx.lib.result(findings, data, artifacts)`. Всяка находка е `ctx.lib.finding(code, level, args)`, където `level` е едно от `ok`, `info`, `warn` или `fail`, а `args` е масив от низове или числа. Никога не слагайте изречения в находка: кодът е съобщението (вж. `docs/check-api.md`).
3. Добавете текстовете в `src/i18n.mjs` на всичките осем езика: `c_<id>_name`, `c_<id>_desc` и `f_<code with dots as underscores>` за всеки код. `npm test` се проваля, когато на език липсва ключ или код няма текст.
4. Проверка, която се нуждае от мрежата, задава `"offline": false` и изброява всеки хост в `"network"`; добавете същите origin-и към `connect` в `src/app.json`, викайте само `ctx.net.json(url)` и кажете в описанието какво се изпраща. Предпочитайте проверка, която работи офлайн: нов хост се нуждае от причина в pull request-а.
5. Напишете тестове в `test/` с генерирани или от обществено достояние образци (никога снимки на реални хора) и изпълнете `npm test`.
6. Изпълнете `node scripts/build.mjs` и комитнете прегенерираните `index.html`, `sw.js` и `app.json` заедно със `src/`.
