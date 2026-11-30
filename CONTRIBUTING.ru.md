# Участие в разработке — Atelier de verificare

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · **Русский** · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

Версия: 0.2.1 · Последнее обновление: 2026-11-20

1. Сделайте форк этого репозитория.
2. Скопируйте `data/checks/example.json` в `data/checks/<id>.json` и отредактируйте его (схема в `schema.json`), затем выполните `python scripts/validate.py`.
3. Напишите `checks/<id>.js` (см. `docs/check-api.md`): модуль ES, экспортирующий `async function run(input, ctx)` и возвращающий кодированные результаты.
4. Добавьте тексты для проверки и для каждого кода результата на всех восьми языках в `src/i18n.mjs`.
5. Напишите тесты в `test/`, выполните `npm test` и `node scripts/build.mjs` и откройте pull request.

## Правила

- Одна проверка = один дескриптор (`data/checks/<id>.json`) + один плагин (`checks/<id>.js`) + тесты.
- Всегда указывайте источник.
- Вносите только тот материал, которым вы вправе законно делиться (никакого скопированного текста, защищённого авторским правом).
- Будьте доброжелательны: см. Кодекс поведения.

## Добавление проверки

1. Добавьте `data/checks/<id>.json` (начните с `data/checks/example.json`; схема в `schema.json`) и выполните `python scripts/validate.py`. `id`, имя файла и имя плагина должны совпадать.
2. Напишите `checks/<id>.js` как модуль ES (синтаксис ES2017, без импортов), экспортирующий `async function run(input, ctx)` и возвращающий `ctx.lib.result(findings, data, artifacts)`. Каждый результат — это `ctx.lib.finding(code, level, args)`, где `level` — один из `ok`, `info`, `warn` или `fail`, а `args` — массив строк или чисел. Никогда не помещайте в результат предложения: сообщением служит код (см. `docs/check-api.md`).
3. Добавьте тексты в `src/i18n.mjs` на всех восьми языках: `c_<id>_name`, `c_<id>_desc` и `f_<code with dots as underscores>` для каждого кода. `npm test` завершается ошибкой, когда в языке нет ключа или у кода нет текста.
4. Проверка, которой нужна сеть, задаёт `"offline": false` и перечисляет каждый хост в `"network"`; добавьте те же источники в `connect` в `src/app.json`, вызывайте только `ctx.net.json(url)` и укажите в описании, что отправляется. Предпочитайте проверку, работающую офлайн: новому хосту нужна причина в pull request.
5. Напишите тесты в `test/` на сгенерированных образцах или образцах из общественного достояния (никогда не фотографии реальных людей) и выполните `npm test`.
6. Выполните `node scripts/build.mjs` и закоммитьте заново созданные `index.html`, `sw.js` и `app.json` вместе с `src/`.
