# Atelier de verificare

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

Versioni: 0.2.1 · Përditësuar së fundi: 2026-11-22

🌐 https://atelier-verificare.chiuta.ro

> Një paketë verifikimi për gazetarët, me përparësi vendore: origjina e imazheve, metadatat, lidhjet dhe domenet.

Trade-free: pa gjurmim, pa reklama, pa llogari, funksionon pa internet.

## Gjendja

Alfa, i përdorshëm: njëmbëdhjetë kontrolle (nëntë pa internet, dy me kërkesë përmes rrjetit) funksionojnë në vetëm një `index.html` (hapeni pa internet, pa server). Një kontroll është një përshkrues në `data/checks/` plus një shtojcë në `checks/`; ajo që këto kontrolle nuk mund ta provojnë është renditur më poshtë.

## Çfarë bën

- Shtoni imazhe, video, lidhje, domene ose tekst të ngjitur (tërhiq e lësho, zgjedhës skedarësh, ngjitje) dhe ekzekutoni kontrollet për çdo element; asgjë nuk ngarkohet.
- Struktura e skedarit: lloji i vërtetë nga përmbajtja, mospërputhja me shtesën, përmasat, të dhënat e shtuara pas fundit të skedarit, vlerësimi i cilësisë JPEG, shkurtimi, dhe një SHA-256 që të mund të tregoni më vonë se kopja që analizuat është ajo që morët.
- Inspektori EXIF: kamera, lenta, softueri (dhe nëse emërton një redaktues imazhesh), datat dhe zona kohore, një ndryshim më i vonë se kapja, pozicioni GPS, miniatura e ngulitur dhe mospërputhjet e madhësisë, numrat serialë.
- Metadata të tjera të ngulitura: XMP (mjeti, historiku i redaktimit, burimi i deklaruar i IA-së), fushat e shtypit IPTC, komentet JPEG dhe fushat tekst të PNG që përputhen me daljen e gjeneratorëve të imazheve me IA.
- Content Credentials (C2PA): lexon manifestet (kush ka nënshkruar, me çfarë, cilat veprime, deklarimet e IA-së) në JPEG, PNG, WebP, MP4, MOV, HEIC dhe AVIF; i lexon, por nuk i vërteton nënshkrimet.
- Analizë e nivelit të gabimit për JPEG, me një hartë që mund ta ruani si PNG; metadata videoje (kontejneri, datat, vendndodhja e ruajtur, nënshkrimet e rikodimit); kuadro kyç të nxjerra në vend për kërkim të kundërt imazhesh.
- Anatomia e lidhjes (marifeti me `@`, shkronja të ngjashme, adresa IP, shkurtues, parametra gjurmimi) dhe higjiena e tekstit (karaktere të padukshme, kontrollet e drejtimit të tekstit, shkronja të ngjashme), pa hapur asgjë.
- Dy kontrolle opsionale përmes rrjetit, vetëm pasi të shënoni kutinë e pëlqimit dhe të shtypni butonin e tyre: një përmbledhje DNS nga dy zgjidhës publikë (dërgon emrin e domenit te `cloudflare-dns.com` dhe `dns.google`) dhe një kërkim në Internet Archive (dërgon adresën te `archive.org`). Lidhjet për të ruajtur ose parë kopjet e arkivuara janë lidhje të thjeshta që i hapni vetë.
- Një raport për gjithë rastin si Markdown, JSON ose shtyp/PDF, në gjuhën e ndërfaqes, me datën, SHA-256 e çdo skedari, çdo gjetje dhe kufijtë e metodës.
- Ndërfaqe në tetë gjuhë, tema e errët dhe e çelët, mbështetje për tastierën dhe lexuesin e ekranit, paraqitje për celular; pa gjurmim, pa llogari.
- Mund të instalohet si aplikacion dhe është i disponueshëm pa internet pas vizitës së parë kur shërbehet përmes HTTPS (një service worker e ruan vetë faqen; kontrollet opsionale përmes rrjetit të përshkruara më sipër janë të vetmet kërkesa që bën ndonjëherë faqja, dhe service worker nuk i prek kurrë). Kur hapet nga një skedar i shkarkuar, funksionon njëlloj, pa instalim.

## Si funksionon

- `node scripts/build.mjs` montron `index.html`-in e vetëm nga `src/`: `src/engine.mjs` (analizuesit dhe funksionet e pastra), `checks/*.js` (një shtojcë për çdo kontroll; API në `docs/check-api.md`), `data/checks/*.json` (përshkruesit e vlerësuar nga `schema.json`), `src/ui.js`, `src/app.css` dhe `src/i18n.mjs`; `--check` verifikon që faqja përputhet me burimet.
- Një kontroll kthen gjetje të koduara (`{code, level, args}`), kurrë fjali: ndërfaqja i shndërron në gjuhën e lexuesit, kështu që shtimi i një gjuhe ose rregullimi i një fjalie nuk i prek kurrë analizuesit.
- Skedarët lexohen në shfletues (File API) dhe nuk largohen kurrë nga pajisja. Në ruajtjen vendore të shfletuesit mbahen vetëm titulli i rastit dhe shënimet; elementët dhe rezultatet zhduken kur ringarkoni faqen.
- Content-Security-Policy lejon kërkesa rrjeti vetëm te hostet që deklarojnë përshkruesit (`archive.org`, `cloudflare-dns.com`, `dns.google`). Ndërfaqja shton portën e pëlqimit, pa kredenciale, pa referrer dhe një afat prej 10 s, dhe një shtojcë nuk mund të thërrasë vetë `fetch`.
- `npm test` ekzekuton analizuesit mbi mostra të gjeneruara (JPEG, PNG, WebP, MP4, WebM, depo C2PA), shtojcat me një rrjet dhe canvas të simuluar, përkthimet në të tetë gjuhët dhe kontratën përshkrues/CSP; testet e shfletuesit të hub-it ushtrojnë gjithë faqen. Zhvillimi kërkon Node.js 24 ose më të ri; vetë faqja kërkon vetëm një shfletues me ES2017.
- `manifest.webmanifest`, `sw.js` dhe ikonat prodhohen nga `node scripts/build.mjs` përmes kitit të përbashkët (`pwa` në `src/app.json`); `--check` i verifikon edhe ato, dhe `npm test` kontrollon që manifesti, versioni i service worker dhe CSP të përputhen me faqen.

## Çfarë nuk mund t'ju tregojë ky mjet

- Nuk mund të provojë se një imazh ose video është autentike. Mund të tregojë vetëm shenja që mbështesin ose kundërshtojnë një pretendim.
- Metadatat (EXIF, XMP, IPTC) hiqen, kopjohen ose falsifikohen lehtë. Mungesa e tyre thotë pak; prania e tyre është një gjurmë, jo provë. Rrjetet sociale dhe aplikacionet e mesazheve i heqin shumicën e tyre.
- Content Credentials (C2PA) lexohen, nuk vërtetohen: nënshkrimi, zinxhiri i certifikatave dhe hash-i i përmbajtjes nuk kontrollohen këtu. Për këtë përdorni një verifikues zyrtar.
- Analiza e nivelit të gabimit është një sugjerim: ndriçon edhe skajet e mprehta, zonat e ngopura dhe imazhet e ruajtura disa herë. Ekspertët e lexojnë së bashku me prova të tjera.
- Kontrolli i lidhjes funksionon vetëm mbi tekstin e adresës. Një faqe interneti nuk mund të ndjekë ridrejtimet, të lexojë certifikatat TLS ose të hapë faqen e synuar për ju, prandaj nuk mund të tregojë nëse një sajt është i besueshëm.
- Kërkimet DNS tregojnë çfarë përgjigjen tani dy zgjidhës publikë. Nuk japin datën e regjistrimit ose pronarin e një domeni.
- Kërkimi në Internet Archive tregon vetëm nëse ekziston një kopje dhe çfarë statusi kishte; mungesa e një kopjeje nuk provon asgjë.
- Zbulimi i imazheve të gjeneruara nga IA përmes metadatave gjen vetëm gjurmë të deklaruara ose të mbetura. Një skedar i pastër mund të jetë sintetik, dhe një skedar i shënuar mund të jetë një foto e vërtetë e redaktuar me një mjet IA.
- Ndërfaqja ekziston në tetë gjuhë; përkthimet janë shkruar me ndihmën e makinës dhe nuk janë shqyrtuar nga folës amtarë. Tekstet në rumanisht dhe anglisht janë referenca.

## Kontribuoni për 5 minuta

1. Bëni fork këtë depo.
2. Kopjoni `data/checks/example.json` te `data/checks/<id>.json` dhe redaktojeni (skema në `schema.json`), pastaj ekzekutoni `python scripts/validate.py`.
3. Shkruani `checks/<id>.js` (shihni `docs/check-api.md`): një modul ES që eksporton `async function run(input, ctx)` dhe kthen gjetje të koduara.
4. Shtoni tekstet për kontrollin dhe për çdo kod gjetjeje në të tetë gjuhët te `src/i18n.mjs`.
5. Shkruani teste te `test/`, ekzekutoni `npm test` dhe `node scripts/build.mjs`, dhe hapni një pull request.

## Detyra të mira për fillim

Shihni `ISSUES_GOOD_FIRST.md` për detyra të gatshme.

## Licenca

Kodi: MIT. Të dhënat e kontribuara: tregoni burimin; ato publikohen nën të njëjtën licencë, përveç nëse skedari thotë ndryshe.

## Mbështetje

Nëse ky projekt ju hyn në punë, mund të [më qerasni një kafe](https://buymeacoffee.com/echo.of.the.strings).

## Kontribuuesit

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

Shtoni veten me `@all-contributors please add @you for data` në pull request-in tuaj.
