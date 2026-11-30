# Dobre pierwsze zadania

[English](ISSUES_GOOD_FIRST.md) · [Română](ISSUES_GOOD_FIRST.ro.md) · [Français](ISSUES_GOOD_FIRST.fr.md) · [Italiano](ISSUES_GOOD_FIRST.it.md) · [Español](ISSUES_GOOD_FIRST.es.md) · [Português](ISSUES_GOOD_FIRST.pt.md) · [Deutsch](ISSUES_GOOD_FIRST.de.md) · [Magyar](ISSUES_GOOD_FIRST.hu.md) · [Українська](ISSUES_GOOD_FIRST.uk.md) · [Romani čhib](ISSUES_GOOD_FIRST.rmy.md) · [Türkçe](ISSUES_GOOD_FIRST.tr.md) · [Qırımtatarca](ISSUES_GOOD_FIRST.crh.md) · [Русский](ISSUES_GOOD_FIRST.ru.md) · [Српски](ISSUES_GOOD_FIRST.sr.md) · [Slovenčina](ISSUES_GOOD_FIRST.sk.md) · [Български](ISSUES_GOOD_FIRST.bg.md) · [Hrvatski](ISSUES_GOOD_FIRST.hr.md) · [Ελληνικά](ISSUES_GOOD_FIRST.el.md) · [ייִדיש](ISSUES_GOOD_FIRST.yi.md) · [Čeština](ISSUES_GOOD_FIRST.cs.md) · **Polski** · [Հայերեն](ISSUES_GOOD_FIRST.hy.md) · [Русиньскый язык](ISSUES_GOOD_FIRST.rue.md) · [Shqip](ISSUES_GOOD_FIRST.sq.md) · [Македонски](ISSUES_GOOD_FIRST.mk.md) · [Esperanto](ISSUES_GOOD_FIRST.eo.md) · [Latina](ISSUES_GOOD_FIRST.la.md)

- [ ] Dodaj kontrolę metadanych PDF działającą offline (słownik Info, XMP, producent, daty utworzenia i modyfikacji, aktualizacje przyrostowe)
- [ ] Zastąp skanowanie bajtów w poszukiwaniu bloku Exif w HEIC i AVIF właściwym wyszukiwaniem elementów ISO BMFF (`iinf`, `iloc`) i dodaj testy
- [ ] Dodaj wyszukiwanie wieku domeny przez RDAP jako wyraźnie oznaczoną kontrolę sieciową (zadeklaruj każdy host w deskryptorze i w `connect` oraz udokumentuj, co jest wysyłane)
- [ ] Waliduj podpisy C2PA za pomocą Web Crypto (COSE_Sign1 i łańcuch certyfikatów), testując na publicznych plikach przykładowych c2pa-rs
- [ ] Dodaj linki `geo:` i OpenStreetMap dla pozycji GPS w ustaleniu EXIF (otwierane tylko po kliknięciu przez użytkownika)
- [ ] Ulepsz mapę poziomu błędu: kilka poziomów jakości i suwak wzmocnienia, z testami na wygenerowanych obrazach
- [ ] Dodaj kontrolę metadanych audio offline (ID3, tagi MP4, komentarze Vorbis)
- [ ] Dodaj pomocnika, który ponownie koduje obraz bez EXIF, XMP i IPTC, aby użytkownik mógł zapisać czystą kopię przed publikacją
- [ ] Przejrzyj maszynowo napisane tłumaczenia interfejsu (fr, de, es, it, pt, hu) i popraw to, czego rodzimy użytkownik języka by nie powiedział
- [ ] Zbadaj opcjonalnego, samodzielnie hostowanego pomocnika podążającego za łańcuchami przekierowań (strona internetowa tego nie potrafi) i otwórz zgłoszenie z projektem, zanim napiszesz kod

Utwórz je wszystkie na GitHubie poleceniem `scripts/create_issues.sh` (wymaga `gh` CLI).
