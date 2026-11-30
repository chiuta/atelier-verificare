# Issue-t e mira për të filluar

[English](ISSUES_GOOD_FIRST.md) · [Română](ISSUES_GOOD_FIRST.ro.md) · [Français](ISSUES_GOOD_FIRST.fr.md) · [Italiano](ISSUES_GOOD_FIRST.it.md) · [Español](ISSUES_GOOD_FIRST.es.md) · [Português](ISSUES_GOOD_FIRST.pt.md) · [Deutsch](ISSUES_GOOD_FIRST.de.md) · [Magyar](ISSUES_GOOD_FIRST.hu.md) · [Українська](ISSUES_GOOD_FIRST.uk.md) · [Romani čhib](ISSUES_GOOD_FIRST.rmy.md) · [Türkçe](ISSUES_GOOD_FIRST.tr.md) · [Qırımtatarca](ISSUES_GOOD_FIRST.crh.md) · [Русский](ISSUES_GOOD_FIRST.ru.md) · [Српски](ISSUES_GOOD_FIRST.sr.md) · [Slovenčina](ISSUES_GOOD_FIRST.sk.md) · [Български](ISSUES_GOOD_FIRST.bg.md) · [Hrvatski](ISSUES_GOOD_FIRST.hr.md) · [Ελληνικά](ISSUES_GOOD_FIRST.el.md) · [ייִדיש](ISSUES_GOOD_FIRST.yi.md) · [Čeština](ISSUES_GOOD_FIRST.cs.md) · [Polski](ISSUES_GOOD_FIRST.pl.md) · [Հայերեն](ISSUES_GOOD_FIRST.hy.md) · [Русиньскый язык](ISSUES_GOOD_FIRST.rue.md) · **Shqip** · [Македонски](ISSUES_GOOD_FIRST.mk.md) · [Esperanto](ISSUES_GOOD_FIRST.eo.md) · [Latina](ISSUES_GOOD_FIRST.la.md)

- [ ] Shtoni një kontroll metadatash PDF që funksionon offline (fjalori Info, XMP, producer, datat e krijimit dhe modifikimit, përditësimet inkrementale)
- [ ] Zëvendësoni skanimin e bajteve për bllokun Exif në HEIC dhe AVIF me një kërkim të duhur elementësh ISO BMFF (`iinf`, `iloc`) dhe shtoni teste
- [ ] Shtoni një kërkim të moshës së domenit me RDAP si kontroll rrjeti i etiketuar qartë (deklaroni çdo host në përshkrues dhe te `connect`, dhe dokumentoni çfarë dërgohet)
- [ ] Validoni nënshkrimet C2PA me Web Crypto (COSE_Sign1 dhe zinxhiri i certifikatave), të testuara kundrejt skedarëve shembull publikë të c2pa-rs
- [ ] Shtoni lidhje `geo:` dhe OpenStreetMap për pozicionin GPS në gjetjen EXIF (hapen vetëm kur përdoruesi klikon)
- [ ] Përmirësoni hartën e nivelit të gabimit: disa nivele cilësie dhe një rrëshqitës amplifikimi, me teste në imazhe të gjeneruara
- [ ] Shtoni një kontroll offline të metadatave audio (ID3, etiketat MP4, komentet Vorbis)
- [ ] Shtoni një ndihmës që e kodon përsëri një imazh pa EXIF, XMP dhe IPTC, që përdoruesi të ruajë një kopje të pastër përpara publikimit
- [ ] Rishikoni përkthimet e ndërfaqes të shkruara nga makina (fr, de, es, it, pt, hu) dhe korrigjoni çfarë nuk do ta thoshte një folës amtar
- [ ] Hulumtoni një ndihmës opt-in, i vetëstrehuar, që ndjek zinxhirët e ridrejtimeve (një faqe web nuk mundet) dhe hapni një issue me projektimin përpara se të shkruani kod

Krijojini të gjitha në GitHub me `scripts/create_issues.sh` (kërkon CLI `gh`).
