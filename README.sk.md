# Atelier de verificare

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

Verzia: 0.2.1 · Posledná aktualizácia: 22. novembra 2026

🌐 https://atelier-verificare.chiuta.ro

> Súprava nástrojov na overovanie pre novinárov, ktorá funguje predovšetkým lokálne: pôvod obrázkov, metadáta, odkazy a domény.

Trade-free (bez obchodu): bez sledovania, bez reklám, bez účtov, funguje offline.

## Stav

Alfa, použiteľná: jedenásť kontrol (deväť offline, dve na požiadanie cez sieť) funguje v jedinom súbore `index.html` (otvorte ho offline, server nie je potrebný). Kontrola je deskriptor v `data/checks/` plus zásuvný modul v `checks/`; to, čo tieto kontroly nedokážu dokázať, je uvedené nižšie.

## Čo robí

- Pridávajte obrázky, videá, odkazy, domény alebo vložený text (presunutím, výberom súboru, vložením) a spúšťajte kontroly pre každú položku; nič sa nenahráva.
- Štruktúra súboru: skutočný typ podľa obsahu, nesúlad s príponou, rozmery, údaje pripojené za koncom súboru, odhad kvality JPEG, skrátenie a SHA-256, aby ste neskôr mohli preukázať, že kópia, ktorú ste analyzovali, je tá, ktorú ste dostali.
- Inšpektor EXIF: fotoaparát, objektív, softvér (a či uvádza editor obrázkov), dátumy a časové pásmo, úprava neskoršia ako zachytenie, poloha GPS, vložený náhľad a nesúlady veľkostí, sériové čísla.
- Ďalšie vložené metadáta: XMP (nástroj, história úprav, deklarovaný zdroj AI), tlačové polia IPTC, komentáre JPEG a textové polia PNG zodpovedajúce výstupu generátorov obrázkov s AI.
- Content Credentials (C2PA): číta manifesty (kto podpísal, čím, aké akcie, vyhlásenia o AI) v súboroch JPEG, PNG, WebP, MP4, MOV, HEIC a AVIF; číta ich, ale podpisy neoveruje.
- Analýza chybovej úrovne (error-level analysis) pre JPEG s mapou, ktorú môžete uložiť ako PNG; metadáta videa (kontajner, dátumy, uložená poloha, podpisy opätovného kódovania); kľúčové snímky extrahované lokálne na spätné vyhľadávanie obrázkov.
- Anatómia odkazu (trik so znakom `@`, podobne vyzerajúce písmená, adresy IP, skracovače, sledovacie parametre) a hygiena textu (neviditeľné znaky, ovládacie znaky smeru textu, podobne vyzerajúce písmená), bez otvárania čohokoľvek.
- Dve voliteľné sieťové kontroly, až keď zaškrtnete políčko súhlasu a stlačíte ich tlačidlo: súhrn DNS z dvoch verejných resolverov (odošle názov domény na `cloudflare-dns.com` a `dns.google`) a vyhľadanie v Internet Archive (odošle adresu na `archive.org`). Odkazy na uloženie alebo zobrazenie archivovaných kópií sú obyčajné odkazy, ktoré otvárate sami.
- Správa o celom prípade ako Markdown, JSON alebo na tlač/PDF, v jazyku rozhrania, s dátumom, SHA-256 každého súboru, každým zistením a obmedzeniami metódy.
- Rozhranie v ôsmich jazykoch, tmavá a svetlá téma, podpora klávesnice a čítačiek obrazovky, rozloženie pre mobily; bez sledovania, bez účtov.
- Inštalovateľná ako aplikácia a po prvej návšteve dostupná offline, keď sa poskytuje cez HTTPS (service worker uchováva samotnú stránku; voliteľné sieťové kontroly opísané vyššie sú jediné požiadavky, ktoré stránka kedy vykoná, a service worker sa ich nikdy nedotkne). Po otvorení zo stiahnutého súboru funguje rovnako, bez inštalácie.

## Ako to funguje

- `node scripts/build.mjs` zostaví jediný `index.html` zo `src/`: `src/engine.mjs` (parsery a čisté funkcie), `checks/*.js` (jeden zásuvný modul na kontrolu; API v `docs/check-api.md`), `data/checks/*.json` (deskriptory overené pomocou `schema.json`), `src/ui.js`, `src/app.css` a `src/i18n.mjs`; `--check` overí, že stránka zodpovedá zdrojom.
- Kontrola vracia kódované zistenia (`{code, level, args}`), nie vety: rozhranie ich prekladá do jazyka čitateľa, takže pridanie jazyka alebo oprava vety sa parserov nikdy nedotkne.
- Súbory sa čítajú v prehliadači (File API) a nikdy neopúšťajú zariadenie. V lokálnom úložisku prehliadača sa uchováva iba názov prípadu a poznámky; položky a výsledky zmiznú po opätovnom načítaní stránky.
- Content-Security-Policy povoľuje sieťové požiadavky iba na hostiteľov, ktorých deklarujú deskriptory (`archive.org`, `cloudflare-dns.com`, `dns.google`). Rozhranie pridáva bránu súhlasu, žiadne poverenia, žiadny referrer a časový limit 10 s; zásuvný modul nemôže volať `fetch` sám.
- `npm test` spúšťa parsery na generovaných testovacích dátach (JPEG, PNG, WebP, MP4, WebM, úložiská C2PA), zásuvné moduly so simulovanou sieťou a canvasom, preklady vo všetkých ôsmich jazykoch a zmluvu deskriptor/CSP; prehliadačové testy centra (hub) preverujú celú stránku. Vývoj vyžaduje Node.js 24 alebo novší; samotná stránka potrebuje iba prehliadač s podporou ES2017.
- `manifest.webmanifest`, `sw.js` a ikony vytvára `node scripts/build.mjs` prostredníctvom spoločnej súpravy (`pwa` v `src/app.json`); `--check` overuje aj ich a `npm test` kontroluje, že manifest, verzia service workera a CSP zodpovedajú stránke.

## Čo vám tento nástroj nepovie

- Nedokáže dokázať, že obrázok alebo video je autentické. Môže iba ukázať znaky, ktoré tvrdenie podporujú alebo mu odporujú.
- Metadáta (EXIF, XMP, IPTC) sa dajú ľahko odstrániť, skopírovať alebo sfalšovať. Ich absencia hovorí málo; ich prítomnosť je stopa, nie dôkaz. Sociálne siete a komunikačné aplikácie väčšinu z nich odstraňujú.
- Content Credentials (C2PA) sa čítajú, neoverujú sa: podpis, reťaz certifikátov a hash obsahu sa tu nekontrolujú. Na to použite oficiálny overovač.
- Analýza chybovej úrovne je len indícia: rozsvieti aj ostré hrany, nasýtené oblasti a obrázky uložené viackrát. Odborníci ju čítajú spolu s ďalšími dôkazmi.
- Kontrola odkazu pracuje iba s textom adresy. Webová stránka nemôže sledovať presmerovania, čítať certifikáty TLS ani za vás otvoriť cieľovú stránku, takže nemôže povedať, či je web dôveryhodný.
- Vyhľadávania DNS ukazujú, čo dva verejné resolvery odpovedajú práve teraz. Neposkytujú dátum registrácie ani vlastníka domény.
- Vyhľadanie v Internet Archive iba povie, či kópia existuje a aký mala stav; neexistencia kópie nedokazuje nič.
- Zisťovanie obrázkov vytvorených AI z metadát nájde iba deklarované alebo zostávajúce stopy. Čistý súbor môže byť napriek tomu syntetický a označený súbor môže byť skutočná fotografia upravená nástrojom AI.
- Rozhranie existuje v ôsmich jazykoch; preklady vznikli s pomocou stroja a rodení hovoriaci ich neskontrolovali. Rumunské a anglické texty sú referenčné.

## Prispejte za 5 minút

1. Vytvorte fork tohto repozitára.
2. Skopírujte `data/checks/example.json` do `data/checks/<id>.json` a upravte ho (schéma v `schema.json`), potom spustite `python scripts/validate.py`.
3. Napíšte `checks/<id>.js` (pozri `docs/check-api.md`): modul ES, ktorý exportuje `async function run(input, ctx)` a vracia kódované zistenia.
4. Pridajte texty pre kontrolu a pre každý kód zistenia vo všetkých ôsmich jazykoch do `src/i18n.mjs`.
5. Napíšte testy do `test/`, spustite `npm test` a `node scripts/build.mjs` a otvorte pull request.

## Dobré prvé úlohy

Hotové úlohy nájdete v `ISSUES_GOOD_FIRST.md`.

## Licencia

Kód: MIT. Prispievané dáta: uveďte ich zdroj; vydávajú sa pod rovnakou licenciou, pokiaľ súbor neuvádza inak.

## Podpora

Ak je tento projekt užitočný, môžete mi [kúpiť kávu](https://buymeacoffee.com/echo.of.the.strings).

## Prispievatelia

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

Pridajte sa napísaním `@all-contributors please add @you for data` do vášho pull requestu.
