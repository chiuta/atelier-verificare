# Dobré prvé issues

[English](ISSUES_GOOD_FIRST.md) · [Română](ISSUES_GOOD_FIRST.ro.md) · [Français](ISSUES_GOOD_FIRST.fr.md) · [Italiano](ISSUES_GOOD_FIRST.it.md) · [Español](ISSUES_GOOD_FIRST.es.md) · [Português](ISSUES_GOOD_FIRST.pt.md) · [Deutsch](ISSUES_GOOD_FIRST.de.md) · [Magyar](ISSUES_GOOD_FIRST.hu.md) · [Українська](ISSUES_GOOD_FIRST.uk.md) · [Romani čhib](ISSUES_GOOD_FIRST.rmy.md) · [Türkçe](ISSUES_GOOD_FIRST.tr.md) · [Qırımtatarca](ISSUES_GOOD_FIRST.crh.md) · [Русский](ISSUES_GOOD_FIRST.ru.md) · [Српски](ISSUES_GOOD_FIRST.sr.md) · **Slovenčina** · [Български](ISSUES_GOOD_FIRST.bg.md) · [Hrvatski](ISSUES_GOOD_FIRST.hr.md) · [Ελληνικά](ISSUES_GOOD_FIRST.el.md) · [ייִדיש](ISSUES_GOOD_FIRST.yi.md) · [Čeština](ISSUES_GOOD_FIRST.cs.md) · [Polski](ISSUES_GOOD_FIRST.pl.md) · [Հայերեն](ISSUES_GOOD_FIRST.hy.md) · [Русиньскый язык](ISSUES_GOOD_FIRST.rue.md) · [Shqip](ISSUES_GOOD_FIRST.sq.md) · [Македонски](ISSUES_GOOD_FIRST.mk.md) · [Esperanto](ISSUES_GOOD_FIRST.eo.md) · [Latina](ISSUES_GOOD_FIRST.la.md)

- [ ] Pridať kontrolu metadát PDF, ktorá funguje offline (slovník Info, XMP, producent, dátumy vytvorenia a úpravy, inkrementálne aktualizácie)
- [ ] Nahradiť bajtové skenovanie bloku Exif v HEIC a AVIF správnym vyhľadávaním položiek ISO BMFF (`iinf`, `iloc`) a pridať testy
- [ ] Pridať vyhľadávanie veku domény cez RDAP ako jasne označenú sieťovú kontrolu (deklarovať každého hostiteľa v deskriptore aj v `connect` a zdokumentovať, čo sa odosiela)
- [ ] Validovať podpisy C2PA pomocou Web Crypto (COSE_Sign1 a reťazec certifikátov), otestované na verejných vzorových súboroch c2pa-rs
- [ ] Pridať odkazy `geo:` a OpenStreetMap pre pozíciu GPS v zistení EXIF (otvárané iba po kliknutí používateľa)
- [ ] Vylepšiť mapu úrovne chýb: viac úrovní kvality a posuvník zosilnenia, s testami na vygenerovaných obrázkoch
- [ ] Pridať offline kontrolu metadát zvuku (ID3, značky MP4, komentáre Vorbis)
- [ ] Pridať pomocný nástroj, ktorý znovu zakóduje obrázok bez EXIF, XMP a IPTC, aby si používateľ mohol pred zverejnením uložiť čistú kópiu
- [ ] Skontrolovať strojovo napísané preklady rozhrania (fr, de, es, it, pt, hu) a opraviť to, čo by rodený hovoriaci nepovedal
- [ ] Preskúmať voliteľného, vlastnoručne hostovaného pomocníka, ktorý sleduje reťazce presmerovaní (webová stránka to nevie), a otvoriť issue s návrhom pred písaním kódu

Všetky ich vytvoríte na GitHube pomocou `scripts/create_issues.sh` (vyžaduje `gh` CLI).
