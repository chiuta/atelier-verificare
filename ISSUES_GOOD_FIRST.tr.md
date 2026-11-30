# İyi ilk konular

[English](ISSUES_GOOD_FIRST.md) · [Română](ISSUES_GOOD_FIRST.ro.md) · [Français](ISSUES_GOOD_FIRST.fr.md) · [Italiano](ISSUES_GOOD_FIRST.it.md) · [Español](ISSUES_GOOD_FIRST.es.md) · [Português](ISSUES_GOOD_FIRST.pt.md) · [Deutsch](ISSUES_GOOD_FIRST.de.md) · [Magyar](ISSUES_GOOD_FIRST.hu.md) · [Українська](ISSUES_GOOD_FIRST.uk.md) · [Romani čhib](ISSUES_GOOD_FIRST.rmy.md) · **Türkçe** · [Qırımtatarca](ISSUES_GOOD_FIRST.crh.md) · [Русский](ISSUES_GOOD_FIRST.ru.md) · [Српски](ISSUES_GOOD_FIRST.sr.md) · [Slovenčina](ISSUES_GOOD_FIRST.sk.md) · [Български](ISSUES_GOOD_FIRST.bg.md) · [Hrvatski](ISSUES_GOOD_FIRST.hr.md) · [Ελληνικά](ISSUES_GOOD_FIRST.el.md) · [ייִדיש](ISSUES_GOOD_FIRST.yi.md) · [Čeština](ISSUES_GOOD_FIRST.cs.md) · [Polski](ISSUES_GOOD_FIRST.pl.md) · [Հայերեն](ISSUES_GOOD_FIRST.hy.md) · [Русиньскый язык](ISSUES_GOOD_FIRST.rue.md) · [Shqip](ISSUES_GOOD_FIRST.sq.md) · [Македонски](ISSUES_GOOD_FIRST.mk.md) · [Esperanto](ISSUES_GOOD_FIRST.eo.md) · [Latina](ISSUES_GOOD_FIRST.la.md)

- [ ] Çevrimdışı çalışan bir PDF üst veri denetimi ekleyin (Info sözlüğü, XMP, üretici, oluşturma ve değiştirme tarihleri, artımlı güncellemeler)
- [ ] HEIC ve AVIF'teki Exif bloğu için bayt taramasını, düzgün bir ISO BMFF öğe aramasıyla (`iinf`, `iloc`) değiştirin ve testler ekleyin
- [ ] Açıkça etiketlenmiş bir ağ denetimi olarak RDAP alan adı yaşı sorgusu ekleyin (her sunucuyu tanımlayıcıda ve `connect` içinde bildirin ve nelerin gönderildiğini belgeleyin)
- [ ] C2PA imzalarını Web Crypto ile doğrulayın (COSE_Sign1 ve sertifika zinciri), kamuya açık c2pa-rs örnek dosyalarına karşı test edin
- [ ] EXIF bulgusundaki GPS konumu için `geo:` ve OpenStreetMap bağlantıları ekleyin (yalnızca kullanıcı tıkladığında açılır)
- [ ] Hata düzeyi haritasını geliştirin: birden çok kalite düzeyi ve bir yükseltme kaydırıcısı, üretilmiş resimlerde testlerle
- [ ] Çevrimdışı bir ses üst veri denetimi ekleyin (ID3, MP4 etiketleri, Vorbis yorumları)
- [ ] Kullanıcının yayımlamadan önce temiz bir kopya kaydedebilmesi için bir resmi EXIF, XMP ve IPTC olmadan yeniden kodlayan bir yardımcı ekleyin
- [ ] Arayüzün makine yazımı çevirilerini (fr, de, es, it, pt, hu) gözden geçirin ve ana dili konuşan birinin söylemeyeceği yerleri düzeltin
- [ ] Yönlendirme zincirlerini izleyen, katılım isteğe bağlı, kendi sunucunuzda barındırılan bir yardımcıyı araştırın (bir web sayfası bunu yapamaz) ve kod yazmadan önce tasarımla bir konu açın

Hepsini GitHub'da `scripts/create_issues.sh` ile oluşturun (`gh` CLI gerekir).
