# Atelier de verificare

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

Verze: 0.2.1 · Poslední aktualizace: 22. listopadu 2026

🌐 https://atelier-verificare.chiuta.ro

> Sada ověřovacích nástrojů pro novináře, která funguje především lokálně: původ obrázků, metadata, odkazy a domény.

Trade-free (bez obchodu): bez sledování, bez reklam, bez účtů, funguje offline.

## Stav

Alfa, použitelná: jedenáct kontrol (devět offline, dvě na požádání přes síť) funguje v jediném souboru `index.html` (otevřete jej offline, server není potřeba). Kontrola je deskriptor v `data/checks/` plus zásuvný modul v `checks/`; co tyto kontroly nedokážou prokázat, je uvedeno níže.

## Co dělá

- Přidávejte obrázky, videa, odkazy, domény nebo vložený text (přetažením, výběrem souboru, vložením) a spouštějte kontroly u každé položky; nic se nenahrává.
- Struktura souboru: skutečný typ podle obsahu, nesoulad s příponou, rozměry, data připojená za koncem souboru, odhad kvality JPEG, zkrácení a SHA-256, abyste později mohli doložit, že kopie, kterou jste analyzovali, je ta, kterou jste obdrželi.
- Inspektor EXIF: fotoaparát, objektiv, software (a zda uvádí editor obrázků), data a časové pásmo, úprava pozdější než pořízení, poloha GPS, vložený náhled a nesoulady velikostí, sériová čísla.
- Další vložená metadata: XMP (nástroj, historie úprav, deklarovaný zdroj AI), tiskové pole IPTC, komentáře JPEG a textová pole PNG odpovídající výstupu generátorů obrázků s AI.
- Content Credentials (C2PA): čte manifesty (kdo podepsal, čím, jaké akce, prohlášení o AI) v souborech JPEG, PNG, WebP, MP4, MOV, HEIC a AVIF; čte je, ale podpisy neověřuje.
- Analýza chybové úrovně (error-level analysis) pro JPEG s mapou, kterou můžete uložit jako PNG; metadata videa (kontejner, data, uložená poloha, podpisy překódování); klíčové snímky extrahované lokálně pro zpětné vyhledávání obrázků.
- Anatomie odkazu (trik se znakem `@`, podobně vypadající písmena, adresy IP, zkracovače, sledovací parametry) a hygiena textu (neviditelné znaky, řídicí znaky směru textu, podobně vypadající písmena), bez otevírání čehokoli.
- Dvě volitelné síťové kontroly, teprve až zaškrtnete políčko souhlasu a stisknete jejich tlačítko: souhrn DNS od dvou veřejných resolverů (odešle název domény na `cloudflare-dns.com` a `dns.google`) a vyhledání v Internet Archive (odešle adresu na `archive.org`). Odkazy pro uložení nebo zobrazení archivovaných kopií jsou obyčejné odkazy, které otevíráte sami.
- Zpráva o celém případu jako Markdown, JSON nebo pro tisk/PDF, v jazyce rozhraní, s datem, SHA-256 každého souboru, každým zjištěním a omezeními metody.
- Rozhraní v osmi jazycích, tmavý a světlý motiv, podpora klávesnice a čteček obrazovky, rozvržení pro mobily; bez sledování, bez účtů.
- Instalovatelná jako aplikace a po první návštěvě dostupná offline, je-li poskytována přes HTTPS (service worker uchovává samotnou stránku; volitelné síťové kontroly popsané výše jsou jediné požadavky, které stránka kdy odešle, a service worker se jich nikdy nedotkne). Po otevření ze staženého souboru funguje stejně, bez instalace.

## Jak to funguje

- `node scripts/build.mjs` sestaví jediný `index.html` ze `src/`: `src/engine.mjs` (parsery a čisté funkce), `checks/*.js` (jeden zásuvný modul na kontrolu; API v `docs/check-api.md`), `data/checks/*.json` (deskriptory ověřené pomocí `schema.json`), `src/ui.js`, `src/app.css` a `src/i18n.mjs`; `--check` ověří, že stránka odpovídá zdrojům.
- Kontrola vrací kódovaná zjištění (`{code, level, args}`), nikoli věty: rozhraní je překládá do jazyka čtenáře, takže přidání jazyka nebo oprava věty se parserů nikdy nedotkne.
- Soubory se čtou v prohlížeči (File API) a nikdy neopouštějí zařízení. V místním úložišti prohlížeče se uchovává jen název případu a poznámky; položky a výsledky zmizí po opětovném načtení stránky.
- Content-Security-Policy povoluje síťové požadavky jen na hostitele, které deklarují deskriptory (`archive.org`, `cloudflare-dns.com`, `dns.google`). Rozhraní přidává bránu souhlasu, žádné přihlašovací údaje, žádný referrer a časový limit 10 s; zásuvný modul nemůže volat `fetch` sám.
- `npm test` spouští parsery na generovaných testovacích datech (JPEG, PNG, WebP, MP4, WebM, úložiště C2PA), zásuvné moduly se simulovanou sítí a canvasem, překlady ve všech osmi jazycích a smlouvu deskriptor/CSP; prohlížečové testy centra (hub) prověřují celou stránku. Vývoj vyžaduje Node.js 24 nebo novější; samotná stránka potřebuje jen prohlížeč s podporou ES2017.
- `manifest.webmanifest`, `sw.js` a ikony vytváří `node scripts/build.mjs` prostřednictvím společné sady (`pwa` v `src/app.json`); `--check` ověřuje i je a `npm test` kontroluje, že manifest, verze service workeru a CSP odpovídají stránce.

## Co vám tento nástroj neřekne

- Nemůže dokázat, že obrázek nebo video je autentické. Může jen ukázat známky, které tvrzení podporují nebo mu odporují.
- Metadata (EXIF, XMP, IPTC) lze snadno odstranit, zkopírovat nebo zfalšovat. Jejich absence vypovídá málo; jejich přítomnost je stopa, ne důkaz. Sociální sítě a komunikační aplikace většinu z nich odstraňují.
- Content Credentials (C2PA) se čtou, neověřují se: podpis, řetězec certifikátů a hash obsahu se zde nekontrolují. K tomu použijte oficiální ověřovač.
- Analýza chybové úrovně je jen nápověda: rozsvítí i ostré hrany, sytě zbarvené oblasti a obrázky uložené vícekrát. Odborníci ji čtou spolu s dalšími důkazy.
- Kontrola odkazu pracuje jen s textem adresy. Webová stránka nemůže sledovat přesměrování, číst certifikáty TLS ani za vás otevřít cílovou stránku, takže nemůže říci, zda je web důvěryhodný.
- Dotazy DNS ukazují, co dva veřejné resolvery odpovídají právě teď. Nedávají datum registrace ani vlastníka domény.
- Vyhledání v Internet Archive pouze říká, zda kopie existuje a jaký měla stav; neexistence kopie nic nedokazuje.
- Zjišťování obrázků vytvořených AI z metadat najde jen deklarované nebo zbylé stopy. Čistý soubor může být přesto syntetický a označený soubor může být skutečná fotografie upravená nástrojem AI.
- Rozhraní existuje v osmi jazycích; překlady vznikly s pomocí stroje a rodilí mluvčí je nezkontrolovali. Rumunské a anglické texty jsou referenční.

## Přispějte za 5 minut

1. Vytvořte fork tohoto repozitáře.
2. Zkopírujte `data/checks/example.json` do `data/checks/<id>.json` a upravte jej (schéma v `schema.json`), poté spusťte `python scripts/validate.py`.
3. Napište `checks/<id>.js` (viz `docs/check-api.md`): modul ES, který exportuje `async function run(input, ctx)` a vrací kódovaná zjištění.
4. Přidejte texty pro kontrolu a pro každý kód zjištění ve všech osmi jazycích do `src/i18n.mjs`.
5. Napište testy do `test/`, spusťte `npm test` a `node scripts/build.mjs` a otevřete pull request.

## Dobré první úkoly

Hotové úkoly najdete v `ISSUES_GOOD_FIRST.md`.

## Licence

Kód: MIT. Přispívaná data: uveďte jejich zdroj; vydávají se pod stejnou licencí, pokud soubor neuvádí jinak.

## Podpora

Pokud je tento projekt užitečný, můžete mi [koupit kávu](https://buymeacoffee.com/echo.of.the.strings).

## Přispěvatelé

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

Přidejte se napsáním `@all-contributors please add @you for data` do svého pull requestu.
