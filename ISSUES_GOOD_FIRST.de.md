# Gute erste Aufgaben

[English](ISSUES_GOOD_FIRST.md) · [Română](ISSUES_GOOD_FIRST.ro.md) · [Français](ISSUES_GOOD_FIRST.fr.md) · [Italiano](ISSUES_GOOD_FIRST.it.md) · [Español](ISSUES_GOOD_FIRST.es.md) · [Português](ISSUES_GOOD_FIRST.pt.md) · **Deutsch** · [Magyar](ISSUES_GOOD_FIRST.hu.md) · [Українська](ISSUES_GOOD_FIRST.uk.md) · [Romani čhib](ISSUES_GOOD_FIRST.rmy.md) · [Türkçe](ISSUES_GOOD_FIRST.tr.md) · [Qırımtatarca](ISSUES_GOOD_FIRST.crh.md) · [Русский](ISSUES_GOOD_FIRST.ru.md) · [Српски](ISSUES_GOOD_FIRST.sr.md) · [Slovenčina](ISSUES_GOOD_FIRST.sk.md) · [Български](ISSUES_GOOD_FIRST.bg.md) · [Hrvatski](ISSUES_GOOD_FIRST.hr.md) · [Ελληνικά](ISSUES_GOOD_FIRST.el.md) · [ייִדיש](ISSUES_GOOD_FIRST.yi.md) · [Čeština](ISSUES_GOOD_FIRST.cs.md) · [Polski](ISSUES_GOOD_FIRST.pl.md) · [Հայերեն](ISSUES_GOOD_FIRST.hy.md) · [Русиньскый язык](ISSUES_GOOD_FIRST.rue.md) · [Shqip](ISSUES_GOOD_FIRST.sq.md) · [Македонски](ISSUES_GOOD_FIRST.mk.md) · [Esperanto](ISSUES_GOOD_FIRST.eo.md) · [Latina](ISSUES_GOOD_FIRST.la.md)

- [ ] Eine PDF-Metadatenprüfung ergänzen, die offline funktioniert (Info-Dictionary, XMP, Producer, Erstellungs- und Änderungsdaten, inkrementelle Updates)
- [ ] Das Byte-Scannen nach dem Exif-Block in HEIC und AVIF durch eine richtige ISO-BMFF-Item-Suche (`iinf`, `iloc`) ersetzen und Tests ergänzen
- [ ] Eine RDAP-Abfrage des Domainalters als klar gekennzeichnete Netzprüfung ergänzen (jeden Host im Descriptor und in `connect` deklarieren und dokumentieren, was gesendet wird)
- [ ] C2PA-Signaturen mit Web Crypto validieren (COSE_Sign1 und Zertifikatskette), getestet an den öffentlichen Beispieldateien von c2pa-rs
- [ ] `geo:`- und OpenStreetMap-Links für die GPS-Position im EXIF-Befund ergänzen (nur per Klick der Nutzerin oder des Nutzers geöffnet)
- [ ] Die Fehlerniveau-Karte verbessern: mehrere Qualitätsstufen und ein Verstärkungsregler, mit Tests an erzeugten Bildern
- [ ] Eine Offline-Prüfung für Audio-Metadaten ergänzen (ID3, MP4-Tags, Vorbis-Kommentare)
- [ ] Ein Hilfsmittel ergänzen, das ein Bild ohne EXIF, XMP und IPTC neu kodiert, damit man vor dem Veröffentlichen eine saubere Kopie speichern kann
- [ ] Die maschinell geschriebenen Übersetzungen der Oberfläche (fr, de, es, it, pt, hu) prüfen und korrigieren, was Muttersprachler nicht sagen würden
- [ ] Ein optionales, selbst gehostetes Hilfsmittel erforschen, das Weiterleitungsketten verfolgt (eine Webseite kann das nicht), und vor dem Programmieren ein Issue mit dem Entwurf eröffnen

Lege sie alle auf GitHub mit `scripts/create_issues.sh` an (benötigt die `gh`-CLI).
