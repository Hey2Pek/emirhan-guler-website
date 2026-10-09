# AGENTS.md — Emirhan Güler Kişisel Site

Bu dosya, bu depoda çalışan kodlama ajanlarının uygulama kurallarını belirler. Amaç: Emirhan Güler'in kişisel tanıtımını, çalışmalarını ve uygulamalarını gösteren; Cloudflare Pages üzerinde statik yayımlanabilen bir site geliştirmek.

## 1\. Başlamadan önce

* Ana proje ve yerel önizleme kaynağı `C:\Users\emirh\Desktop\projeler\websitesi` klasörüdür. Başka klasörde çalışılıyorsa önce ana projeyle dosya farklarını kontrol et; daha yeni değişikliklerin üzerine eski çalışma kopyasını topluca yazma. Çalışan önizlemenin başlangıç çıktısındaki proje yolunu doğrula ve `localhost:4321` adresini kullan.

* Proje kökündeki `DESIGN.md` dosyasını tamamen oku. Görsel sistem, sayfa düzeni, içerik ve etkileşim kuralları için ana referans budur.
* Kullanıcının en güncel açık talimatını esas al; bu dosya ve `DESIGN.md` kullanıcının kararlarının yerine geçmez.
* Mevcut kodu, `package.json` dosyasını, paket yöneticisini ve komutları incele. Çalışan bir proje varsa mevcut yapıyı koru.
* Sıfırdan başlanıyorsa bu kapsam için **Astro + TypeScript ve statik çıktı** tercih et. Mevcut projeyi yalnızca bu öneri nedeniyle yeniden yazma.
* İstenilen işe uygun kısa bir uygulama sırası belirle ve doğrudan çalışmaya başla. Rutin dosya, bileşen ve stil kararları için sürekli kullanıcı onayı isteme.
* Görsel veya uygulama bilgisi eksikse aşağıdaki yer tutucu kurallarıyla ilerle. Eksik bilgiler tasarımın tamamlanmasını engellememeli.

## 2\. İlk sürümün kapsamı

Aşağıdaki sayfaları oluştur:

|URL|Görev|
|-|-|
|`/`|Tanıtım, hakkımda, uygulama önizlemeleri, çalışmalar, deneyim ve iletişim|
|`/apps/`|Colorhop ve Hydra'nın listesi|
|`/apps/colorhop/`|Colorhop için uygulama detay şablonu|
|`/apps/hydra/`|Hydra için uygulama detay şablonu|

Ana sayfada `about`, `work` ve `contact` bölüm kimliklerini kullan. Alt sayfalardan bu bölümlere `/#about`, `/#work`, `/#contact` ile ulaşılabilsin.

Ana sayfa doğal şekilde kaydırılmalı. Apps menü öğesi ve uygulama detayları bağımsız sayfalara gitmeli. Her alt URL doğrudan açılmalı ve yenilendiğinde çalışmalı.

Önce tüm sayfaların tasarımını ve gezinmesini tamamla; gerçek uygulama içerikleri daha sonra eklenecek. İstenmedikçe hesap sistemi, ödeme, blog, yönetim paneli, veritabanı veya uygulamaların çalışan web sürümünü ekleme.

## 3\. Tasarımın uygulanması

* Renkleri, tipografi ölçülerini, köşe yarıçaplarını ve boşlukları ortak tokenlarla yönet. Sayfalarda rastgele yeni stiller üretme.
* Üst menü, alt bilgi, düğmeler, uygulama kartı ve uygulama detay düzeni tekrar kullanılabilir olmalı.
* Colorhop ve Hydra için ayrı ayrı kopyalanmış iki büyük sayfa yerine ortak detay şablonu ve merkezi uygulama verisi kullan.
* Astro kullanılıyorsa mümkün olduğunca statik bileşenler kullan. JavaScript'i mobil menü ve gerçekten gereken etkileşimlerle sınırla.
* Sade CSS yeterliyse yeni UI kütüphanesi ekleme. Mevcut stil altyapısı varsa onunla devam et.
* Tasarımın okunabilirliğini ve mobil kullanımını önemse
* Site metninde framework, hosting veya ajan çalışma ayrıntılarını anlatma.

## 4\. İçerik ve doğruluk kuralları

Profil ve çalışma bilgileri için `DESIGN.md` içindeki doğrulanmış başlangıç bilgilerini kullan. Kullanıcı daha güncel bir CV veya içerik sağlarsa ilgili bölümleri buna göre güncelle.

* Emirhan Güler'i mezun olarak tanıt. Tamamlanan stajları mevcut iş gibi gösterme.
* Projelerde verilen gerçek adları ve kapsamı koru; doğrulanmamış başarı veya uzmanlık iddiası ekleme.
* Telefon numarasını kendiliğinden yayımlama. Gerçek fotoğraf sağlanmadıysa portre üretme.
* Kullanıcıya ait gerçek URL verilmediyse GitHub, proje demosu veya indirme bağlantısı uydurma.
* CV indirme bağlantısını yalnızca PDF yayın dosyalarına gerçekten eklendiğinde göster.
* İlk sürüm Türkçe olsun; çalışmayan dil veya tema seçicisi ekleme.

**Colorhop ve Hydra için şu anda yalnızca adları ve App Store'da yayımlanma planı biliniyor.** İsimlerinden uygulamanın türünü, özelliklerini, fiyatını, yayın tarihini veya cihaz desteğini çıkarma.

* Uygulama açıklaması yoksa tasarım sürümünde açık bir yer tutucu kullan.
* Eksik ikon için harf veya nötr geometrik işaret kullan; gerçek uygulama logosu gibi sunma.
* Özellik ve ekran görüntüsü alanlarını tasarla, fakat gerçek özellik veya uygulama ekranı uydurma.
* Puan, yorum, indirme sayısı ve kullanıcı istatistiği üretme.
* Yayın sürümünde gerçek içerik eklenmemiş özellik kartlarını ve boş galeri alanlarını gizle; uygulama adı ve dürüst Yakında durumu kalabilir.

## 5\. App Store ve bağlantı davranışı

* Henüz verilmemiş mağaza URL'sini `null` olarak tut.
* URL yokken **App Store'da yakında** durum metnini göster; çalışan indirme bağlantısı gibi davranmasın.
* Gerçek URL sağlandığında **App Store'da görüntüle** bağlantısını etkinleştir.
* Mağazada yayımlandığı doğrulanmadan **Yayında** durumu kullanma.
* Boş URL, sahte mağaza adresi ve `href="#"` ile çalışanmış gibi görünen düğme oluşturma.
* Destek için gerçek e-posta bağlantısı kullan. Form gönderimi kurulmadıysa iletişim formu ekleme.
* Gizlilik politikası sayfasını veya metnini tahmin ederek hazırlama; gerçek politika sağlandığında bağlantısını ekle.

## 6\. İçerik ve dosya organizasyonu

Profil, uygulamalar ve seçilmiş çalışmalar bileşenlerden ayrı içerik dosyalarında tutulmalı. Astro + TypeScript ile yeni bir proje için aşağıdaki yapı önerilir; mevcut proje varsa eşdeğer yapısını kullan:

* `src/data/profile.ts`: profil, deneyim ve sosyal bağlantılar.
* `src/data/apps.ts`: uygulamalar, özellikler, görseller, mağaza ve destek bilgileri.
* `src/data/projects.ts`: seçilmiş çalışmalar.
* `src/layouts/`: ortak sayfa düzeni ve metaveri.
* `src/components/`: tekrar kullanılan arayüz bileşenleri.
* `src/pages/`: sayfalar ve statik uygulama rotaları.
* `src/styles/`: tokenlar ve ortak stiller.
* `public/`: yayımlanması amaçlanan görseller ve isteğe bağlı CV.

`DESIGN.md` içindeki `AppContent` yapısını esas al. Yeni bir uygulama eklemek veya App Store linkini değiştirmek sayfa şablonunu yeniden yazmayı gerektirmemeli.

## 7\. Statik yayınlama

* Hedef Cloudflare Pages'tir; kullanıcı istemedikçe farklı hosting sağlayıcısına geçme.
* Siteyi zorunlu sunucu, SSR veya ücretli servis bağımlılığı olmadan çalışacak şekilde hazırla.
* Tüm rotaların statik yayın çıktısında karşılığı olsun. Astro'nun dinamik uygulama rotaları kullanılıyorsa uygulama verisinden gerekli statik yolları üret.
* Git bağlantısı veya public repo zorunluluğu koyma; özel repo ve Direct Upload seçeneklerini koru.
* Paket komutlarını ve build çıktı klasörünü gerçek proje yapılandırmasına göre bildir. Astro'nun varsayılanı değişmediyse çıktı `dist/` olur.
* Yayın dosyalarına kaynak CV dışında özel dosyalar veya erişim anahtarları ekleme; yalnızca kullanıcıya sunulması amaçlanan varlıkları koy.
* Bu dosya tek başına yayınlama talimatı değildir. Kullanıcı siteyi yayımlamayı istediğinde mevcut yetki ve hedef doğrultusunda ilerle.

## 8\. Kontroller ve teslim

İşin kapsamına uygun kontrolleri tamamla:

1. Mevcut build komutunu çalıştır. Projede tanımlı tip veya lint kontrolleri varsa ilgili olanları çalıştır.
2. Ana sayfa, Apps listesi ve iki detay URL'sini kontrol et; doğrudan açılış ve yenileme çalışmalı.
3. Yaklaşık 360, 768 ve 1280 px genişliklerde görünümü incele. Yatay taşma, kesilen başlık ve menü sorunlarını düzelt.
4. Mobil menüyü, klavye odağını, bölüm bağlantılarını ve gerçek dış bağlantıları kontrol et.
5. App Store URL'si yokken ve gerçek URL girildiğinde doğru davranışı doğrula.
6. Yer tutucuların gerçek ürün bilgisi gibi görünmediğini, kırık görsel veya sahte eylem olmadığını kontrol et.

Görsel düzenlemeler için uygulamayı tekrar eden gereksiz testler yazma. Durum veya bağlantı mantığı gibi anlamlı davranışlar gerekiyorsa odaklı kontroller kullan. Çalıştırılamayan bir kontrolü yapılmış gibi bildirme.

Teslimde kısa biçimde şunları belirt: tamamlanan sayfalar, kontrol sonucu, gerçek içerik bekleyen alanlar, çalıştırma/build komutları ve yayın çıktı klasörü. App Store linkleri ve ekran görüntüleri eksik olsa da tasarım ve gezinme tamamlanmış olmalı.
