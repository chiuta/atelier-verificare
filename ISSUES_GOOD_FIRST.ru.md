# Задачи для начинающих

[English](ISSUES_GOOD_FIRST.md) · [Română](ISSUES_GOOD_FIRST.ro.md) · [Français](ISSUES_GOOD_FIRST.fr.md) · [Italiano](ISSUES_GOOD_FIRST.it.md) · [Español](ISSUES_GOOD_FIRST.es.md) · [Português](ISSUES_GOOD_FIRST.pt.md) · [Deutsch](ISSUES_GOOD_FIRST.de.md) · [Magyar](ISSUES_GOOD_FIRST.hu.md) · [Українська](ISSUES_GOOD_FIRST.uk.md) · [Romani čhib](ISSUES_GOOD_FIRST.rmy.md) · [Türkçe](ISSUES_GOOD_FIRST.tr.md) · [Qırımtatarca](ISSUES_GOOD_FIRST.crh.md) · **Русский** · [Српски](ISSUES_GOOD_FIRST.sr.md) · [Slovenčina](ISSUES_GOOD_FIRST.sk.md) · [Български](ISSUES_GOOD_FIRST.bg.md) · [Hrvatski](ISSUES_GOOD_FIRST.hr.md) · [Ελληνικά](ISSUES_GOOD_FIRST.el.md) · [ייִדיש](ISSUES_GOOD_FIRST.yi.md) · [Čeština](ISSUES_GOOD_FIRST.cs.md) · [Polski](ISSUES_GOOD_FIRST.pl.md) · [Հայերեն](ISSUES_GOOD_FIRST.hy.md) · [Русиньскый язык](ISSUES_GOOD_FIRST.rue.md) · [Shqip](ISSUES_GOOD_FIRST.sq.md) · [Македонски](ISSUES_GOOD_FIRST.mk.md) · [Esperanto](ISSUES_GOOD_FIRST.eo.md) · [Latina](ISSUES_GOOD_FIRST.la.md)

- [ ] Добавить проверку метаданных PDF, работающую офлайн (словарь Info, XMP, производитель, даты создания и изменения, инкрементные обновления)
- [ ] Заменить побайтовый поиск блока Exif в HEIC и AVIF полноценным поиском элементов ISO BMFF (`iinf`, `iloc`) и добавить тесты
- [ ] Добавить поиск возраста домена через RDAP как чётко помеченную сетевую проверку (объявить каждый хост в дескрипторе и в `connect` и описать, что отправляется)
- [ ] Проверять подписи C2PA с помощью Web Crypto (COSE_Sign1 и цепочка сертификатов), с тестами на публичных образцах файлов c2pa-rs
- [ ] Добавить ссылки `geo:` и OpenStreetMap для позиции GPS в результате EXIF (открываются только по щелчку пользователя)
- [ ] Улучшить карту уровня ошибок: несколько уровней качества и ползунок усиления, с тестами на сгенерированных изображениях
- [ ] Добавить офлайн-проверку метаданных аудио (ID3, теги MP4, комментарии Vorbis)
- [ ] Добавить помощник, перекодирующий изображение без EXIF, XMP и IPTC, чтобы пользователь мог сохранить чистую копию перед публикацией
- [ ] Проверить машинные переводы интерфейса (fr, de, es, it, pt, hu) и исправить то, что носитель языка так бы не сказал
- [ ] Исследовать необязательный самостоятельно размещаемый помощник, который следует по цепочкам перенаправлений (веб-страница этого не может), и открыть задачу с проектом до написания кода

Создайте их все на GitHub с помощью `scripts/create_issues.sh` (нужен CLI `gh`).
