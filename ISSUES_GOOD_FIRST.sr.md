# Добри први задаци

[English](ISSUES_GOOD_FIRST.md) · [Română](ISSUES_GOOD_FIRST.ro.md) · [Français](ISSUES_GOOD_FIRST.fr.md) · [Italiano](ISSUES_GOOD_FIRST.it.md) · [Español](ISSUES_GOOD_FIRST.es.md) · [Português](ISSUES_GOOD_FIRST.pt.md) · [Deutsch](ISSUES_GOOD_FIRST.de.md) · [Magyar](ISSUES_GOOD_FIRST.hu.md) · [Українська](ISSUES_GOOD_FIRST.uk.md) · [Romani čhib](ISSUES_GOOD_FIRST.rmy.md) · [Türkçe](ISSUES_GOOD_FIRST.tr.md) · [Qırımtatarca](ISSUES_GOOD_FIRST.crh.md) · [Русский](ISSUES_GOOD_FIRST.ru.md) · **Српски** · [Slovenčina](ISSUES_GOOD_FIRST.sk.md) · [Български](ISSUES_GOOD_FIRST.bg.md) · [Hrvatski](ISSUES_GOOD_FIRST.hr.md) · [Ελληνικά](ISSUES_GOOD_FIRST.el.md) · [ייִדיש](ISSUES_GOOD_FIRST.yi.md) · [Čeština](ISSUES_GOOD_FIRST.cs.md) · [Polski](ISSUES_GOOD_FIRST.pl.md) · [Հայերեն](ISSUES_GOOD_FIRST.hy.md) · [Русиньскый язык](ISSUES_GOOD_FIRST.rue.md) · [Shqip](ISSUES_GOOD_FIRST.sq.md) · [Македонски](ISSUES_GOOD_FIRST.mk.md) · [Esperanto](ISSUES_GOOD_FIRST.eo.md) · [Latina](ISSUES_GOOD_FIRST.la.md)

- [ ] Додати проверу PDF метаподатака која ради офлајн (Info речник, XMP, произвођач, датуми креирања и измене, инкрементална ажурирања)
- [ ] Заменити скенирање бајтова за Exif блок у HEIC и AVIF исправним тражењем ISO BMFF ставки (`iinf`, `iloc`) и додати тестове
- [ ] Додати RDAP тражење старости домена као јасно означену мрежну проверу (декларисати сваки хост у дескриптору и у `connect`, и документовати шта се шаље)
- [ ] Проверавати C2PA потписе помоћу Web Crypto (COSE_Sign1 и ланац сертификата), тестирано на јавним примерима датотека c2pa-rs
- [ ] Додати `geo:` и OpenStreetMap везе за GPS позицију у EXIF налазу (отварају се само када корисник кликне)
- [ ] Побољшати мапу нивоа грешке: неколико нивоа квалитета и клизач за појачање, уз тестове на генерисаним сликама
- [ ] Додати офлајн проверу аудио метаподатака (ID3, MP4 ознаке, Vorbis коментари)
- [ ] Додати помоћну функцију која поново кодира слику без EXIF, XMP и IPTC да би корисник могао да сачува чисту копију пре објављивања
- [ ] Прегледати машински написане преводе интерфејса (fr, de, es, it, pt, hu) и исправити оно што изворни говорник не би рекао
- [ ] Истражити опциони, самостално хостовани помоћник који прати ланце преусмеравања (веб страница не може) и отворити issue са дизајном пре писања кода

Направите их све на GitHub-у помоћу `scripts/create_issues.sh` (потребан је `gh` CLI).
