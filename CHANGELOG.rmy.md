# Lista le paruvimaske

[English](CHANGELOG.md) · [Română](CHANGELOG.ro.md) · [Français](CHANGELOG.fr.md) · [Italiano](CHANGELOG.it.md) · [Español](CHANGELOG.es.md) · [Português](CHANGELOG.pt.md) · [Deutsch](CHANGELOG.de.md) · [Magyar](CHANGELOG.hu.md) · [Українська](CHANGELOG.uk.md) · **Romani čhib** · [Türkçe](CHANGELOG.tr.md) · [Qırımtatarca](CHANGELOG.crh.md) · [Русский](CHANGELOG.ru.md) · [Српски](CHANGELOG.sr.md) · [Slovenčina](CHANGELOG.sk.md) · [Български](CHANGELOG.bg.md) · [Hrvatski](CHANGELOG.hr.md) · [Ελληνικά](CHANGELOG.el.md) · [ייִדיש](CHANGELOG.yi.md) · [Čeština](CHANGELOG.cs.md) · [Polski](CHANGELOG.pl.md) · [Հայերեն](CHANGELOG.hy.md) · [Русиньскый язык](CHANGELOG.rue.md) · [Shqip](CHANGELOG.sq.md) · [Македонски](CHANGELOG.mk.md) · [Esperanto](CHANGELOG.eo.md) · [Latina](CHANGELOG.la.md)

Formato: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) · [SemVer](https://semver.org/).

## [Unreleased]

## [0.2.1] - 2026-11-20

### Paruvde
- fff-kit 1.8.1: kana o browser phandel vaj na si les storage (`localStorage`/`sessionStorage` shudel greša vaj nane), i pagina akana startil le temporar storage ando memorija ando than te ačhel; e data na ikerel pes pala so phandel pes i pagina.
- fff-kit 1.8.1: o ghid so baril e cikne kontrolurja dži ko 44 px akana mezurinel vi o laćipe le pagina trupostar thaj le dadeskero, aj jekh rig butonenqi ni kana na nikhlel avri katar o ekrano (e grupa ačhel na pipime kana o baripe šaj te kerel les buti but baro).

## [0.2.0] - 2026-11-17

### Thode
- Dešujekh kontrolurja so kerel buti: file struktura le SHA-256, EXIF inspector, aver embedded metadata (XMP, IPTC, PNG text), Content Credentials (C2PA) reader, error-level analysis vaś JPEG, video metadata, video keyframes, link anatomija, text higiena, DNS rezumé thaj Internet Archive rodipe (e palune duj samo kana mangel pes, pala consent).
- Jekh sasto check API (`docs/check-api.md`): kodime arakhlipa le štar nivelurjenca, jekh descriptor thaj jekh plugin pe sako check, thaj jekh simulime rețea thaj canvas vaś e testurja.
- Case view: thov file-urja, linkurja, domenia thaj text le drag and drop, file picker vaj paste; kerel e kontrolurja pe sako item vaj sa jekhe; jekh report ko Markdown, JSON vaj print/PDF le datumosa, sako SHA-256 thaj e limiturja; jekh kotor pe limiturja thaj etika (`docs/ethics.md`).
- Interface ando oxto čhiba (291 textura sakones, kontrolime vaś o ista keys thaj placeholders), tamni thaj svetle temi, keyboard thaj screen-reader support, mobilo layout.
- O Content-Security-Policy sikavel čačes e trin hosturja so isteminen e network kontrolurja (`connect` ando `src/app.json`); e network kontrolurja ačhen phandle dži kaj o istemalniko markil jekh consent kutija.
- Testurja: `node --test` vaś parserurja, pluginurja, prevodurja thaj o descriptor/CSP contract; browser testurja ando hub (sa e čhiba, accessibility, dušmanikane file-urja, simulime rețea).
- `src/`, `checks/` thaj `scripts/build.mjs`: o jekhutno `index.html` akana kerel pes katar e izvorja, aj `--check` kontrolil les.
- ISSUES_GOOD_FIRST thaj CODE_OF_CONDUCT prevodime ando sa o oxto čhiba.
- README ando anglikano, rumunikano, fransuzikano, italikano, spanjolikano, portugalikano, nemcikano thaj ungrikano: status thaj planned scope kotora (lende katar `ISSUES_GOOD_FIRST.md`).
- Instalibli (PWA): `manifest.webmanifest`, `sw.js` thaj e ikonurja kerde katar o jekhutno kit (`fff-kit/pwa`); i pagina kerel buti offline pala o angluno dikhipe ko HTTPS.

### Paruvde
- `data/checks/example.json` si akana o template descriptor, aj `docs/examples/my-check.js` si o kolegirime template plugin.
- `schema.json`: `input` primil `file`, `image`, `video`, `url`, `domain` thaj `text` (korkoro vaj sar jekh lista), aj `network` sikavel e hosturja vaś jekh check so na si offline.
- `scripts/validate.py` kontrolil vi kaj sako descriptor si les pesko plugin, kaj o `id` si jekh le file nav thaj kaj sako network host si anavdo ando `src/app.json`.
- O workflow kerel buti pe Ubuntu 26.04 le Node.js 26 thaj kerel vi e testurja thaj o build check.

## [0.1.0] - 2026-11-13

### Thode
- Angluno scaffold: struktura, data schema vaj e angluna misalurja, ghide vaś e kontribuitorura ando oxto čhiba.
