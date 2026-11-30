# Good first issues

[English](ISSUES_GOOD_FIRST.md) · [Română](ISSUES_GOOD_FIRST.ro.md) · [Français](ISSUES_GOOD_FIRST.fr.md) · [Italiano](ISSUES_GOOD_FIRST.it.md) · [Español](ISSUES_GOOD_FIRST.es.md) · [Português](ISSUES_GOOD_FIRST.pt.md) · [Deutsch](ISSUES_GOOD_FIRST.de.md) · [Magyar](ISSUES_GOOD_FIRST.hu.md) · **Українська** · [Romani čhib](ISSUES_GOOD_FIRST.rmy.md) · [Türkçe](ISSUES_GOOD_FIRST.tr.md) · [Qırımtatarca](ISSUES_GOOD_FIRST.crh.md) · [Русский](ISSUES_GOOD_FIRST.ru.md) · [Српски](ISSUES_GOOD_FIRST.sr.md) · [Slovenčina](ISSUES_GOOD_FIRST.sk.md) · [Български](ISSUES_GOOD_FIRST.bg.md) · [Hrvatski](ISSUES_GOOD_FIRST.hr.md) · [Ελληνικά](ISSUES_GOOD_FIRST.el.md) · [ייִדיש](ISSUES_GOOD_FIRST.yi.md) · [Čeština](ISSUES_GOOD_FIRST.cs.md) · [Polski](ISSUES_GOOD_FIRST.pl.md) · [Հայերեն](ISSUES_GOOD_FIRST.hy.md) · [Русиньскый язык](ISSUES_GOOD_FIRST.rue.md) · [Shqip](ISSUES_GOOD_FIRST.sq.md) · [Македонски](ISSUES_GOOD_FIRST.mk.md) · [Esperanto](ISSUES_GOOD_FIRST.eo.md) · [Latina](ISSUES_GOOD_FIRST.la.md)

- [ ] Додати перевірку метаданих PDF, що працює офлайн (словник Info, XMP, виробник, дати створення та зміни, інкрементні оновлення)
- [ ] Замінити байтове сканування блоку Exif у HEIC і AVIF повноцінним пошуком елементів ISO BMFF (`iinf`, `iloc`) і додати тести
- [ ] Додати пошук віку домену через RDAP як чітко позначену мережеву перевірку (оголосити кожен хост у дескрипторі та в `connect` і задокументувати, що надсилається)
- [ ] Перевіряти підписи C2PA за допомогою Web Crypto (COSE_Sign1 і ланцюжок сертифікатів), протестувати на публічних зразкових файлах c2pa-rs
- [ ] Додати посилання `geo:` і OpenStreetMap для позиції GPS у висновку EXIF (відкриваються лише за кліком користувача)
- [ ] Поліпшити карту рівня помилок: кілька рівнів якості та повзунок підсилення, з тестами на згенерованих зображеннях
- [ ] Додати офлайн-перевірку метаданих аудіо (ID3, теги MP4, коментарі Vorbis)
- [ ] Додати помічник, що перекодовує зображення без EXIF, XMP та IPTC, щоб користувач міг зберегти чисту копію перед публікацією
- [ ] Переглянути машинно написані переклади інтерфейсу (fr, de, es, it, pt, hu) і виправити те, чого носій мови не сказав би
- [ ] Дослідити добровільний, самостійно розміщений помічник, що йде за ланцюжками перенаправлень (вебсторінка не може), і відкрити issue з дизайном перед написанням коду

Створіть їх усі на GitHub за допомогою `scripts/create_issues.sh` (потрібен CLI `gh`).
