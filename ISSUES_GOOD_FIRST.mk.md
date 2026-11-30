# Први добри задачи

[English](ISSUES_GOOD_FIRST.md) · [Română](ISSUES_GOOD_FIRST.ro.md) · [Français](ISSUES_GOOD_FIRST.fr.md) · [Italiano](ISSUES_GOOD_FIRST.it.md) · [Español](ISSUES_GOOD_FIRST.es.md) · [Português](ISSUES_GOOD_FIRST.pt.md) · [Deutsch](ISSUES_GOOD_FIRST.de.md) · [Magyar](ISSUES_GOOD_FIRST.hu.md) · [Українська](ISSUES_GOOD_FIRST.uk.md) · [Romani čhib](ISSUES_GOOD_FIRST.rmy.md) · [Türkçe](ISSUES_GOOD_FIRST.tr.md) · [Qırımtatarca](ISSUES_GOOD_FIRST.crh.md) · [Русский](ISSUES_GOOD_FIRST.ru.md) · [Српски](ISSUES_GOOD_FIRST.sr.md) · [Slovenčina](ISSUES_GOOD_FIRST.sk.md) · [Български](ISSUES_GOOD_FIRST.bg.md) · [Hrvatski](ISSUES_GOOD_FIRST.hr.md) · [Ελληνικά](ISSUES_GOOD_FIRST.el.md) · [ייִדיש](ISSUES_GOOD_FIRST.yi.md) · [Čeština](ISSUES_GOOD_FIRST.cs.md) · [Polski](ISSUES_GOOD_FIRST.pl.md) · [Հայերեն](ISSUES_GOOD_FIRST.hy.md) · [Русиньскый язык](ISSUES_GOOD_FIRST.rue.md) · [Shqip](ISSUES_GOOD_FIRST.sq.md) · **Македонски** · [Esperanto](ISSUES_GOOD_FIRST.eo.md) · [Latina](ISSUES_GOOD_FIRST.la.md)

- [ ] Додајте проверка на метаподатоци на PDF што работи офлајн (речник Info, XMP, producer, датуми на создавање и измена, инкрементални ажурирања)
- [ ] Заменете го бајтното скенирање за блокот Exif во HEIC и AVIF со правилно пребарување на ставки ISO BMFF (`iinf`, `iloc`) и додајте тестови
- [ ] Додајте пребарување на возраст на домен преку RDAP како јасно означена мрежна проверка (прогласете го секој хост во дескрипторот и во `connect`, и документирајте што се испраќа)
- [ ] Валидирајте C2PA-потписи со Web Crypto (COSE_Sign1 и ланец на сертификати), тестирано наспроти јавните примерок-датотеки на c2pa-rs
- [ ] Додајте врски `geo:` и OpenStreetMap за GPS-позицијата во наодот за EXIF (се отвораат само кога корисникот ќе кликне)
- [ ] Подобрете ја мапата на ниво на грешка: неколку нивоа на квалитет и лизгач за засилување, со тестови врз генерирани слики
- [ ] Додајте офлајн проверка на метаподатоци на аудио (ID3, MP4-ознаки, Vorbis-коментари)
- [ ] Додајте помошник што повторно кодира слика без EXIF, XMP и IPTC за корисникот да зачува чиста копија пред објавување
- [ ] Прегледајте ги машински напишаните преводи на интерфејсот (fr, de, es, it, pt, hu) и поправете го она што мајчински говорител не би го кажал
- [ ] Истражете незадолжителен, самостојно хостиран помошник што ги следи ланците на пренасочувања (веб-страница не може) и отворете задача со дизајнот пред да се пишува код

Создајте ги сите на GitHub со `scripts/create_issues.sh` (потребен е `gh` CLI).
