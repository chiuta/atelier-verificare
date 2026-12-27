# Változásnapló

[English](CHANGELOG.md) · [Română](CHANGELOG.ro.md) · [Français](CHANGELOG.fr.md) · [Italiano](CHANGELOG.it.md) · [Español](CHANGELOG.es.md) · [Português](CHANGELOG.pt.md) · [Deutsch](CHANGELOG.de.md) · **Magyar**

Formátum: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) · [SemVer](https://semver.org/).

## [Kiadatlan]

## [0.3.1] - 2026-12-27

- fff-kit 1.8.5: a nagyítósáv már nem takar el vezérlőket; az importálás megszakítása és a szinkronizálás már nem veszít adatot.

## [0.3.0] - 2026-12-26

### Módosítva
- Automatikus frissítés v2: az „Új verzió érhető el” sáv a felület 8 nyelvén jelenik meg, az új verziót az oldal megnyitásakor és a fülre való visszatéréskor keresi, és az oldal bármely újbóli közzétételét észleli (nemcsak a magasabb verziószámot); az oldal csak a „Frissítés” után töltődik újra.
- fff-kit 1.8.3 (a hubból származó, újra beillesztett forrás): quality modul — a „Minőség és biztonság” párbeszédablak a `#/calitate` címen is megnyílik, az alkalmazás útválasztójának zavarása nélkül.

### Javítva
- A közzétett oldal nem indult el: a licenc szövegének a fő szkriptben való módosítása után az `index.html` nem készült újra, ezért a Content-Security-Policy SHA-256 lenyomata már nem egyezett a szkripttel, és a böngésző az egész alkalmazást blokkolta (a `node scripts/build.mjs --check` hibát jelzett). Az oldal a `src/` mappából újraépült; fej nélküli Chrome-ban ellenőrizve: nincs CSP-sértés, nincs konzolhiba.

### Biztonság
- CI: a munkafolyamat mostantól `permissions: contents: read` jogosultságot deklarál, hitelesítő adatok megőrzése nélkül végzi a checkoutot, és minden akciót teljes commit SHA-hoz rögzít.

## [0.2.1] - 2026-11-22

### Módosítva
- fff-kit 1.8.1: ha a böngésző blokkolja a tárolást vagy nincs tárolója (a `localStorage`/`sessionStorage` hibát dob vagy hiányzik), az oldal ideiglenes, memóriabeli tárolóval indul ahelyett, hogy leállna; az adatok az oldal bezárása után nem maradnak meg.
- fff-kit 1.8.1: a kis vezérlőket 44 px-re növelő segéd mostantól az oldal törzsének és a szülőelemnek a szélességét is méri, így a gombsor már nem lóghat ki a képernyőről (a csoport érintetlen marad, ha a növelés túl szélessé tenné).

## [0.2.0] - 2026-11-17

### Hozzáadva
- Tizenegy működő ellenőrzés: fájlszerkezet SHA-256-tal, EXIF-vizsgáló, egyéb beágyazott metaadatok (XMP, IPTC, PNG-szöveg), Content Credentials (C2PA) olvasó, hibaszint-elemzés JPEG-hez, videó-metaadatok, videó-kulcskockák, hivatkozások felépítése, szöveghigiénia, DNS-összefoglaló és Internet Archive-keresés (az utolsó kettő csak kérésre, hozzájárulás után).
- Közös ellenőrzési API (`docs/check-api.md`): kódolt, négyszintű megállapítások, ellenőrzésenként egy leíró és egy bővítmény, valamint szimulált hálózat és vászon a teszteléshez.
- Ügynézet: fájlok, hivatkozások, tartományok és szöveg hozzáadása húzással, fájlválasztóval vagy beillesztéssel; ellenőrzések tételenként vagy egyszerre; jelentés Markdown, JSON vagy nyomtatás/PDF formában a dátummal, minden SHA-256 értékkel és a korlátokkal; korlátokról és etikáról szóló szakasz (`docs/ethics.md`).
- Felület nyolc nyelven (nyelvenként 291 szöveg, azonos kulcsokra és helyőrzőkre ellenőrizve), sötét és világos téma, billentyűzet- és képernyőolvasó-támogatás, mobil elrendezés.
- A Content-Security-Policy pontosan azt a három gazdát sorolja fel, amelyet a hálózati ellenőrzések használnak (`connect` az `src/app.json` fájlban); a hálózati ellenőrzések kikapcsolva maradnak, amíg a felhasználó be nem jelöli a hozzájárulást.
- Tesztek: `node --test` az értelmezőkre, bővítményekre, fordításokra és a leíró/CSP szerződésre; böngészős tesztek a hubban (minden nyelv, akadálymentesség, ellenséges fájlok, szimulált hálózat).
- `src/`, `checks/` és `scripts/build.mjs`: az egyetlen `index.html` mostantól a forrásokból készül, és a `--check` ellenőrzi.
- Az ISSUES_GOOD_FIRST és a CODE_OF_CONDUCT lefordítva mind a nyolc nyelvre.
- README angolul, románul, franciául, olaszul, spanyolul, portugálul, németül és magyarul: állapot- és tervezett terjedelem-szakaszok (az `ISSUES_GOOD_FIRST.md` alapján).
- Telepíthető (PWA): a `manifest.webmanifest`, az `sw.js` és az ikonok a közös kitből (`fff-kit/pwa`) készülnek; az oldal az első HTTPS-látogatás után offline is működik.

### Módosítva
- A `data/checks/example.json` mostantól a sablonleíró, a `docs/examples/my-check.js` pedig a hozzá tartozó sablonbővítmény.
- A `schema.json`: az `input` elfogadja a `file`, `image`, `video`, `url`, `domain` és `text` értékeket (önállóan vagy listaként), a `network` pedig a nem offline ellenőrzés gazdáit sorolja fel.
- A `scripts/validate.py` azt is ellenőrzi, hogy minden leírónak megvan a bővítménye, az `id` egyezik a fájlnévvel, és minden hálózati gazda deklarálva van az `src/app.json` fájlban.
- A munkafolyamat Ubuntu 26.04 és Node.js 26 alatt fut, és a teszteket meg a build-ellenőrzést is futtatja.

## [0.1.0] - 2026-11-13

### Hozzáadva
- Kezdeti váz: szerkezet, adatséma vagy első példák, hozzájárulási útmutatók nyolc nyelven.
