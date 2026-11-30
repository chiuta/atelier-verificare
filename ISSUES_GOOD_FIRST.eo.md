# Bonaj unuaj problemoj

[English](ISSUES_GOOD_FIRST.md) · [Română](ISSUES_GOOD_FIRST.ro.md) · [Français](ISSUES_GOOD_FIRST.fr.md) · [Italiano](ISSUES_GOOD_FIRST.it.md) · [Español](ISSUES_GOOD_FIRST.es.md) · [Português](ISSUES_GOOD_FIRST.pt.md) · [Deutsch](ISSUES_GOOD_FIRST.de.md) · [Magyar](ISSUES_GOOD_FIRST.hu.md) · [Українська](ISSUES_GOOD_FIRST.uk.md) · [Romani čhib](ISSUES_GOOD_FIRST.rmy.md) · [Türkçe](ISSUES_GOOD_FIRST.tr.md) · [Qırımtatarca](ISSUES_GOOD_FIRST.crh.md) · [Русский](ISSUES_GOOD_FIRST.ru.md) · [Српски](ISSUES_GOOD_FIRST.sr.md) · [Slovenčina](ISSUES_GOOD_FIRST.sk.md) · [Български](ISSUES_GOOD_FIRST.bg.md) · [Hrvatski](ISSUES_GOOD_FIRST.hr.md) · [Ελληνικά](ISSUES_GOOD_FIRST.el.md) · [ייִדיש](ISSUES_GOOD_FIRST.yi.md) · [Čeština](ISSUES_GOOD_FIRST.cs.md) · [Polski](ISSUES_GOOD_FIRST.pl.md) · [Հայերեն](ISSUES_GOOD_FIRST.hy.md) · [Русиньскый язык](ISSUES_GOOD_FIRST.rue.md) · [Shqip](ISSUES_GOOD_FIRST.sq.md) · [Македонски](ISSUES_GOOD_FIRST.mk.md) · **Esperanto** · [Latina](ISSUES_GOOD_FIRST.la.md)

- [ ] Aldoni senretan kontrolon de PDF-metadatumoj (vortaro Info, XMP, produktanto, datoj de kreo kaj modifo, pliiĝaj ĝisdatigoj)
- [ ] Anstataŭigi la bajtan skanadon de la Exif-bloko en HEIC kaj AVIF per ĝusta serĉo de ISO BMFF-eroj (`iinf`, `iloc`) kaj aldoni testojn
- [ ] Aldoni serĉon de domajna aĝo per RDAP kiel klare etikedita reta kontrolo (deklaru ĉiun gastiganton en la priskribilo kaj en `connect`, kaj dokumentu, kio estas sendata)
- [ ] Validigi C2PA-subskribojn per Web Crypto (COSE_Sign1 kaj la atestila ĉeno), testite kontraŭ la publikaj specimenaj dosieroj de c2pa-rs
- [ ] Aldoni ligilojn `geo:` kaj OpenStreetMap por la GPS-pozicio en la EXIF-trovaĵo (malfermataj nur kiam la uzanto klakas)
- [ ] Plibonigi la mapon de erara nivelo: pluraj kvalitaj niveloj kaj amplifa glitilo, kun testoj sur generitaj bildoj
- [ ] Aldoni senretan kontrolon de aŭdaj metadatumoj (ID3, MP4-etikedoj, Vorbis-komentoj)
- [ ] Aldoni helpilon, kiu rekodas bildon sen EXIF, XMP kaj IPTC, por ke la uzanto povu konservi puran kopion antaŭ publikigo
- [ ] Revizii la maŝine skribitajn tradukojn de la interfaco (fr, de, es, it, pt, hu) kaj korekti tion, kion denaska parolanto ne dirus
- [ ] Esplori laŭvolan, memgastigatan helpilon, kiu sekvas ĉenojn de alidirektoj (retpaĝo ne povas) kaj malfermi problemon kun la dezajno antaŭ ol skribi kodon

Kreu ilin ĉiujn en GitHub per `scripts/create_issues.sh` (bezonas la `gh` CLI).
