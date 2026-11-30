# Καλές πρώτες εργασίες

[English](ISSUES_GOOD_FIRST.md) · [Română](ISSUES_GOOD_FIRST.ro.md) · [Français](ISSUES_GOOD_FIRST.fr.md) · [Italiano](ISSUES_GOOD_FIRST.it.md) · [Español](ISSUES_GOOD_FIRST.es.md) · [Português](ISSUES_GOOD_FIRST.pt.md) · [Deutsch](ISSUES_GOOD_FIRST.de.md) · [Magyar](ISSUES_GOOD_FIRST.hu.md) · [Українська](ISSUES_GOOD_FIRST.uk.md) · [Romani čhib](ISSUES_GOOD_FIRST.rmy.md) · [Türkçe](ISSUES_GOOD_FIRST.tr.md) · [Qırımtatarca](ISSUES_GOOD_FIRST.crh.md) · [Русский](ISSUES_GOOD_FIRST.ru.md) · [Српски](ISSUES_GOOD_FIRST.sr.md) · [Slovenčina](ISSUES_GOOD_FIRST.sk.md) · [Български](ISSUES_GOOD_FIRST.bg.md) · [Hrvatski](ISSUES_GOOD_FIRST.hr.md) · **Ελληνικά** · [ייִדיש](ISSUES_GOOD_FIRST.yi.md) · [Čeština](ISSUES_GOOD_FIRST.cs.md) · [Polski](ISSUES_GOOD_FIRST.pl.md) · [Հայերեն](ISSUES_GOOD_FIRST.hy.md) · [Русиньскый язык](ISSUES_GOOD_FIRST.rue.md) · [Shqip](ISSUES_GOOD_FIRST.sq.md) · [Македонски](ISSUES_GOOD_FIRST.mk.md) · [Esperanto](ISSUES_GOOD_FIRST.eo.md) · [Latina](ISSUES_GOOD_FIRST.la.md)

- [ ] Προσθήκη ελέγχου μεταδεδομένων PDF που λειτουργεί εκτός σύνδεσης (λεξικό Info, XMP, producer, ημερομηνίες δημιουργίας και τροποποίησης, σταδιακές ενημερώσεις)
- [ ] Αντικατάσταση της σάρωσης byte για το μπλοκ Exif σε HEIC και AVIF με κανονική αναζήτηση στοιχείων ISO BMFF (`iinf`, `iloc`) και προσθήκη δοκιμών
- [ ] Προσθήκη αναζήτησης ηλικίας domain μέσω RDAP ως σαφώς επισημασμένου ελέγχου δικτύου (δηλώστε κάθε host στον περιγραφέα και στο `connect`, και τεκμηριώστε τι αποστέλλεται)
- [ ] Επικύρωση υπογραφών C2PA με Web Crypto (COSE_Sign1 και αλυσίδα πιστοποιητικών), δοκιμασμένη με τα δημόσια δείγματα αρχείων του c2pa-rs
- [ ] Προσθήκη συνδέσμων `geo:` και OpenStreetMap για τη θέση GPS στο εύρημα EXIF (ανοίγουν μόνο όταν κάνει κλικ ο χρήστης)
- [ ] Βελτίωση του χάρτη επιπέδου σφάλματος: πολλαπλά επίπεδα ποιότητας και ρυθμιστικό ενίσχυσης, με δοκιμές σε παραγόμενες εικόνες
- [ ] Προσθήκη ελέγχου μεταδεδομένων ήχου εκτός σύνδεσης (ID3, ετικέτες MP4, σχόλια Vorbis)
- [ ] Προσθήκη βοηθητικού που επανακωδικοποιεί μια εικόνα χωρίς EXIF, XMP και IPTC ώστε ο χρήστης να αποθηκεύσει καθαρό αντίγραφο πριν από τη δημοσίευση
- [ ] Αναθεώρηση των μηχανικά γραμμένων μεταφράσεων της διεπαφής (fr, de, es, it, pt, hu) και διόρθωση όσων δεν θα έλεγε ένας φυσικός ομιλητής
- [ ] Διερεύνηση ενός προαιρετικού (opt-in), αυτο-φιλοξενούμενου βοηθητικού που ακολουθεί αλυσίδες ανακατευθύνσεων (μια ιστοσελίδα δεν μπορεί) και άνοιγμα issue με τον σχεδιασμό πριν γραφτεί κώδικας

Δημιουργήστε τα όλα στο GitHub με `scripts/create_issues.sh` (χρειάζεται το CLI `gh`).
