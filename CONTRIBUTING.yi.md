# בײַטראָגן — Atelier de verificare

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · **ייִדיש** · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

ווערסיע: 0.2.1 · לעצטע אַקטואַליזירונג: 2026-11-20

1. פֿאָרקט דעם רעפּאָזיטאָריע.
2. קאָפּירט `data/checks/example.json` צו `data/checks/<id>.json` און רעדאַגירט עס (סכעמע אין `schema.json`), דערנאָך לאָזט לויפֿן `python scripts/validate.py`.
3. שרײַבט `checks/<id>.js` (זעט `docs/check-api.md`): אַן ES־מאָדול וואָס עקספּאָרטירט `async function run(input, ctx)` און גיט צוריק קאָדירטע געפֿינונגען.
4. לייגט צו די טעקסטן פֿאַר דער פּריפֿונג און פֿאַר יעדן געפֿינונג־קאָד אין אַלע אַכט שפּראַכן אין `src/i18n.mjs`.
5. שרײַבט טעסטן אין `test/`, לאָזט לויפֿן `npm test` און `node scripts/build.mjs`, און עפֿנט אַ pull request.

## כּללים

- איין פּריפֿונג = איין דעסקריפּטאָר (`data/checks/<id>.json`) + איין פּלאַגין (`checks/<id>.js`) + טעסטן.
- ציטירט תּמיד אַ קוואַל.
- טראָגט בײַ נאָר מאַטעריאַל וואָס איר מעגט לעגאַל טיילן (קיין קאָפּירטער טעקסט אונטער קאָפּירעכט).
- זײַט גוט: זעט דעם פֿירונג־קאָדעקס.

## צוגעבן אַ פּריפֿונג

1. לייגט צו `data/checks/<id>.json` (הייבט אָן פֿון `data/checks/example.json`; סכעמע אין `schema.json`) און לאָזט לויפֿן `python scripts/validate.py`. דער `id`, דער טעקע־נאָמען און דער פּלאַגין־נאָמען מוזן שטימען.
2. שרײַבט `checks/<id>.js` ווי אַן ES־מאָדול (ES2017־סינטאַקס, קיין imports) וואָס עקספּאָרטירט `async function run(input, ctx)` און גיט צוריק `ctx.lib.result(findings, data, artifacts)`. יעדע געפֿינונג איז `ctx.lib.finding(code, level, args)` מיט `level` איינס פֿון `ok`, `info`, `warn` אָדער `fail` און `args` אַ מערך פֿון שטרינגען אָדער נומערן. לייגט קיינמאָל נישט קיין זאַצן אין אַ געפֿינונג: דער קאָד איז די מעלדונג (זעט `docs/check-api.md`).
3. לייגט צו די טעקסטן צו `src/i18n.mjs` אין אַלע אַכט שפּראַכן: `c_<id>_name`, `c_<id>_desc` און `f_<code with dots as underscores>` פֿאַר יעדן קאָד. `npm test` פֿאַלט דורך ווען אַ שפּראַך פֿעלט אַ שליסל אָדער אַ קאָד האָט נישט קיין טעקסט.
4. אַ פּריפֿונג וואָס דאַרף דעם נעץ שטעלט `"offline": false` און רשימהט יעדן האָסט אין `"network"`; לייגט צו די זעלבע origins צו `connect` אין `src/app.json`, רופֿט נאָר `ctx.net.json(url)` און זאָגט אין דער באַשרײַבונג וואָס ווערט געשיקט. בעסער אַ פּריפֿונג וואָס אַרבעט אָפֿלײַן: אַ נײַער האָסט דאַרף אַ סיבה אין דעם pull request.
5. שרײַבט טעסטן אין `test/` מיט גענערירטע אָדער ביישפּילן אין עפֿנטלעכן דאָמען (קיינמאָל נישט קיין פֿאָטאָס פֿון עכטע מענטשן) און לאָזט לויפֿן `npm test`.
6. לאָזט לויפֿן `node scripts/build.mjs` און קאָמיטירט די ווידער־גענערירטע `index.html`, `sw.js` און `app.json` צוזאַמען מיט `src/`.
