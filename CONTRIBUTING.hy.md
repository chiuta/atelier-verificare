# Ներդրում. Atelier de verificare

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · **Հայերեն** · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

Տարբերակ՝ 0.2.1 · Վերջին թարմացում՝ 2026-11-20

1. Fork արեք այս պահոցը։
2. Պատճենեք `data/checks/example.json`-ը `data/checks/<id>.json`-ում և խմբագրեք այն (սխեման՝ `schema.json`-ում), ապա գործարկեք `python scripts/validate.py`։
3. Գրեք `checks/<id>.js` (տես `docs/check-api.md`). ES մոդուլ, որը արտահանում է `async function run(input, ctx)` և վերադարձնում է կոդավորված արդյունքներ։
4. Ավելացրեք ստուգման և յուրաքանչյուր արդյունքի կոդի տեքստերը բոլոր ութ լեզուներով `src/i18n.mjs`-ում։
5. Գրեք թեստեր `test/`-ում, գործարկեք `npm test` և `node scripts/build.mjs`, ապա բացեք pull request։

## Կանոններ

- Մեկ ստուգում = մեկ նկարագրիչ (`data/checks/<id>.json`) + մեկ plugin (`checks/<id>.js`) + թեստեր։
- Միշտ նշեք աղբյուր։
- Ներդրեք միայն այնպիսի նյութ, որը օրինական իրավունք ունեք կիսելու (առանց պատճենված հեղինակային իրավունքով պաշտպանված տեքստի)։
- Եղեք բարի. տես Վարքագծի կանոնագիրքը։

## Ստուգման ավելացում

1. Ավելացրեք `data/checks/<id>.json` (սկսեք `data/checks/example.json`-ից. սխեման՝ `schema.json`-ում) և գործարկեք `python scripts/validate.py`։ `id`-ն, ֆայլի անունը և plugin-ի անունը պետք է համընկնեն։
2. Գրեք `checks/<id>.js`՝ որպես ES մոդուլ (ES2017 շարահյուսություն, առանց import-ների), որը արտահանում է `async function run(input, ctx)` և վերադարձնում է `ctx.lib.result(findings, data, artifacts)`։ Յուրաքանչյուր արդյունք `ctx.lib.finding(code, level, args)` է, որտեղ `level`-ը `ok`, `info`, `warn` կամ `fail` է, իսկ `args`-ը՝ տողերի կամ թվերի զանգված։ Արդյունքի մեջ երբեք նախադասություններ մի դրեք. կոդն է հաղորդագրությունը (տես `docs/check-api.md`)։
3. Ավելացրեք տեքստերը `src/i18n.mjs`-ում բոլոր ութ լեզուներով՝ `c_<id>_name`, `c_<id>_desc` և `f_<code with dots as underscores>` յուրաքանչյուր կոդի համար։ `npm test`-ը ձախողվում է, երբ լեզվում բանալի է պակասում կամ կոդը տեքստ չունի։
4. Ցանց պահանջող ստուգումը սահմանում է `"offline": false` և `"network"`-ում թվարկում է յուրաքանչյուր հոստ. նույն origin-ները ավելացրեք `src/app.json`-ի `connect`-ում, կանչեք միայն `ctx.net.json(url)` և նկարագրության մեջ նշեք, թե ինչ է ուղարկվում։ Նախընտրեք անցանց աշխատող ստուգումը. նոր հոստը պահանջում է հիմնավորում pull request-ում։
5. Գրեք թեստեր `test/`-ում գեներացված կամ հանրային սեփականության նմուշներով (երբեք իրական մարդկանց լուսանկարներ) և գործարկեք `npm test`։
6. Գործարկեք `node scripts/build.mjs` և commit արեք վերագեներացված `index.html`-ը, `sw.js`-ը և `app.json`-ը՝ `src/`-ի հետ միասին։
