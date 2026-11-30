# Katkıda bulunma — Atelier de verificare

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · **Türkçe** · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

Sürüm: 0.2.1 · Son güncelleme: 2026-11-20

1. Bu depoyu çatallayın (fork).
2. `data/checks/example.json` dosyasını `data/checks/<id>.json` olarak kopyalayın ve düzenleyin (şema `schema.json` içindedir), sonra `python scripts/validate.py` çalıştırın.
3. `checks/<id>.js` dosyasını yazın (bkz. `docs/check-api.md`): `async function run(input, ctx)` dışa aktaran ve kodlu bulgular döndüren bir ES modülü.
4. Denetimin metinlerini ve her bulgu kodunun metinlerini `src/i18n.mjs` içinde sekiz dilin hepsine ekleyin.
5. `test/` içinde testler yazın, `npm test` ve `node scripts/build.mjs` çalıştırın ve bir çekme isteği (pull request) açın.

## Kurallar

- Bir denetim = bir tanımlayıcı (`data/checks/<id>.json`) + bir eklenti (`checks/<id>.js`) + testler.
- Her zaman bir kaynak belirtin.
- Yalnızca yasal olarak paylaşabileceğiniz içerik katkılayın (telifli metin kopyalamayın).
- Nazik olun: bkz. Davranış Kuralları.

## Denetim ekleme

1. `data/checks/<id>.json` ekleyin (`data/checks/example.json` dosyasından başlayın; şema `schema.json` içindedir) ve `python scripts/validate.py` çalıştırın. `id`, dosya adı ve eklenti adı eşleşmelidir.
2. `checks/<id>.js` dosyasını, `async function run(input, ctx)` dışa aktaran ve `ctx.lib.result(findings, data, artifacts)` döndüren bir ES modülü olarak (ES2017 sözdizimi, import yok) yazın. Her bulgu `ctx.lib.finding(code, level, args)` biçimindedir; `level`, `ok`, `info`, `warn` veya `fail` değerlerinden biridir ve `args` dizgelerden veya sayılardan oluşan bir dizidir. Bir bulguya asla cümle koymayın: ileti koddur (bkz. `docs/check-api.md`).
3. Metinleri `src/i18n.mjs` içine sekiz dilin hepsinde ekleyin: `c_<id>_name`, `c_<id>_desc` ve her kod için `f_<code with dots as underscores>`. Bir dilde bir anahtar eksikse veya bir kodun metni yoksa `npm test` başarısız olur.
4. Ağa ihtiyaç duyan bir denetim `"offline": false` ayarlar ve her sunucuyu `"network"` içinde listeler; aynı origin'leri `src/app.json` içindeki `connect` alanına ekleyin, yalnızca `ctx.net.json(url)` çağırın ve açıklamada nelerin gönderildiğini belirtin. Çevrimdışı çalışan bir denetimi tercih edin: yeni bir sunucu için çekme isteğinde bir gerekçe gerekir.
5. `test/` içinde üretilmiş veya kamu malı örneklerle (gerçek kişilerin fotoğrafları asla) testler yazın ve `npm test` çalıştırın.
6. `node scripts/build.mjs` çalıştırın ve yeniden üretilen `index.html`, `sw.js` ve `app.json` dosyalarını `src/` ile birlikte commit'leyin.
