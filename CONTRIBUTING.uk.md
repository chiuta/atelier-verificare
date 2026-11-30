# Участь у проєкті — Atelier de verificare

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · **Українська** · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

Версія: 0.2.1 · Останнє оновлення: 2026-11-20

1. Зробіть форк цього репозиторію.
2. Скопіюйте `data/checks/example.json` до `data/checks/<id>.json` і відредагуйте його (схема в `schema.json`), потім запустіть `python scripts/validate.py`.
3. Напишіть `checks/<id>.js` (див. `docs/check-api.md`): модуль ES, що експортує `async function run(input, ctx)` і повертає кодовані висновки.
4. Додайте тексти для перевірки та для кожного коду висновку всіма вісьмома мовами в `src/i18n.mjs`.
5. Напишіть тести в `test/`, запустіть `npm test` і `node scripts/build.mjs` та відкрийте pull request.

## Правила

- Одна перевірка = один дескриптор (`data/checks/<id>.json`) + один плагін (`checks/<id>.js`) + тести.
- Завжди вказуйте джерело.
- Вносьте лише матеріали, якими ви можете законно ділитися (жодного скопійованого тексту, захищеного авторським правом).
- Будьте доброзичливими: див. Кодекс поведінки.

## Додавання перевірки

1. Додайте `data/checks/<id>.json` (почніть з `data/checks/example.json`; схема в `schema.json`) і запустіть `python scripts/validate.py`. `id`, назва файлу та назва плагіна мають збігатися.
2. Напишіть `checks/<id>.js` як модуль ES (синтаксис ES2017, без імпортів), що експортує `async function run(input, ctx)` і повертає `ctx.lib.result(findings, data, artifacts)`. Кожен висновок — це `ctx.lib.finding(code, level, args)`, де `level` — одне з `ok`, `info`, `warn` або `fail`, а `args` — масив рядків чи чисел. Ніколи не вставляйте речення у висновок: код і є повідомленням (див. `docs/check-api.md`).
3. Додайте тексти до `src/i18n.mjs` всіма вісьмома мовами: `c_<id>_name`, `c_<id>_desc` і `f_<code with dots as underscores>` для кожного коду. `npm test` завершується невдачею, коли в якійсь мові бракує ключа або код не має тексту.
4. Перевірка, якій потрібна мережа, задає `"offline": false` і перелічує кожен хост у `"network"`; додайте ті самі origin до `connect` у `src/app.json`, викликайте лише `ctx.net.json(url)` і вкажіть в описі, що надсилається. Віддавайте перевагу перевірці, що працює офлайн: новий хост потребує обґрунтування в pull request.
5. Напишіть тести в `test/` зі згенерованими зразками або зразками з суспільного надбання (ніколи не фото справжніх людей) і запустіть `npm test`.
6. Запустіть `node scripts/build.mjs` і закомітьте відновлені `index.html`, `sw.js` та `app.json` разом із `src/`.
