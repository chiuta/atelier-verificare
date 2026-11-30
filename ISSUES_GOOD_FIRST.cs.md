# Dobré první úkoly

[English](ISSUES_GOOD_FIRST.md) · [Română](ISSUES_GOOD_FIRST.ro.md) · [Français](ISSUES_GOOD_FIRST.fr.md) · [Italiano](ISSUES_GOOD_FIRST.it.md) · [Español](ISSUES_GOOD_FIRST.es.md) · [Português](ISSUES_GOOD_FIRST.pt.md) · [Deutsch](ISSUES_GOOD_FIRST.de.md) · [Magyar](ISSUES_GOOD_FIRST.hu.md) · [Українська](ISSUES_GOOD_FIRST.uk.md) · [Romani čhib](ISSUES_GOOD_FIRST.rmy.md) · [Türkçe](ISSUES_GOOD_FIRST.tr.md) · [Qırımtatarca](ISSUES_GOOD_FIRST.crh.md) · [Русский](ISSUES_GOOD_FIRST.ru.md) · [Српски](ISSUES_GOOD_FIRST.sr.md) · [Slovenčina](ISSUES_GOOD_FIRST.sk.md) · [Български](ISSUES_GOOD_FIRST.bg.md) · [Hrvatski](ISSUES_GOOD_FIRST.hr.md) · [Ελληνικά](ISSUES_GOOD_FIRST.el.md) · [ייִדיש](ISSUES_GOOD_FIRST.yi.md) · **Čeština** · [Polski](ISSUES_GOOD_FIRST.pl.md) · [Հայերեն](ISSUES_GOOD_FIRST.hy.md) · [Русиньскый язык](ISSUES_GOOD_FIRST.rue.md) · [Shqip](ISSUES_GOOD_FIRST.sq.md) · [Македонски](ISSUES_GOOD_FIRST.mk.md) · [Esperanto](ISSUES_GOOD_FIRST.eo.md) · [Latina](ISSUES_GOOD_FIRST.la.md)

- [ ] Přidat kontrolu metadat PDF, která funguje offline (slovník Info, XMP, producent, data vytvoření a úpravy, inkrementální aktualizace)
- [ ] Nahradit bajtové skenování bloku Exif v HEIC a AVIF řádným vyhledáním položek ISO BMFF (`iinf`, `iloc`) a přidat testy
- [ ] Přidat vyhledávání stáří domény přes RDAP jako jasně označenou síťovou kontrolu (každého hostitele deklarovat v deskriptoru i v `connect` a zdokumentovat, co se odesílá)
- [ ] Ověřovat podpisy C2PA pomocí Web Crypto (COSE_Sign1 a řetězec certifikátů), testováno proti veřejným vzorovým souborům c2pa-rs
- [ ] Přidat odkazy `geo:` a OpenStreetMap pro polohu GPS v zjištění EXIF (otevírané jen po kliknutí uživatele)
- [ ] Vylepšit mapu úrovně chyb: několik úrovní kvality a posuvník zesílení, s testy na generovaných obrázcích
- [ ] Přidat offline kontrolu metadat zvuku (ID3, značky MP4, komentáře Vorbis)
- [ ] Přidat pomocníka, který překóduje obrázek bez EXIF, XMP a IPTC, aby si uživatel mohl před zveřejněním uložit čistou kopii
- [ ] Zkontrolovat strojově psané překlady rozhraní (fr, de, es, it, pt, hu) a opravit, co by rodilý mluvčí neřekl
- [ ] Prozkoumat dobrovolného, vlastními silami hostovaného pomocníka, který sleduje řetězce přesměrování (webová stránka to neumí), a otevřít issue s návrhem před psaním kódu

Vytvořte je všechny na GitHubu pomocí `scripts/create_issues.sh` (vyžaduje CLI `gh`).
