# Atelier de verificare

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

Sürüm: 0.2.1 · Son güncelleme: 22 Kasım 2026

🌐 https://atelier-verificare.chiuta.ro

> Gazeteciler için yerel öncelikli bir doğrulama araç takımı: görsel kaynağı, üstveri, bağlantılar ve alan adları.

Ticaretsiz (trade-free): izleme yok, reklam yok, hesap yok, çevrimdışı çalışır.

## Durum

Alfa, kullanılabilir: on bir denetim (dokuzu çevrimdışı, ikisi istek üzerine ağ üzerinden) tek `index.html` içinde çalışır (çevrimdışı açın, sunucu gerekmez). Bir denetim, `data/checks/` içindeki bir tanımlayıcı ile `checks/` içindeki bir eklentiden oluşur; bu denetimlerin neyi kanıtlayamadığı aşağıda listelenmiştir.

## Ne yapar

- Görsel, video, bağlantı, alan adı veya yapıştırılmış metin ekleyin (sürükleyip bırakma, dosya seçici, yapıştırma) ve denetimleri her öğe üzerinde çalıştırın; hiçbir şey yüklenmez.
- Dosya yapısı: içeriğe göre gerçek tür, uzantıyla uyumsuzluk, boyutlar, dosya sonundan sonra eklenmiş veriler, JPEG kalite tahmini, kesilme ve daha sonra incelediğiniz kopyanın aldığınız kopya olduğunu gösterebilmeniz için bir SHA-256.
- EXIF denetleyicisi: kamera, lens, yazılım (ve bir görsel düzenleyicinin adını verip vermediği), tarihler ve saat dilimi, çekimden sonraki bir değişiklik, GPS konumu, gömülü küçük resim ve boyut uyuşmazlıkları, seri numaraları.
- Diğer gömülü üstveriler: XMP (araç, düzenleme geçmişi, beyan edilen yapay zekâ kaynağı), IPTC basın alanları, JPEG yorumları ve yapay zekâ görsel üreticilerinin çıktısıyla eşleşen PNG metin alanları.
- İçerik Kimlik Bilgileri (C2PA): JPEG, PNG, WebP, MP4, MOV, HEIC ve AVIF dosyalarındaki bildirimleri (kimin, neyle imzaladığı, hangi eylemler, yapay zekâ beyanları) okur; okur ama imzaları doğrulamaz.
- JPEG için hata düzeyi analizi (error-level analysis), PNG olarak kaydedebileceğiniz bir haritayla; video üstverisi (kap, tarihler, saklanan konum, yeniden kodlama imzaları); ters görsel arama için yerel olarak çıkarılan anahtar kareler.
- Bağlantı anatomisi (`@` hilesi, benzer görünen harfler, IP adresleri, kısaltıcılar, izleme parametreleri) ve metin hijyeni (görünmez karakterler, metin yönü denetimleri, benzer görünen harfler), hiçbir şey açılmadan.
- İki isteğe bağlı ağ denetimi, yalnızca bir onay kutusunu işaretleyip düğmelerine bastıktan sonra: iki genel çözümleyiciden bir DNS özeti (alan adını `cloudflare-dns.com` ve `dns.google` adreslerine gönderir) ve bir Internet Archive sorgusu (adresi `archive.org` adresine gönderir). Arşivlenmiş kopyaları kaydetmek veya görüntülemek için bağlantılar, kendiniz açacağınız düz bağlantılardır.
- Bütün dosya için Markdown, JSON veya yazdırma/PDF olarak, arayüz dilinde bir rapor; tarih, her dosyanın SHA-256 değeri, her bulgu ve yöntemin sınırlarıyla birlikte.
- Sekiz dilde arayüz, koyu ve açık temalar, klavye ve ekran okuyucu desteği, mobil düzen; izleme yok, hesap yok.
- HTTPS üzerinden sunulduğunda uygulama olarak kurulabilir ve ilk ziyaretten sonra çevrimdışı kullanılabilir (bir service worker sayfanın kendisini saklar; yukarıda anlatılan isteğe bağlı ağ denetimleri sayfanın yaptığı tek isteklerdir ve service worker bunlara asla dokunmaz). İndirilmiş bir dosyadan açıldığında kurulum olmadan aynı şekilde çalışır.

## Nasıl çalışır

- `node scripts/build.mjs`, tek `index.html` dosyasını `src/` içinden derler: `src/engine.mjs` (ayrıştırıcılar ve saf işlevler), `checks/*.js` (denetim başına bir eklenti; API `docs/check-api.md` içinde), `data/checks/*.json` (`schema.json` ile doğrulanan tanımlayıcılar), `src/ui.js`, `src/app.css` ve `src/i18n.mjs`; `--check` sayfanın kaynaklarla uyuştuğunu doğrular.
- Bir denetim cümle değil, kodlanmış bulgular (`{code, level, args}`) döndürür: arayüz bunları okuyucunun diline çevirir; böylece bir dil eklemek veya bir cümleyi düzeltmek ayrıştırıcılara hiç dokunmaz.
- Dosyalar tarayıcıda okunur (File API) ve cihazdan asla çıkmaz. Yalnızca vaka başlığı ve notlar tarayıcının yerel depolamasında tutulur; öğeler ve sonuçlar sayfayı yenilediğinizde kaybolur.
- İçerik Güvenliği Politikası (Content-Security-Policy), ağ isteklerine yalnızca tanımlayıcıların bildirdiği ana bilgisayarlar için izin verir (`archive.org`, `cloudflare-dns.com`, `dns.google`). Arayüz; onay kapısını, kimlik bilgisi göndermemeyi, yönlendiren (referrer) göndermemeyi ve 10 sn zaman aşımını ekler; bir eklenti `fetch` işlevini kendisi çağıramaz.
- `npm test`, ayrıştırıcıları üretilmiş test verileri (JPEG, PNG, WebP, MP4, WebM, C2PA depoları) üzerinde, eklentileri sanal ağ ve canvas ile, sekiz dildeki çevirileri ve tanımlayıcı/CSP sözleşmesini çalıştırır; merkezin (hub) tarayıcı testleri sayfanın tamamını sınar. Geliştirme için Node.js 24 veya daha yenisi gerekir; sayfanın kendisi yalnızca ES2017 destekli bir tarayıcı gerektirir.
- `manifest.webmanifest`, `sw.js` ve simgeler, ortak kit (`src/app.json` içindeki `pwa`) aracılığıyla `node scripts/build.mjs` tarafından üretilir; `--check` bunları da doğrular ve `npm test` manifestin, service worker sürümünün ve CSP'nin sayfayla uyuştuğunu denetler.

## Bu aracın size söyleyemedikleri

- Bir görselin veya videonun gerçek olduğunu kanıtlayamaz. Yalnızca bir iddiayı destekleyen veya çürüten işaretleri gösterebilir.
- Üstveri (EXIF, XMP, IPTC) kolayca silinir, kopyalanır veya sahtelenir. Yokluğu pek bir şey söylemez; varlığı bir ipucudur, kanıt değil. Sosyal ağlar ve mesajlaşma uygulamaları çoğunu siler.
- İçerik Kimlik Bilgileri (C2PA) okunur, doğrulanmaz: imza, sertifika zinciri ve içerik özeti burada denetlenmez. Bunun için resmî bir doğrulayıcı kullanın.
- Hata düzeyi analizi bir ipucudur: keskin kenarları, doygun alanları ve birkaç kez kaydedilmiş görselleri de aydınlatır. Uzmanlar onu başka kanıtlarla birlikte yorumlar.
- Bağlantı denetimi yalnızca adresin metni üzerinde çalışır. Bir web sayfası yönlendirmeleri izleyemez, TLS sertifikalarını okuyamaz veya hedef sayfayı sizin için açamaz; bu yüzden bir sitenin güvenilir olup olmadığını söyleyemez.
- DNS sorguları, iki genel çözümleyicinin şu anda ne yanıtladığını gösterir. Bir alan adının kayıt tarihini veya sahibini vermez.
- Internet Archive sorgusu yalnızca bir kopyanın var olup olmadığını ve hangi durumda olduğunu söyler; kopyanın bulunmaması hiçbir şeyi kanıtlamaz.
- Yapay zekâyla üretilmiş görsellerin üstverilerden tespiti yalnızca beyan edilmiş veya geride kalmış izleri bulur. Temiz bir dosya yine de sentetik olabilir, işaretlenmiş bir dosya ise bir yapay zekâ aracıyla düzenlenmiş gerçek bir fotoğraf olabilir.
- Arayüz sekiz dilde mevcuttur; çeviriler makine yardımıyla yazılmıştır ve anadili konuşanlar tarafından gözden geçirilmemiştir. Romence ve İngilizce metinler esas alınır.

## 5 dakikada katkıda bulunun

1. Bu depoyu çatallayın (fork).
2. `data/checks/example.json` dosyasını `data/checks/<id>.json` olarak kopyalayıp düzenleyin (şema `schema.json` içinde), ardından `python scripts/validate.py` çalıştırın.
3. `checks/<id>.js` dosyasını yazın (bkz. `docs/check-api.md`): `async function run(input, ctx)` dışa aktaran ve kodlanmış bulgular döndüren bir ES modülü.
4. Denetimin ve her bulgu kodunun metinlerini `src/i18n.mjs` içinde sekiz dilin hepsinde ekleyin.
5. `test/` içinde testler yazın, `npm test` ve `node scripts/build.mjs` çalıştırın ve bir çekme isteği (pull request) açın.

## İlk katkı için iyi konular

Hazır görevler için `ISSUES_GOOD_FIRST.md` dosyasına bakın.

## Lisans

Kod: MIT. Katkı verilen veriler: kaynağını belirtin; dosya aksini söylemedikçe aynı lisansla yayımlanır.

## Destek

Bu proje işinize yarıyorsa [bana bir kahve ısmarlayabilirsiniz](https://buymeacoffee.com/echo.of.the.strings).

## Katkıda bulunanlar

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

Çekme isteğinizde `@all-contributors please add @you for data` yazarak kendinizi ekleyin.
