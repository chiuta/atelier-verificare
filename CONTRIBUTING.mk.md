# Придонесување — Atelier de verificare

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · **Македонски** · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

Верзија: 0.2.1 · Последно ажурирање: 2026-11-20

1. Направете fork на ова складиште.
2. Копирајте го `data/checks/example.json` во `data/checks/<id>.json` и уредете го (шемата е во `schema.json`), потоа извршете `python scripts/validate.py`.
3. Напишете `checks/<id>.js` (видете `docs/check-api.md`): ES-модул што извезува `async function run(input, ctx)` и враќа кодирани наоди.
4. Додајте ги текстовите за проверката и за секој код на наод на сите осум јазици во `src/i18n.mjs`.
5. Напишете тестови во `test/`, извршете `npm test` и `node scripts/build.mjs`, и отворете pull request.

## Правила

- Една проверка = еден дескриптор (`data/checks/<id>.json`) + еден додаток (`checks/<id>.js`) + тестови.
- Секогаш наведете извор.
- Придонесувајте само материјал што законски смеете да го споделите (без копиран текст заштитен со авторски права).
- Бидете љубезни: видете го Кодексот на однесување.

## Додавање проверка

1. Додајте `data/checks/<id>.json` (започнете од `data/checks/example.json`; шемата е во `schema.json`) и извршете `python scripts/validate.py`. `id`, името на датотеката и името на додатокот мора да се совпаѓаат.
2. Напишете `checks/<id>.js` како ES-модул (синтакса ES2017, без import-и) што извезува `async function run(input, ctx)` и враќа `ctx.lib.result(findings, data, artifacts)`. Секој наод е `ctx.lib.finding(code, level, args)` каде `level` е еден од `ok`, `info`, `warn` или `fail`, а `args` е низа од стрингови или броеви. Никогаш не ставајте реченици во наод: кодот е пораката (видете `docs/check-api.md`).
3. Додајте ги текстовите во `src/i18n.mjs` на сите осум јазици: `c_<id>_name`, `c_<id>_desc` и `f_<code with dots as underscores>` за секој код. `npm test` паѓа кога на јазик му недостасува клуч или кога код нема текст.
4. Проверка што бара мрежа поставува `"offline": false` и го наведува секој хост во `"network"`; додајте ги истите origin-и во `connect` во `src/app.json`, повикувајте само `ctx.net.json(url)` и во описот кажете што се испраќа. Претпочитајте проверка што работи офлајн: нов хост бара образложение во pull request.
5. Напишете тестови во `test/` со генерирани примероци или примероци во јавен домен (никогаш фотографии на вистински луѓе) и извршете `npm test`.
6. Извршете `node scripts/build.mjs` и комитирајте ги регенерираните `index.html`, `sw.js` и `app.json` заедно со `src/`.
