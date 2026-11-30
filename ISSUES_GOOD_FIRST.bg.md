# Добри първи задачи

[English](ISSUES_GOOD_FIRST.md) · [Română](ISSUES_GOOD_FIRST.ro.md) · [Français](ISSUES_GOOD_FIRST.fr.md) · [Italiano](ISSUES_GOOD_FIRST.it.md) · [Español](ISSUES_GOOD_FIRST.es.md) · [Português](ISSUES_GOOD_FIRST.pt.md) · [Deutsch](ISSUES_GOOD_FIRST.de.md) · [Magyar](ISSUES_GOOD_FIRST.hu.md) · [Українська](ISSUES_GOOD_FIRST.uk.md) · [Romani čhib](ISSUES_GOOD_FIRST.rmy.md) · [Türkçe](ISSUES_GOOD_FIRST.tr.md) · [Qırımtatarca](ISSUES_GOOD_FIRST.crh.md) · [Русский](ISSUES_GOOD_FIRST.ru.md) · [Српски](ISSUES_GOOD_FIRST.sr.md) · [Slovenčina](ISSUES_GOOD_FIRST.sk.md) · **Български** · [Hrvatski](ISSUES_GOOD_FIRST.hr.md) · [Ελληνικά](ISSUES_GOOD_FIRST.el.md) · [ייִדיש](ISSUES_GOOD_FIRST.yi.md) · [Čeština](ISSUES_GOOD_FIRST.cs.md) · [Polski](ISSUES_GOOD_FIRST.pl.md) · [Հայերեն](ISSUES_GOOD_FIRST.hy.md) · [Русиньскый язык](ISSUES_GOOD_FIRST.rue.md) · [Shqip](ISSUES_GOOD_FIRST.sq.md) · [Македонски](ISSUES_GOOD_FIRST.mk.md) · [Esperanto](ISSUES_GOOD_FIRST.eo.md) · [Latina](ISSUES_GOOD_FIRST.la.md)

- [ ] Добавете проверка на метаданните на PDF, която работи офлайн (речник Info, XMP, producer, дати на създаване и промяна, инкрементални обновявания)
- [ ] Заменете байтовото сканиране за блока Exif в HEIC и AVIF с правилно търсене на елементи в ISO BMFF (`iinf`, `iloc`) и добавете тестове
- [ ] Добавете търсене на възрастта на домейн през RDAP като ясно обозначена мрежова проверка (декларирайте всеки хост в дескриптора и в `connect` и документирайте какво се изпраща)
- [ ] Валидирайте подписите C2PA с Web Crypto (COSE_Sign1 и веригата от сертификати), тествано срещу публичните примерни файлове на c2pa-rs
- [ ] Добавете връзки `geo:` и OpenStreetMap за GPS позицията в находката за EXIF (отварят се само когато потребителят щракне)
- [ ] Подобрете картата на нивото на грешка: няколко нива на качество и плъзгач за усилване, с тестове върху генерирани изображения
- [ ] Добавете офлайн проверка на метаданните на аудио (ID3, тагове на MP4, коментари на Vorbis)
- [ ] Добавете помощник, който прекодира изображение без EXIF, XMP и IPTC, за да може потребителят да запази чисто копие преди публикуване
- [ ] Прегледайте машинно написаните преводи на интерфейса (fr, de, es, it, pt, hu) и поправете това, което носител на езика не би казал
- [ ] Проучете помощник по желание, хостван от самия потребител, който следва вериги от пренасочвания (уеб страница не може) и отворете задача с дизайна, преди да пишете код

Създайте ги всички в GitHub със `scripts/create_issues.sh` (изисква CLI `gh`).
