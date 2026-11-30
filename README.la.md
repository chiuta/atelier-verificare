# Atelier de verificare

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

Versio: 0.2.1 · Ultimum renovatum: 2026-11-22

🌐 https://atelier-verificare.chiuta.ro

> Instrumentorum verificationis pro diurnariis copia, quae primum localiter laborat: origo imaginum, metadata, nexus et dominia.

Trade-free: sine vestigiis, sine promotionibus, sine rationibus, sine rete operatur.

## Status

Alpha, utilis: undecim probationes (novem sine rete, duae ad petitionem per rete) in uno `index.html` operantur (aperi illud sine rete, sine servitore). Probatio est descriptor in `data/checks/` et additamentum in `checks/`; quae hae probationes probare non possunt, infra enumerantur.

## Quid faciat

- Adde imagines, pelliculas, nexus, dominia vel textum insertum (trahe et demitte, selector fasciculorum, insertio) et probationes in singula elementa exsequere; nihil in rete imponitur.
- Structura fasciculi: genus verum ex contento, discrepantia cum extensione, dimensiones, data post finem fasciculi adiuncta, aestimatio qualitatis JPEG, truncatio, et SHA-256, ut postea ostendere possis exemplar a te analysatum idem esse quod accepisti.
- Inspector EXIF: camera, lens, programma (et num instrumentum imaginum edendarum nominet), dies et zona horaria, mutatio post captionem facta, positio GPS, miniatura inclusa et discrepantiae magnitudinis, numeri seriales.
- Alia metadata inclusa: XMP (instrumentum, historia emendationis, fons IA declaratus), campi diurnarii IPTC, commentarii JPEG et campi textuales PNG qui cum exitu generatorum imaginum IA congruunt.
- Content Credentials (C2PA): manifesta legit (quis subscripserit, quo instrumento, quae actiones, declarationes IA) in JPEG, PNG, WebP, MP4, MOV, HEIC et AVIF; legit, sed subscriptiones non validat.
- Analysis gradus erroris pro JPEG, cum charta quam ut PNG servare potes; metadata pelliculae (continens, dies, locus servatus, signa recodificationis); tabulae praecipuae localiter extractae ad inquisitionem imaginis inversam.
- Anatomia nexus (dolus cum `@`, litterae similes, inscriptiones IP, brevianda, parametri vestigiorum) et hygiena textus (signa invisibilia, signa directionis textus, litterae similes), nihil aperiendo.
- Duae probationes retiales optionales, tantum postquam arculam consensus signaveris et earum puncto institeris: summarium DNS a duobus resolutoribus publicis (nomen dominii ad `cloudflare-dns.com` et `dns.google` mittit) et inquisitio in Internet Archive (inscriptionem ad `archive.org` mittit). Nexus ad exemplaria archivata servanda vel spectanda nexus simplices sunt quos ipse aperis.
- Relatio de toto casu ut Markdown, JSON vel impressio/PDF, in lingua interfaciei, cum die, SHA-256 cuiusque fasciculi, omnibus inventis et finibus methodi.
- Interfacies in octo linguis, themata obscurum et lucidum, subsidium claviaturae et lectoris scaenae, dispositio pro telephonis mobilibus; sine vestigiis, sine rationibus.
- Ut applicatio installari potest et post primam visitationem sine rete praesto est cum per HTTPS praebetur (service worker ipsam paginam servat; probationes retiales optionales supra descriptae solae sunt petitiones quas pagina umquam facit, et service worker eas numquam tangit). Ex fasciculo deposito apertum eodem modo operatur, sine installatione.

## Quomodo operetur

- `node scripts/build.mjs` unum `index.html` ex `src/` conficit: `src/engine.mjs` (analysatores et functiones purae), `checks/*.js` (unum additamentum pro singula probatione; API in `docs/check-api.md`), `data/checks/*.json` (descriptores per `schema.json` validati), `src/ui.js`, `src/app.css` et `src/i18n.mjs`; `--check` verificat paginam fontibus congruere.
- Probatio inventa codificata (`{code, level, args}`) reddit, numquam sententias: interfacies ea in linguam lectoris vertit, itaque linguam addere vel sententiam corrigere analysatores numquam tangit.
- Fasciculi in navigatro leguntur (File API) et dispositivum numquam relinquunt. Solum titulus casus et notae in memoria locali navigatri servantur; elementa et eventus evanescunt cum paginam iterum oneras.
- Content-Security-Policy petitiones retiales solum ad hospites permittit quos descriptores declarant (`archive.org`, `cloudflare-dns.com`, `dns.google`). Interfacies portam consensus addit, nulla pignora fidei, nullum referrer et terminum 10 s, et additamentum ipsum `fetch` vocare non potest.
- `npm test` analysatores in exemplaribus generatis exsequitur (JPEG, PNG, WebP, MP4, WebM, thesauri C2PA), additamenta cum rete et canvas simulatis, translationes in omnibus octo linguis et pactum descriptor/CSP; probationes navigatri hub totam paginam exercent. Evolutio Node.js 24 vel recentius requirit; ipsa pagina tantum navigatrum cum ES2017 requirit.
- `manifest.webmanifest`, `sw.js` et icones a `node scripts/build.mjs` per instrumenta communia (`pwa` in `src/app.json`) producuntur; `--check` etiam ea verificat, et `npm test` inspicit manifestum, versionem service worker et CSP cum pagina congruere.

## Quid hoc instrumentum tibi dicere non possit

- Probare non potest imaginem vel pelliculam veram esse. Solum signa ostendere potest quae adfirmationem sustineant vel ei repugnent.
- Metadata (EXIF, XMP, IPTC) facile removentur, exscribuntur vel falsificantur. Eorum absentia parum dicit; eorum praesentia indicium est, non probatio. Retia socialia et applicationes nuntiorum plurima eorum auferunt.
- Content Credentials (C2PA) leguntur, non validantur: subscriptio, catena testimoniorum et hash contenti hic non probantur. Ad hoc verificatore officiali utere.
- Analysis gradus erroris indicium est: etiam margines acutos, areas saturatas et imagines pluries servatas illuminat. Periti eam cum aliis argumentis legunt.
- Probatio nexus in solo textu inscriptionis operatur. Pagina interretialis redirectiones sequi, testimonia TLS legere vel paginam destinatam pro te aperire non potest, itaque dicere non potest num situs fide dignus sit.
- Inquisitiones DNS ostendunt quid duo resolutores publici nunc respondeant. Diem registrationis vel dominum dominii non praebent.
- Inquisitio in Internet Archive tantum dicit num exemplar exstet et qualem statum habuerit; absentia exemplaris nihil probat.
- Detectio imaginum ab IA generatarum per metadata tantum vestigia declarata vel relicta invenit. Fasciculus purus nihilominus synthetica esse potest, et fasciculus notatus photographema verum instrumento IA emendatum esse potest.
- Interfacies in octo linguis exstat; translationes adiutorio machinali scriptae sunt neque a locutoribus nativis recognitae. Textus Romanicus et Anglicus norma sunt.

## Contribue in 5 minutis

1. Furca hoc repositorium.
2. Exscribe `data/checks/example.json` in `data/checks/<id>.json` et emenda (schema in `schema.json`), deinde `python scripts/validate.py` exsequere.
3. Scribe `checks/<id>.js` (vide `docs/check-api.md`): modulum ES quod `async function run(input, ctx)` exportat et inventa codificata reddit.
4. Adde textus pro probatione et pro singulis codicibus inventorum in omnibus octo linguis in `src/i18n.mjs`.
5. Scribe probationes in `test/`, exsequere `npm test` et `node scripts/build.mjs`, et pull request aperi.

## Bona prima negotia

Vide `ISSUES_GOOD_FIRST.md` pro negotiis paratis.

## Licentia

Codex: MIT. Data collata: fontem indica; sub eadem licentia eduntur, nisi fasciculus aliter dicit.

## Subsidium

Si hoc incoeptum tibi utile est, potes [mihi capulum emere](https://buymeacoffee.com/echo.of.the.strings).

## Contributores

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

Adde te per `@all-contributors please add @you for data` in tuo pull request.
