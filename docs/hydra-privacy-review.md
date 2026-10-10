# Hydra web tanıtımı ve gizlilik incelemesi

Tarih: 10 Ekim 2026. Bu dosya yayın metni değildir; sürüm öncesi kontrol notudur.

## Uygulanan kapsam

- Mevcut Astro/statik rota, üst menü, alt bilgi ve tasarım tokenları korundu.
- ColorHop’un mevcut detay sayfası ortak ProductPage şablonuna taşındı; ColorHop içeriği ve gerçek görselleri korundu.
- Hydra için Türkçe/İngilizce tanıtım ve bağımsız gizlilik rotaları eklendi.
- Ana sayfa ve uygulama menüsü aynı apps verisindeki gerçek Hydra logosunu kullanır.
- Gerçek App Store URL’si verilmediği için appStoreUrl null kaldı; bir indirme veya yayın iddiası yok.
- Kullanıcının gerçek şehir/profil bilgileri yayımlanmadı. Gerçek Android uygulamasından örnek verilerle ana ekran, su ekleme, egzersiz ve haftalık analiz görüntüleri alındı; açıklamalı galeriye eklendi. Çekim öncesinde yerel veritabanı yedeklendi ve çekim sonrasında birebir geri yüklendi. Gizli yedekler web deposuna konulmadı.
- Kullanıcı onayıyla hedef kitle 18+ yetişkinler, ilk mağaza yayın planı Türkiye + ABD olarak netleştirildi. Mağaza içerik derecelendirmesi kullanım yaşından ayrı açıklandı; 9+ çocuklar için hesaplama doğrulaması gibi sunulmadı.
- Mevcut uygulamada teknik yaş engeli ve doğrulanabilir ebeveyn onayı olmadığı politikada açıkça belirtiliyor. Yaşın doğrudan baz hedef girdisi olduğu yönündeki eski ifade kaldırıldı.
- Kullanıcı website değişikliklerinin commit/push işlemini onayladı; EAS build veya uygulama mağazası ayarı değişikliği bu kapsamda değil. Cloudflare Pages dağıtımı mevcut Git entegrasyonuyla yürür.

## Gizlilik metninin kod dayanağı

İncelenen uygulama: C:/Users/emirh/Desktop/projeler/Water app/hydra-app.

- src/store/useAppStore.ts: profil, içecek/egzersiz kayıtları, günlük geçmiş, tercihler; yerel Zustand/AsyncStorage depolaması ve resetAll.
- src/core/location/locationService.ts ve ilgili görevler: isteğe bağlı ön plan konumu, ters adres çözümleme, ayrı arka plan seyahat izni ve sistemin izin verdiği kontroller.
- Hava durumu servisi: Open-Meteo tahmin isteğinde dört ondalıklı enlem/boylam; elle şehir aramasında arama metni. Bu akış yalnız şehir adı paylaşımı veya anonim veri olarak tanımlanmadı.
- Bildirimler cihazda yerel planlanır; geliştiriciye gönderilen uzaktan push token akışı görülmedi.
- Dil ilk açılışta cihazdan okunur, ayrı yerel tercih olarak tutulur. Profil sıfırlama dil tercihini mutlaka silmez.
- Mevcut bağımlılık ve servislerde geliştirici profil sunucusu, reklam ya da uygulama içi analiz SDK’sı görülmedi.
- E-posta destek saklama süresi yeni bir sayı üretilmeden sitenin mevcut 12 aylık ortak değeriyle eşlendi. Bu süre operasyonel olarak da uygulanmalıdır.

## Dünya çapında yayın öncesi açık kontroller

Bu metin tüm ülkelerde otomatik hukuki uyum garantisi değildir. Veri işleyişine dayalı bir taslaktır; aşağıdaki konular yayın sahibinin/hukuk danışmanının teyidini gerektirir.

1. **Yaş ve çocuk gizliliği — uygulama yayını öncesi açık:** Hedef kitle artık 18+ yetişkinlerdir. Ancak uygulama bu sınırı teknik olarak uygulamıyor; politika değişikliği bu eksikliği çözmez. Profil ve konum/veri aktarımından önce yaş/uygunluk akışı uygulanmalı, mevcut reşit olmayan kullanıcılar değerlendirilmelidir. App Store yaş derecelendirmesi ile ürünün yetişkin kullanım sınırı tutarlı biçimde sunulmalı; çocukların konum/sağlık verisi için gereken korumalar ayrıca değerlendirilmelidir.
2. **Uygulama içi erişim:** Bu web gizlilik URL’si App Store Connect metadata alanına ve uygulamada kolay erişilen bir gizlilik bağlantısına eklenmeli. Bu çalışma yalnız web deposunu değiştirir; uygulama içine bağlantı eklenmedi.
3. **Mağaza beyanları ve ülkeler:** App Store Connect dağıtım ülkeleri ilk sürüm için Türkiye ve ABD olarak ayrıca ayarlanmalı; website politikası bunu değiştirmez. App Privacy/Data Safety formları, izin açıklamaları ve arka plan konum beyanları gerçek ağ akışıyla tek tek eşleştirilmeli. Yerel tutulan kayıt ile üçüncü tarafa gönderilen koordinat birbirinden ayrılmalı. ABD çocuk gizliliği ve sağlık uygulaması kuralları ile KVKK kapsamı için hukuk incelemesi yapılmalı; iki ülkeyle sınırlama otomatik uyum sağlamaz.
4. **Konumdan önce açıklama:** Koordinatların Open-Meteo’ya iletildiği, isteğe bağlı arka plan özelliği ve kapatma yolu kullanıcıya aktarım öncesinde açıkça anlatılmalı. Sistem izni tek başına her mevzuatta özel nitelikli veri rızası veya tüm aydınlatma yükümlülüğü sayılmaz.
5. **Uluslararası işlemler:** Sağlayıcıların güncel sözleşmeleri, veri işleme rolleri, aktarım mekanizmaları, gerekli olabilecek KVKK/GDPR yükümlülükleri, temsilci ve ek veri sorumlusu iletişim bilgileri teyit edilmeli. Doğrulanmamış SCC, yeterlilik kararı veya yerel sunucu garantisi yazılmadı.
6. **Yedekler:** Uygulama verileri sağlıkla ilgili çıkarımlar barındırabilir. iOS/Android yedekleme kapsamı, gerekli yedek hariç tutma ayarları ve Apple sağlık verisi kuralları uygulama tarafında ayrıca incelenmeli. Ayrı şifreli veri kasası varmış gibi iddia edilmedi.
7. **Open-Meteo lisansı:** Ücretsiz uç noktanın kullanım şartları ticari kullanımı sınırlar. Ücretli ürün/reklam/abonelik veya ticari tanıtım kapsamı için uygun ticari plan/lisans ve atıf koşulları doğrulanmalı. Bu çalışmada sağlayıcı/abonelik değiştirilmedi.
8. **Operasyon:** Destek e-postalarının silme takvimi, hak taleplerinin cevaplanması ve veri ihlali müdahalesi uygulanabilir prosedürlere bağlanmalı. Mevcut posta adresi yayımlandı; fiziksel adres/temsilci gerekiyorsa gerçek bilgiyle tamamlanmalı.
9. **Yeni SDK veya servis:** Reklam, analiz, hesap, bulut yedekleme veya uzaktan bildirim eklenecekse bu politika ve mağaza beyanları yeni sürümden önce güncellenmeli.

## Başvurulan birincil kaynaklar

- Apple App Review Guidelines, 5.1 Privacy ve sağlık/konum hükümleri: https://developer.apple.com/app-store/review/guidelines/#privacy
- Open-Meteo Terms & Privacy: https://open-meteo.com/en/terms
- KVKK aydınlatma yükümlülüğü: https://www.kvkk.gov.tr/Icerik/2033/Aydinlatma-Yukumlulugu-
- Avrupa Komisyonu veri koruma/birey hakları: https://commission.europa.eu/law/law-topic/data-protection/information-individuals_en
- FTC COPPA sık sorulan sorular (mağaza derecelendirmesinden ayrı çocuk gizliliği değerlendirmesi): https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions
- Platform/e-posta sağlayıcıları: https://www.apple.com/legal/privacy/ ve https://policies.google.com/privacy

## Kullanıcı incelemesi

- /apps/hydra/ ve /en/apps/hydra/
- /apps/hydra/privacy/ ve /en/apps/hydra/privacy/
- Ana sayfa uygulama carousel’inde Hydra logosu
- ColorHop detay ve gizlilik sayfalarının korunması
- Kullanıcı Türkçe/İngilizce politika güncellemesinden sonra website çalışmasının GitHub’a push edilmesini onayladı. Uygulamanın teknik yaş akışı, mağaza ülke ayarları ve diğer yayın öncesi açık kontroller bu website değişikliğinin dışında kalır.
