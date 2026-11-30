# Dobri prvi zadaci

[English](ISSUES_GOOD_FIRST.md) · [Română](ISSUES_GOOD_FIRST.ro.md) · [Français](ISSUES_GOOD_FIRST.fr.md) · [Italiano](ISSUES_GOOD_FIRST.it.md) · [Español](ISSUES_GOOD_FIRST.es.md) · [Português](ISSUES_GOOD_FIRST.pt.md) · [Deutsch](ISSUES_GOOD_FIRST.de.md) · [Magyar](ISSUES_GOOD_FIRST.hu.md) · [Українська](ISSUES_GOOD_FIRST.uk.md) · [Romani čhib](ISSUES_GOOD_FIRST.rmy.md) · [Türkçe](ISSUES_GOOD_FIRST.tr.md) · [Qırımtatarca](ISSUES_GOOD_FIRST.crh.md) · [Русский](ISSUES_GOOD_FIRST.ru.md) · [Српски](ISSUES_GOOD_FIRST.sr.md) · [Slovenčina](ISSUES_GOOD_FIRST.sk.md) · [Български](ISSUES_GOOD_FIRST.bg.md) · **Hrvatski** · [Ελληνικά](ISSUES_GOOD_FIRST.el.md) · [ייִדיש](ISSUES_GOOD_FIRST.yi.md) · [Čeština](ISSUES_GOOD_FIRST.cs.md) · [Polski](ISSUES_GOOD_FIRST.pl.md) · [Հայերեն](ISSUES_GOOD_FIRST.hy.md) · [Русиньскый язык](ISSUES_GOOD_FIRST.rue.md) · [Shqip](ISSUES_GOOD_FIRST.sq.md) · [Македонски](ISSUES_GOOD_FIRST.mk.md) · [Esperanto](ISSUES_GOOD_FIRST.eo.md) · [Latina](ISSUES_GOOD_FIRST.la.md)

- [ ] Dodati provjeru metapodataka PDF‑a koja radi izvanmrežno (rječnik Info, XMP, proizvođač, datumi stvaranja i izmjene, inkrementalna ažuriranja)
- [ ] Zamijeniti skeniranje bajtova za Exif blok u HEIC i AVIF pravim traženjem stavki u ISO BMFF‑u (`iinf`, `iloc`) i dodati testove
- [ ] Dodati RDAP pretragu starosti domene kao jasno označenu mrežnu provjeru (deklarirati svaki poslužitelj u deskriptoru i u `connect` te dokumentirati što se šalje)
- [ ] Validirati C2PA potpise pomoću Web Crypto (COSE_Sign1 i lanac certifikata), testirano na javnim uzorcima datoteka c2pa-rs
- [ ] Dodati `geo:` i OpenStreetMap poveznice za GPS položaj u EXIF nalazu (otvaraju se samo kad korisnik klikne)
- [ ] Poboljšati kartu razine pogreške: više razina kvalitete i klizač pojačanja, s testovima na generiranim slikama
- [ ] Dodati izvanmrežnu provjeru metapodataka zvuka (ID3, MP4 oznake, Vorbis komentari)
- [ ] Dodati pomoćnik koji ponovno kodira sliku bez EXIF‑a, XMP‑a i IPTC‑a kako bi korisnik mogao spremiti čistu kopiju prije objave
- [ ] Pregledati strojno napisane prijevode sučelja (fr, de, es, it, pt, hu) i ispraviti ono što izvorni govornik ne bi rekao
- [ ] Istražiti neobvezni, samostalno hostirani pomoćnik koji prati lance preusmjeravanja (web stranica to ne može) i otvoriti issue s dizajnom prije pisanja kôda

Izradite ih sve na GitHubu pomoću `scripts/create_issues.sh` (treba CLI `gh`).
