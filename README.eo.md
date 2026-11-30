# Atelier de verificare

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

Versio: 0.2.1 · Laste ĝisdatigita: 2026-11-22

🌐 https://atelier-verificare.chiuta.ro

> Loka-unua kontrolilaro por ĵurnalistoj: origino de bildoj, metadatenoj, ligiloj kaj domajnoj.

Trade-free: sen spurado, sen reklamoj, sen kontoj, funkcias senrete.

## Stato

Alfa, uzebla: dek unu kontroloj (naŭ senrete, du laŭpete tra la reto) funkcias en la sola `index.html` (malfermu ĝin senrete, sen servilo). Kontrolo estas priskribilo en `data/checks/` plus kromprogramo en `checks/`; kion ĉi tiuj kontroloj ne povas pruvi, estas listigita sube.

## Kion ĝi faras

- Aldonu bildojn, filmetojn, ligilojn, domajnojn aŭ algluitan tekston (treni kaj faligi, dosiera elektilo, gluado) kaj lanĉu la kontrolojn por ĉiu elemento; nenio estas alŝutata.
- Dosiera strukturo: la vera tipo laŭ la enhavo, malkonformo kun la sufikso, dimensioj, datenoj almetitaj post la fino de la dosiero, takso de JPEG-kvalito, detranĉo kaj SHA-256, por ke vi povu poste pruvi, ke la kopio, kiun vi analizis, estas tiu, kiun vi ricevis.
- EXIF-inspektilo: fotilo, objektivo, programaro (kaj ĉu ĝi nomas bildredaktilon), datoj kaj horzono, modifo pli posta ol la foto, GPS-pozicio, enigita bildeto kaj grandaj malkonformoj, seriaj numeroj.
- Aliaj enigitaj metadatenoj: XMP (ilo, redakta historio, deklarita fonto de AI), IPTC-gazetaraj kampoj, JPEG-komentoj kaj PNG-tekstokampoj, kiuj kongruas kun la eligo de AI-bildgeneriloj.
- Content Credentials (C2PA): legas la manifestojn (kiu subskribis, per kio, kiuj agoj, AI-deklaroj) en JPEG, PNG, WebP, MP4, MOV, HEIC kaj AVIF; ĝi legas ilin, sed ne validigas subskribojn.
- Erarnivela analizo por JPEG, kun mapo, kiun vi povas konservi kiel PNG; videaj metadatenoj (ujo, datoj, konservita loko, subskriboj de rekodado); ŝlosilkadroj ĉerpitaj loke por inversa bildserĉo.
- Anatomio de ligilo (la lertaĵo kun `@`, similaspektaj literoj, IP-adresoj, mallongigiloj, spuraj parametroj) kaj teksta higieno (nevideblaj signoj, teksto-direktaj kontrolsignoj, similaspektaj literoj), sen malfermi ion ajn.
- Du laŭvolaj retaj kontroloj, nur post kiam vi markas konsentan skatolon kaj premas ilian butonon: DNS-resumo de du publikaj solvantoj (sendas la domajnan nomon al `cloudflare-dns.com` kaj `dns.google`) kaj Internet Archive-serĉo (sendas la adreson al `archive.org`). La ligiloj por konservi aŭ rigardi arkivitajn kopiojn estas simplaj ligiloj, kiujn vi mem malfermas.
- Raporto pri la tuta kazo kiel Markdown, JSON aŭ presado/PDF, en la lingvo de la interfaco, kun la dato, la SHA-256 de ĉiu dosiero, ĉiu trovo kaj la limoj de la metodo.
- Interfaco en ok lingvoj, malhela kaj hela etosoj, subteno de klavaro kaj ekranlegilo, aranĝo por poŝtelefonoj; sen spurado, sen kontoj.
- Instalebla kiel aplikaĵo kaj disponebla senrete post la unua vizito, kiam servata per HTTPS (servolaboristo konservas la paĝon mem; la laŭvolaj retaj kontroloj priskribitaj supre estas la solaj petoj, kiujn la paĝo iam faras, kaj la servolaboristo neniam tuŝas ilin). Malfermita el elŝutita dosiero ĝi funkcias same, sen instalado.

## Kiel ĝi funkcias

- `node scripts/build.mjs` kunmetas la solan `index.html` el `src/`: `src/engine.mjs` (analiziloj kaj puraj funkcioj), `checks/*.js` (unu kromprogramo por ĉiu kontrolo; API en `docs/check-api.md`), `data/checks/*.json` (priskribiloj validigitaj de `schema.json`), `src/ui.js`, `src/app.css` kaj `src/i18n.mjs`; `--check` kontrolas, ke la paĝo kongruas kun la fontoj.
- Kontrolo liveras kodigitajn trovojn (`{code, level, args}`), neniam frazojn: la interfaco tradukas ilin al la lingvo de la leganto, do aldoni lingvon aŭ korekti frazon neniam tuŝas la analizilojn.
- Dosieroj estas legataj en la retumilo (File API) kaj neniam forlasas la aparaton. Nur la titolo de la kazo kaj la notoj estas konservataj en la loka stokejo de la retumilo; la elementoj kaj rezultoj malaperas, kiam vi reŝargas la paĝon.
- La Content-Security-Policy permesas retajn petojn nur al la gastigantoj, kiujn deklaras la priskribiloj (`archive.org`, `cloudflare-dns.com`, `dns.google`). La interfaco aldonas la konsentan pordon, neniujn akreditilojn, neniun referrer kaj tempolimon de 10 s, kaj kromprogramo ne povas mem voki `fetch`.
- `npm test` lanĉas la analizilojn sur generitaj specimenoj (JPEG, PNG, WebP, MP4, WebM, C2PA-stokoj), la kromprogramojn kun simulita reto kaj canvas, la tradukojn en ĉiuj ok lingvoj kaj la kontrakton priskribilo/CSP; la retumilaj testoj de la hub ekzercas la tutan paĝon. Evoluigo bezonas Node.js 24 aŭ pli novan; la paĝo mem bezonas nur retumilon kun ES2017.
- `manifest.webmanifest`, `sw.js` kaj la ikonoj estas produktataj de `node scripts/build.mjs` per la komuna ilaro (`pwa` en `src/app.json`); `--check` kontrolas ankaŭ ilin, kaj `npm test` kontrolas, ke la manifesto, la versio de la servolaboristo kaj la CSP kongruas kun la paĝo.

## Kion ĉi tiu ilo ne povas diri al vi

- Ĝi ne povas pruvi, ke bildo aŭ filmeto estas aŭtentika. Ĝi povas nur montri signojn, kiuj subtenas aŭ kontraŭdiras aserton.
- Metadatenojn (EXIF, XMP, IPTC) oni facile forigas, kopias aŭ falsas. Ilia foresto diras malmulton; ilia ĉeesto estas spuro, ne pruvo. Sociaj retoj kaj mesaĝiloj forigas plejparton de ili.
- Content Credentials (C2PA) estas legataj, ne validigataj: la subskribo, la ĉeno de atestiloj kaj la haŝo de la enhavo ne estas kontrolataj ĉi tie. Uzu oficialan kontrolilon por tio.
- Erarnivela analizo estas indiko: ĝi ekbrilas ankaŭ ĉe akraj randoj, saturitaj areoj kaj bildoj konservitaj plurfoje. Spertuloj legas ĝin kune kun aliaj pruvoj.
- La ligila kontrolo funkcias nur sur la teksto de la adreso. Retpaĝo ne povas sekvi alidirektojn, legi TLS-atestilojn aŭ malfermi la cel-paĝon por vi, do ĝi ne povas diri, ĉu retejo estas fidinda.
- DNS-serĉoj montras, kion du publikaj solvantoj respondas nun. Ili ne donas la registran daton nek la posedanton de domajno.
- La Internet Archive-serĉo diras nur, ĉu kopio ekzistas kaj kian staton ĝi havis; foresto de kopio pruvas nenion.
- Detekto de AI-generitaj bildoj per metadatenoj trovas nur deklaritajn aŭ postlasitajn spurojn. Pura dosiero tamen povas esti sinteza, kaj markita dosiero povas esti vera foto redaktita per AI-ilo.
- La interfaco ekzistas en ok lingvoj; la tradukoj estis verkitaj kun maŝina helpo kaj ne estis kontrolitaj de denaskaj parolantoj. La rumana kaj angla tekstoj estas la referenco.

## Kontribuu en 5 minutoj

1. Forku ĉi tiun deponejon.
2. Kopiu `data/checks/example.json` al `data/checks/<id>.json` kaj redaktu ĝin (skemo en `schema.json`), poste lanĉu `python scripts/validate.py`.
3. Verku `checks/<id>.js` (vidu `docs/check-api.md`): ES-modulo, kiu eksportas `async function run(input, ctx)` kaj liveras kodigitajn trovojn.
4. Aldonu la tekstojn por la kontrolo kaj por ĉiu trovokodo en ĉiuj ok lingvoj en `src/i18n.mjs`.
5. Skribu testojn en `test/`, lanĉu `npm test` kaj `node scripts/build.mjs`, kaj malfermu pull request.

## Bonaj unuaj taskoj

Vidu `ISSUES_GOOD_FIRST.md` por pretaj taskoj.

## Licenco

Kodo: MIT. Kontribuitaj datenoj: indiku ĝian fonton; ĝi estas eldonita sub la sama licenco, krom se la dosiero diras alie.

## Subteno

Se ĉi tiu projekto estas utila, vi povas [aĉeti kafon por mi](https://buymeacoffee.com/echo.of.the.strings).

## Kontribuantoj

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

Aldonu vin per `@all-contributors please add @you for data` en via pull request.
