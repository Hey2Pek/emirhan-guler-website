# Emirhan Güler

Yeni DESIGN.md temelinde sade, statik Astro + TypeScript şablonu.

Ana proje: `C:\Users\emirh\Desktop\projeler\websitesi`. Yerel site bu klasörden `npm run dev` ile `http://localhost:4321/` adresinde açılır. Başlangıçta terminalde proje yolu yazdırılır. Başka klasördeki çalışma kopyasından eski dosyaları ana projeye topluca kopyalamayın; önce değişen dosyaları karşılaştırın.

Türkçe sayfalar: /, /apps/colorhop/, /apps/hydra/, /apps/lotus/, /contact/.
İngilizce sayfalar: /en/, /en/apps/colorhop/, /en/apps/hydra/, /en/apps/lotus/, /en/contact/.
ColorHop tanıtımı ve gerçek oyun görselleri /apps/colorhop/ ve /en/apps/colorhop/ adreslerindedir. Oyun gizlilik sayfaları /apps/colorhop/privacy/ ve /en/apps/colorhop/privacy/ adreslerindedir. Site ve iletişim formunun ayrı bildirimi /privacy/ ve /en/privacy/ adreslerindedir. Toplam 14 statik sayfa bulunur. ColorHop içeriği src/data/colorhop.ts, oyun gizlilik metni src/data/colorhop-privacy.ts, site bildirimi src/data/website-privacy.ts içindedir. Ortak politika görünümü src/components/PrivacyPage.astro bileşenidir.
Kök adres varsayılan olarak Türkçe açılır. Üst bardaki TR / EN seçici, aynı sayfanın diğer dildeki karşılığına gider; bölüm bağlantısı ve sorgu parametreleri korunur. Her dilde gezinme o dilin adreslerinde kalır. Dil seçici mobilde menü kapalıyken de görünür.
Ana sayfada ad, unvan, mobil / web uygulamaları ve yapay zekâ çalışmalarını anlatan tanıtım bulunur. Uygulama galerisinde Colorhop, Hydra ve Lotus birlikte görünür; yan logo düğmeleri, yön okları, klavye veya dokunarak yatay kaydırma ile öndeki uygulama değişir. İsim sekmeleri kaldırılmıştır. Üst menüde Uygulamalar açılır paneli kullanılır. Uygulama sayfalarında başlık bulunur; mağaza bağlantısı yalnızca gerçek URL sağlandığında gösterilir. Yakında durum metinleri kaldırılmıştır.
Üst alanda uygulama duyuru şeridi ve ortalanmış yuvarlak menü bulunur; isim veya kişisel logo kullanılmaz. Tanıtımda daha büyük başlık, uygulama ve e-posta bağlantıları; uygulama alanında pastel dekoratif küreler ve halkalar kullanılır. İletişim, sayfa sonunda küçük bir e-posta bağlantısı olarak yer alır.
İçerik: src/data/profile.ts ve src/data/apps.ts. Çeviriler ve dil adresleri: src/data/i18n.ts. Ortak sayfa şablonları: src/components/HomePage.astro, ContactPage.astro ve AppPage.astro. Tasarım tokenları: src/styles/global.css.
Ana sayfanın tanıtımı solda, kullanıcıya benzeyen ve bilgisayarda çalışan 2D oyun karakteri sağda yer alır. Mobilde karakter metnin üstüne geçer. Kaynak görsel src/assets/emirhan-developer-game.png, üretim istemi docs/character-prompt.md içindedir. Astro farklı boyutlarda WebP çıktıları üretir. Hafif bekleme hareketi CSS ile uygulanır; hareket azaltma tercihi açıkken durur.
ColorHop için sağlanmış gerçek logo kullanılır. Hydra ve Lotus için nötr harf yer tutucuları bulunur; gerçek logolar src/data/apps.ts içindeki logo alanlarına public/ altındaki dosya yolları yazılarak eklenebilir.
Waldenburg sağlanmadığı için belgede önerilen EB Garamond kullanılır. EB Garamond'un en hafif mevcut 400 kesiti ve Inter fontları yerel sunulur. Atmosferik geçişler CSS ile oluşturulmuştur.

Çalıştırma: ana proje klasöründe npm install, ardından npm run dev. Kaynak değişiklikleri otomatik görünür. 4321 doluysa komut hata verir; başka porta sessizce geçmez.
Kontrol: npm run check.
İletişim davranış kontrolleri: npm run test:contact.
Dil ve statik rota kontrolleri: npm run build ardından npm run test:i18n.
Derleme: npm run build.
Önizleme: npm run preview. Önce otomatik derleme yapılır; ardından güncel dist/ çıktısı aynı 4321 adresinde açılır. Dev ve preview aynı anda çalıştırılmaz.
Cloudflare Pages yayın klasörü: dist/.
Yayınlama yapılmamıştır. Üretim alan adı `https://emirhan-guler.com` olarak yapılandırıldı.
GitHub, Cloudflare Pages ve Natro kurulum adımları: [yayın kılavuzu](docs/cloudflare-pages.md).

## Mesaj gönderimi

İletişime geç ve Mesaj gönder bağlantıları /contact/ sayfasını açar. Yalnızca mesaj zorunludur; ad, e-posta ve konu isteğe bağlıdır. Gönderici e-posta bırakırsa yanıt adresi olarak iletilir.
İngilizce arayüzde bu bağlantılar /en/contact/ sayfasını açar. Form etiketleri, açıklamalar, doğrulama, bekleme, başarı ve hata bildirimleri seçili dile göre gösterilir.

FormSubmit'in AJAX uç noktası kullanılır; sunucu veya gizli anahtar gerekmez. Alıcı ve bağlantılar src/data/contact.ts içindedir. Gönderilen mesaj FormSubmit tarafından işlenir. FormSubmit'in varsayılan spam / CAPTCHA ayarları devre dışı bırakılmamıştır.

**Etkinleştirme gerekir:** Formu ilk kez gönderince alıcıya doğrulama e-postası gelir. emrhngler@gmail.com adresindeki FormSubmit doğrulama bağlantısı onaylanmalıdır. Doğrulama tamamlanmadan gerçek teslimatın çalıştığı varsayılmamalıdır. Site alan adı değiştiğinde hizmet yeniden doğrulama isteyebilir.

Gerçek alıcıya test mesajı gönderilmedi ve gelen kutusunda teslim doğrulanmadı. Otomatik kontroller sahte ağ yanıtlarıyla çalışır. Hizmet onay vermedikçe başarı mesajı gösterilmez; hatalarda form temizlenmez. İlk etkinleştirme ve sonrasında gerçek bir teslim testi kullanıcı tarafından tamamlanmalıdır.

Kaynaklar: https://formsubmit.co/ ve https://formsubmit.co/documentation.
