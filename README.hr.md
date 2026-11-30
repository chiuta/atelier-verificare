# Atelier de verificare

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

Verzija: 0.2.1 · Zadnje ažuriranje: 22. studenoga 2026.

🌐 https://atelier-verificare.chiuta.ro

> Alati za provjeru za novinare, koji rade ponajprije lokalno: podrijetlo slika, metapodaci, poveznice i domene.

Trade-free (bez trgovine): bez praćenja, bez oglasa, bez računa, radi izvan mreže.

## Stanje

Alfa, upotrebljiva: jedanaest provjera (devet izvan mreže, dvije na zahtjev putem mreže) radi u jednoj datoteci `index.html` (otvorite je izvan mreže, poslužitelj nije potreban). Provjera je deskriptor u `data/checks/` plus dodatak u `checks/`; ono što ove provjere ne mogu dokazati navedeno je u nastavku.

## Što radi

- Dodajte slike, videozapise, poveznice, domene ili zalijepljeni tekst (povlačenjem i ispuštanjem, odabirom datoteke, lijepljenjem) i pokrenite provjere za svaku stavku; ništa se ne šalje na poslužitelj.
- Struktura datoteke: stvarna vrsta prema sadržaju, nepodudaranje s nastavkom, dimenzije, podaci dodani nakon kraja datoteke, procjena kvalitete JPEG-a, skraćivanje i SHA-256 kako biste kasnije mogli pokazati da je kopija koju ste analizirali ona koju ste primili.
- EXIF inspektor: kamera, objektiv, softver (i navodi li uređivač slika), datumi i vremenska zona, izmjena nakon snimanja, GPS položaj, ugrađena minijatura i nepodudaranja veličina, serijski brojevi.
- Ostali ugrađeni metapodaci: XMP (alat, povijest uređivanja, deklarirani izvor umjetne inteligencije), IPTC polja za tisak, JPEG komentari i PNG tekstualna polja koja odgovaraju izlazu generatora slika temeljenih na umjetnoj inteligenciji.
- Content Credentials (C2PA): čita manifeste (tko je potpisao, čime, koje radnje, izjave o umjetnoj inteligenciji) u datotekama JPEG, PNG, WebP, MP4, MOV, HEIC i AVIF; čita ih, ali ne potvrđuje potpise.
- Analiza razine pogreške (error-level analysis) za JPEG, s kartom koju možete spremiti kao PNG; metapodaci videa (spremnik, datumi, pohranjena lokacija, potpisi ponovnog kodiranja); ključni okviri izdvojeni lokalno za obrnuto pretraživanje slika.
- Anatomija poveznice (trik sa znakom `@`, slova slična po izgledu, IP adrese, skraćivači, parametri praćenja) i higijena teksta (nevidljivi znakovi, kontrole smjera teksta, slova slična po izgledu), bez otvaranja ičega.
- Dvije neobvezne mrežne provjere, tek nakon što označite okvir za privolu i pritisnete njihov gumb: DNS sažetak od dva javna razrješivača (šalje naziv domene na `cloudflare-dns.com` i `dns.google`) i upit prema Internet Archiveu (šalje adresu na `archive.org`). Poveznice za spremanje ili pregled arhiviranih kopija obične su poveznice koje sami otvarate.
- Izvješće za cijeli slučaj kao Markdown, JSON ili za ispis/PDF, na jeziku sučelja, s datumom, SHA-256 svake datoteke, svakim nalazom i ograničenjima metode.
- Sučelje na osam jezika, tamna i svijetla tema, podrška za tipkovnicu i čitače zaslona, raspored za mobilne uređaje; bez praćenja, bez računa.
- Može se instalirati kao aplikacija i dostupna je izvan mreže nakon prvog posjeta kad se poslužuje putem HTTPS-a (service worker čuva samu stranicu; neobvezne mrežne provjere opisane gore jedini su zahtjevi koje stranica ikad šalje, a service worker ih nikad ne dira). Otvorena iz preuzete datoteke radi jednako, bez instalacije.

## Kako radi

- `node scripts/build.mjs` sastavlja jedinstveni `index.html` iz `src/`: `src/engine.mjs` (parseri i čiste funkcije), `checks/*.js` (jedan dodatak po provjeri; API u `docs/check-api.md`), `data/checks/*.json` (deskriptori provjereni pomoću `schema.json`), `src/ui.js`, `src/app.css` i `src/i18n.mjs`; `--check` provjerava odgovara li stranica izvorima.
- Provjera vraća kodirane nalaze (`{code, level, args}`), a ne rečenice: sučelje ih prevodi na jezik čitatelja, pa dodavanje jezika ili ispravljanje rečenice nikad ne dira parsere.
- Datoteke se čitaju u pregledniku (File API) i nikad ne napuštaju uređaj. U lokalnoj pohrani preglednika čuvaju se samo naslov slučaja i bilješke; stavke i rezultati nestaju kad ponovno učitate stranicu.
- Content-Security-Policy dopušta mrežne zahtjeve samo prema domaćinima koje deklariraju deskriptori (`archive.org`, `cloudflare-dns.com`, `dns.google`). Sučelje dodaje vrata privole, bez vjerodajnica, bez referrera i vremensko ograničenje od 10 s; dodatak ne može sam pozvati `fetch`.
- `npm test` pokreće parsere na generiranim testnim podacima (JPEG, PNG, WebP, MP4, WebM, C2PA pohrane), dodatke sa simuliranom mrežom i canvasom, prijevode na svih osam jezika i ugovor deskriptor/CSP; preglednički testovi središta (hub) provjeravaju cijelu stranicu. Razvoj zahtijeva Node.js 24 ili noviji; samoj stranici treba samo preglednik s podrškom za ES2017.
- `manifest.webmanifest`, `sw.js` i ikone proizvodi `node scripts/build.mjs` putem zajedničkog kompleta (`pwa` u `src/app.json`); `--check` provjerava i njih, a `npm test` provjerava podudaraju li se manifest, verzija service workera i CSP sa stranicom.

## Što vam ovaj alat ne može reći

- Ne može dokazati da je slika ili videozapis autentičan. Može samo pokazati znakove koji podupiru ili proturječe tvrdnji.
- Metapodatke (EXIF, XMP, IPTC) lako je ukloniti, kopirati ili krivotvoriti. Njihova odsutnost govori malo; njihova prisutnost trag je, a ne dokaz. Društvene mreže i aplikacije za poruke uklanjaju većinu njih.
- Content Credentials (C2PA) se čitaju, a ne potvrđuju: potpis, lanac certifikata i hash sadržaja ovdje se ne provjeravaju. Za to koristite službeni verifikator.
- Analiza razine pogreške samo je naznaka: osvijetlit će i oštre rubove, zasićena područja i slike spremljene više puta. Stručnjaci je čitaju zajedno s drugim dokazima.
- Provjera poveznice radi samo na tekstu adrese. Web-stranica ne može pratiti preusmjeravanja, čitati TLS certifikate ni umjesto vas otvoriti ciljnu stranicu, pa ne može reći je li web-mjesto pouzdano.
- DNS upiti pokazuju što dva javna razrješivača sada odgovaraju. Ne daju datum registracije ni vlasnika domene.
- Upit prema Internet Archiveu samo govori postoji li kopija i kakav je status imala; izostanak kopije ne dokazuje ništa.
- Otkrivanje slika stvorenih umjetnom inteligencijom iz metapodataka nalazi samo deklarirane ili zaostale tragove. Čista datoteka i dalje može biti sintetička, a označena datoteka može biti prava fotografija uređena alatom umjetne inteligencije.
- Sučelje postoji na osam jezika; prijevodi su napisani uz pomoć stroja i nisu ih pregledali izvorni govornici. Rumunjski i engleski tekstovi mjerodavni su.

## Doprinesite za 5 minuta

1. Napravite fork ovog repozitorija.
2. Kopirajte `data/checks/example.json` u `data/checks/<id>.json` i uredite ga (shema je u `schema.json`), zatim pokrenite `python scripts/validate.py`.
3. Napišite `checks/<id>.js` (vidi `docs/check-api.md`): ES modul koji izvozi `async function run(input, ctx)` i vraća kodirane nalaze.
4. Dodajte tekstove za provjeru i za svaki kod nalaza na svih osam jezika u `src/i18n.mjs`.
5. Napišite testove u `test/`, pokrenite `npm test` i `node scripts/build.mjs` te otvorite pull request.

## Dobri prvi zadaci

Gotove zadatke pogledajte u `ISSUES_GOOD_FIRST.md`.

## Licenca

Kod: MIT. Doprineseni podaci: navedite njihov izvor; objavljuju se pod istom licencom osim ako datoteka ne kaže drugačije.

## Podrška

Ako je ovaj projekt koristan, možete [mi kupiti kavu](https://buymeacoffee.com/echo.of.the.strings).

## Doprinositelji

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

Dodajte se tako da u svoj pull request napišete `@all-contributors please add @you for data`.
