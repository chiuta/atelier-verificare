# Допринос — Atelier de verificare

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · **Русиньскый язык** · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

Верзия: 0.2.1 · Остатня актуализация: 2026-11-20

1. Направ fork того репозиторию.
2. Копируй `data/checks/example.json` до `data/checks/<id>.json` и уреджуй го (схема у `schema.json`), потим пущи `python scripts/validate.py`.
3. Напиши `checks/<id>.js` (позри `docs/check-api.md`): ES модул, хтори експортує `async function run(input, ctx)` и враца кодовани находи.
4. Додай тексти за провирку и за кажди код находу у вшитких осемох язикох до `src/i18n.mjs`.
5. Напиши тести у `test/`, пущи `npm test` и `node scripts/build.mjs`, и отвор pull request.

## Правила

- Єдна провирка = єден дескриптор (`data/checks/<id>.json`) + єден плаґін (`checks/<id>.js`) + тести.
- Все наведзце жридло.
- Додавайце лєм материял, хторий вам правно вольно дзелїц (без копированого авторско заштитеного тексту).
- Будзце добри: позри Кодекс поведзеня.

## Додаванє провирки

1. Додай `data/checks/<id>.json` (почни од `data/checks/example.json`; схема у `schema.json`) и пущи `python scripts/validate.py`. `id`, мено датотеки и мено плаґіну мушя одвитовац.
2. Напиши `checks/<id>.js` як ES модул (синтакса ES2017, без імпортох), хтори експортує `async function run(input, ctx)` и враца `ctx.lib.result(findings, data, artifacts)`. Кажди находи є `ctx.lib.finding(code, level, args)` зоз `level` єдним з `ok`, `info`, `warn` або `fail` и `args` як поле шнуркох або чисел. Нїґда нє давай реченї до находу: код є поручена (позри `docs/check-api.md`).
3. Додай тексти до `src/i18n.mjs` у вшитких осемох язикох: `c_<id>_name`, `c_<id>_desc` и `f_<code with dots as underscores>` за кажди код. `npm test` паднє кед язику хиби ключ або код нєма текст.
4. Провирка, хтора потребує мрежу, наставя `"offline": false` и наводзи кажди хост у `"network"`; додай исти оріґіни до `connect` у `src/app.json`, волай лєм `ctx.net.json(url)` и у опису повидз, цо ше шле. Преферуй провирку, хтора роби офлайн: нови хост потребує причину у pull request-у.
5. Напиши тести у `test/` зоз ґенерованима або явного добра примерками (нїґда слики правих людзох) и пущи `npm test`.
6. Пущи `node scripts/build.mjs` и комитуй наново ґенероване `index.html`, `sw.js` и `app.json` заєдно зоз `src/`.
