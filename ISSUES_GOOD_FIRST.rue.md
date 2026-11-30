# Добри перши задачи

[English](ISSUES_GOOD_FIRST.md) · [Română](ISSUES_GOOD_FIRST.ro.md) · [Français](ISSUES_GOOD_FIRST.fr.md) · [Italiano](ISSUES_GOOD_FIRST.it.md) · [Español](ISSUES_GOOD_FIRST.es.md) · [Português](ISSUES_GOOD_FIRST.pt.md) · [Deutsch](ISSUES_GOOD_FIRST.de.md) · [Magyar](ISSUES_GOOD_FIRST.hu.md) · [Українська](ISSUES_GOOD_FIRST.uk.md) · [Romani čhib](ISSUES_GOOD_FIRST.rmy.md) · [Türkçe](ISSUES_GOOD_FIRST.tr.md) · [Qırımtatarca](ISSUES_GOOD_FIRST.crh.md) · [Русский](ISSUES_GOOD_FIRST.ru.md) · [Српски](ISSUES_GOOD_FIRST.sr.md) · [Slovenčina](ISSUES_GOOD_FIRST.sk.md) · [Български](ISSUES_GOOD_FIRST.bg.md) · [Hrvatski](ISSUES_GOOD_FIRST.hr.md) · [Ελληνικά](ISSUES_GOOD_FIRST.el.md) · [ייִדיש](ISSUES_GOOD_FIRST.yi.md) · [Čeština](ISSUES_GOOD_FIRST.cs.md) · [Polski](ISSUES_GOOD_FIRST.pl.md) · [Հայերեն](ISSUES_GOOD_FIRST.hy.md) · **Русиньскый язык** · [Shqip](ISSUES_GOOD_FIRST.sq.md) · [Македонски](ISSUES_GOOD_FIRST.mk.md) · [Esperanto](ISSUES_GOOD_FIRST.eo.md) · [Latina](ISSUES_GOOD_FIRST.la.md)

- [ ] Додай провирку метаданых PDF, хтора роби офлайн (Info dictionary, XMP, produce, датуми створеня и зміни, инкременталне актуализациї)
- [ ] Замін байтове скенованє Exif блоку у HEIC и AVIF правдзивим глєданьом ISO BMFF итемох (`iinf`, `iloc`) и додай тести
- [ ] Додай RDAP глєданє староби домена як ясно означену мрежову провирку (декларуй кажди хост у дескриптору и у `connect`, и документуй цо ше шле)
- [ ] Валидуй C2PA подписи зоз Web Crypto (COSE_Sign1 и ланец сертификатох), тестуй на явних примерних датотеках c2pa-rs
- [ ] Додай `geo:` и OpenStreetMap ліньки за GPS позицию у находу EXIF (отвера ше лєм кед кориснїк кликне)
- [ ] Поправ мапу ровни похибки: вецей ровнї квалитету и слайдер за пошилєнє, зоз тестами на ґенерованих слики
- [ ] Додай офлайн провирку метаданых звуку (ID3, MP4 теґи, Vorbis коментари)
- [ ] Додай помоцнїка, хтори наново кодує слику без EXIF, XMP и IPTC, так же кориснїк може записац чисту копию перед обявйованьом
- [ ] Провидз машински писани преводи интерфейсу (fr, de, es, it, pt, hu) и справ тото, цо натівни ґоворнїк бы нє повидзел
- [ ] Допитай опцийного, на власним серверу хостованого помоцнїка, хтори слїдзи ланци преусмеровань (веб-старонка то не може), и отвор задачу зоз дизайном перед писаньом кôду

Вшитки их створце на GitHub зоз `scripts/create_issues.sh` (потребне `gh` CLI).
