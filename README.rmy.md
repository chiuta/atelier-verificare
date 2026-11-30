# Atelier de verificare

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

Versia: 0.2.1 · Ultimo nevkeribe: 22.11.2026

🌐 https://atelier-verificare.chiuta.ro

> Jekh lokalo kutia le instrumentenqi pala verificipe le jurnalistenqe: andar kai si o imaji, o metadati, o linkuri taj o domenuri.

Trade-free: bi kontrolosko, bi reklamaqo, bi kontonqo, kerel buti offline.

## Statusi

Alfa, te del te si xasnisardo: deshujekh verificipa (nou offline, duj pe mangipe pe rjeta) kerena buti ando jekh `index.html` (putrav les offline, bi serveri). Jekh verificipe si jekh deskriptori ando `data/checks/` taj jekh plugin ando `checks/`; so na šaj te dokazinen kadala verificipa, si ramome tele.

## So kerel

- Thov imaji, videoura, linkuri, domenuri vaj kopirimo teksto (xuzav taj čhuv, alosarav file, lipčav) taj lav e verificipa pe sakoneste; ni jekh sityi na ankalel.
- Struktura le file-oski: o čačo tipo andar o kotor, na-ašaripe le extensiasa, o mištipa, e datenca čhide palal o agor le file-oro, o prețuipe le JPEG kvalitatosko, o čhindipe, taj jekh SHA-256 te šaj palal te sikaves hoj e kopija so analizirinjan si e kopija so lijan.
- EXIF inspektori: kamera, lenta, softveri (taj te phenel jekh editori imajenqo), e datumi taj e ora-zona, jekh nevkeribe palal e fotografia, GPS pozicia, e thodi miniatura taj o na-ašaripe le mištipenqo, o serialo numera.
- Aver metadati andre: XMP (instrumenti, e istoria le editipenqi, phendo AI-o izvori), IPTC pressqe nivelurja, JPEG komentarurja taj PNG teksto pole so ašaren e anklimasa le AI imajenqe generatorenqere.
- Content Credentials (C2PA): genavel e manifesturi (ko lija, e so, save aktsiji, AI phende) ando JPEG, PNG, WebP, MP4, MOV, HEIC taj AVIF; genavel len, ali na verificirinel e semnaturi.
- Analiza le greshalo nivelosko pe JPEG, e kartasa so šaj te rakhes sar PNG; video metadati (kontejneri, datumi, rakhlo than, e semnaturi le nevo kodimasqe); e ključa frejmi anklistarde lokalo pe peske pala o palal-imaji rodipe.
- E anatomia le linkuresqi (o `@` trik, o letre so ašaren, IP adresi, skurtitorja, o parametri le dikhipaske) taj e higiena le tekstosqi (na-dikhle semnuri, kontrolurja le direktsijaqe le tekstosqe, o letre so ašaren), bi te putres khanči.
- Duj opsionale rjetaqe verificipa, numa palal so thos jekh kvadrato le miril taj mukhes pe lenqo buton: jekh DNS rezumato katar duj publika resolverja (bičhalel o anav le domenosko ko `cloudflare-dns.com` taj `dns.google`) taj jekh Internet Archive rodipe (bičhalel e adresa ko `archive.org`). E linkuri te rakhes vaj te dikhes e arhivirime kopije si simple linkuri so putres korkoro.
- Jekh raporto pe sa o kazusi sar Markdown, JSON vaj printo/PDF, ando čhib le interfejsosko, e datasa, o SHA-256 sakone file-oro, sa o šaripa taj e limiti le metodaqe.
- Interfejsi ando oxto čhiba, tuneko taj dikhlo temi, pomožipe le tastaturaqe taj le ekranoske genavne, mobilo rasporedipe; bi dikhipe, bi kontonqo.
- Šaj te instalires sar aplikatia taj si pe offline palal e glavni vizita kana si servirime pe HTTPS (jekh service worker rakhel e pagina korkoři; e opsionale rjetaqe verificipa phende opral si e jekhe mangipa so kerel e pagina, taj o service worker na čhivel o vast pe lende). Putrdi andar jekh tele-lino file, kerel buti seimas, bi instalipe.

## Sar kerel buti

- `node scripts/build.mjs` kerel o jekh `index.html` andar `src/`: `src/engine.mjs` (parserja taj e čiste funktsiji), `checks/*.js` (jekh plugin pe jekh verificipe; API ando `docs/check-api.md`), `data/checks/*.json` (deskriptorja verificirime le `schema.json`-eha), `src/ui.js`, `src/app.css` taj `src/i18n.mjs`; `--check` verificirinel hoj e pagina ašarel e izvorenqe.
- Jekh verificipe boldel kodirime gasavipa (`{code, level, args}`), nikana ramome propozitsiji: o interfejsi bolavel len ando čhib le genavnesqo, odolesqe te thos jekh čhib vaj te thares jekh propozitsia nikana na čhuvel vast pe e parserja.
- E file-ura si genade ando brauzeri (File API) taj nikana na mukhen e mašina. Numa o anav le kazuskoro taj e notitsi si rakhle ando lokalo rakhipe le brauzeroskoro; e themija taj e rezultatura našen kana tele-lipčis e pagina.
- E Content-Security-Policy mukhel rjetaqe mangipa numa ko hostija so phenen e deskriptorja (`archive.org`, `cloudflare-dns.com`, `dns.google`). O interfejsi thol e vrata le miripaskere, ni jekh kredensialo, ni jekh referrer taj jekh timeout 10 s, taj jekh plugin na šaj korkoro te vilavel `fetch`.
- `npm test` lel e parserja pe generirime fixturi (JPEG, PNG, WebP, MP4, WebM, C2PA rakhipa), e pluginurja jekhe simulirime rjetaja taj canvas-eha, e bolipa ando sa o oxto čhiba taj o kontrakto deskriptori/CSP; e brauzeroskere testurja le hub-eskere pharuven sa e pagina. Le kerdipaske trebul Node.js 24 vaj nevo; e pagina korkori trebul numa jekh brauzeri ES2017-eha.
- `manifest.webmanifest`, `sw.js` taj e ikonje si kerde le `node scripts/build.mjs`-esa prekal o jekhetano kit (`pwa` ando `src/app.json`); `--check` verificirinel len ta, taj `npm test` verificirinel hoj o manifesti, e versia le service worker-oski taj e CSP ašaren e pagina.

## So na šaj te phenel tuke kado instrumenti

- Na šaj te dokazinel hoj jekh imaji vaj video si čačipnaskoro. Šaj te sikavel numa semnuri so zorarenas vaj phagen jekh phendipe.
- E metadati (EXIF, XMP, IPTC) si lokhe te lesen avri, te kopirinen vaj te falsifikinen. E na-aveipe lengo phenel cikno; e aveipe lengo si jekh hramo, na dokazo. E socialo rjeti taj e mesindžerja lesen avri but le lendar.
- E Content Credentials (C2PA) si genade, na verificirime: e semnatura, e lanco le sertifikatenqo taj o haši le kotorosko na si verificirime kathe. Xasnisar jekh oficialo verifikatori vaš kodola.
- E analiza le greshalo nivelosko si jekh anglonipe: ando lelel ta e sikle ive, e saturirime thana taj e imaji so si rakhle but drom. E ekspertura genen la jekhetane aver dokazenca.
- O verificipe le linkuresko kerel buti numa pe o teksto le adresako. Jekh web pagina na šaj te del palal e preusmeripa, te genavel TLS sertifikatura vaj te putrel tuke e pagina, odolesqe na šaj te phenel hoj jekh sajti si pačivalo.
- E DNS rodipa sikaven so phenen akana duj publika resolverja. Na den e data le registrisaripaskoro vaj e gazda le domenosko.
- O Internet Archive rodipe phenel numa te si jekh kopia taj savo statusi sas la; e na-aveipe jekh kopiaqo ni khanči na dokazinel.
- O arakhipe le AI generirime imajenqo prekal e metadati arakhel numa e phende vaj e mukhle semnuri. Jekh uzho file šaj te avel e ta sintetiko, taj jekh markirime file šaj te avel jekh čačo foto editirimo jekhe AI instrumentoha.
- O interfejsi si ando oxto čhiba; e bolipa sas ramome mašina-pomožipaja taj na sas dikhle katar le dajake čhibjakere. E romane taj e engleze teksturja si e referenca.

## Del pes ando 5 minute

1. Ker jekh fork le kale repozitorioskoro.
2. Kopirin `data/checks/example.json` ando `data/checks/<id>.json` taj editirin les (e schema ando `schema.json`), pale lav `python scripts/validate.py`.
3. Ramo `checks/<id>.js` (dikh `docs/check-api.md`): jekh ES modulo so exportirinel `async function run(input, ctx)` taj boldel kodirime gasavipa.
4. Thov e tekstura le verificipaske taj vaš sako kodo le gasavipaskoro ando sa o oxto čhiba ando `src/i18n.mjs`.
5. Ramo testurja ando `test/`, lav `npm test` taj `node scripts/build.mjs`, taj putr jekh pull request.

## Šukar angluno-themeskere buti

Dikh `ISSUES_GOOD_FIRST.md` vaš e gata zadači.

## Licensa

Kodo: MIT. E del data: phen lengo izvori; si anklistarde tele e jekhe licensa, te na phenel o file aver.

## Pomožipe

Te si kado projekto xasnisardo tuke, šaj [te kines mange jekh kafa](https://buymeacoffee.com/echo.of.the.strings).

## Kontributori

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

Thov tut korkoro le `@all-contributors please add @you for data` ando tiro pull request.
