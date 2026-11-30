# Լավ առաջին խնդիրներ

[English](ISSUES_GOOD_FIRST.md) · [Română](ISSUES_GOOD_FIRST.ro.md) · [Français](ISSUES_GOOD_FIRST.fr.md) · [Italiano](ISSUES_GOOD_FIRST.it.md) · [Español](ISSUES_GOOD_FIRST.es.md) · [Português](ISSUES_GOOD_FIRST.pt.md) · [Deutsch](ISSUES_GOOD_FIRST.de.md) · [Magyar](ISSUES_GOOD_FIRST.hu.md) · [Українська](ISSUES_GOOD_FIRST.uk.md) · [Romani čhib](ISSUES_GOOD_FIRST.rmy.md) · [Türkçe](ISSUES_GOOD_FIRST.tr.md) · [Qırımtatarca](ISSUES_GOOD_FIRST.crh.md) · [Русский](ISSUES_GOOD_FIRST.ru.md) · [Српски](ISSUES_GOOD_FIRST.sr.md) · [Slovenčina](ISSUES_GOOD_FIRST.sk.md) · [Български](ISSUES_GOOD_FIRST.bg.md) · [Hrvatski](ISSUES_GOOD_FIRST.hr.md) · [Ελληνικά](ISSUES_GOOD_FIRST.el.md) · [ייִדיש](ISSUES_GOOD_FIRST.yi.md) · [Čeština](ISSUES_GOOD_FIRST.cs.md) · [Polski](ISSUES_GOOD_FIRST.pl.md) · **Հայերեն** · [Русиньскый язык](ISSUES_GOOD_FIRST.rue.md) · [Shqip](ISSUES_GOOD_FIRST.sq.md) · [Македонски](ISSUES_GOOD_FIRST.mk.md) · [Esperanto](ISSUES_GOOD_FIRST.eo.md) · [Latina](ISSUES_GOOD_FIRST.la.md)

- [ ] Ավելացնել PDF մետատվյալների ստուգում, որն աշխատում է անցանց (Info dictionary, XMP, producer, ստեղծման և փոփոխման ամսաթվեր, աստիճանական թարմացումներ)
- [ ] HEIC-ում և AVIF-ում Exif բլոկի բայթային սկանավորումը փոխարինել ISO BMFF տարրերի պատշաճ որոնմամբ (`iinf`, `iloc`) և ավելացնել թեստեր
- [ ] Ավելացնել RDAP դոմենի տարիքի որոնում որպես հստակ պիտակավորված ցանցային ստուգում (յուրաքանչյուր հոստ հայտարարել նկարագրիչում և `connect`-ում, և փաստաթղթավորել, թե ինչ է ուղարկվում)
- [ ] Վավերացնել C2PA ստորագրությունները Web Crypto-ով (COSE_Sign1 և հավաստագրերի շղթա), փորձարկված c2pa-rs-ի հանրային նմուշային ֆայլերի վրա
- [ ] Ավելացնել `geo:` և OpenStreetMap հղումներ EXIF արդյունքում GPS դիրքի համար (բացվում են միայն օգտատիրոջ սեղմելուց հետո)
- [ ] Բարելավել սխալի մակարդակի քարտեզը. մի քանի որակի մակարդակ և ուժեղացման սահող կառավարիչ, թեստերով գեներացված պատկերների վրա
- [ ] Ավելացնել անցանց աուդիո մետատվյալների ստուգում (ID3, MP4 պիտակներ, Vorbis մեկնաբանություններ)
- [ ] Ավելացնել օգնական, որը վերակոդավորում է պատկերը առանց EXIF-ի, XMP-ի և IPTC-ի, որպեսզի օգտատերը հրապարակելուց առաջ կարողանա պահել մաքուր օրինակ
- [ ] Վերանայել ինտերֆեյսի մեքենայաբար գրված թարգմանությունները (fr, de, es, it, pt, hu) և ուղղել այն, ինչ մայրենի խոսողը չէր ասի
- [ ] Ուսումնասիրել ընտրովի (opt-in), ինքնահյուրընկալվող օգնական, որը հետևում է վերահասցեավորման շղթաներին (վեբ էջը չի կարող) և բացել issue՝ նախագծով, նախքան կոդ գրելը

Ստեղծեք դրանք բոլորը GitHub-ում `scripts/create_issues.sh`-ով (պահանջում է `gh` CLI)։
