import type { Locale } from './i18n';
import { profile } from './profile';
import { supportRetentionMonths, type PrivacyDocument } from './privacy';

const links = [
  { label: 'Open-Meteo — Terms & Privacy', href: 'https://open-meteo.com/en/terms' },
  { label: 'Apple — Privacy Policy', href: 'https://www.apple.com/legal/privacy/' },
  { label: 'Google — Privacy Policy', href: 'https://policies.google.com/privacy' },
];

export const hydraPrivacy = {
  tr: {
    title: 'Hydra Gizlilik Politikası',
    updated: 'Son güncelleme: 10 Ekim 2026',
    back: 'Hydra’ya dön',
    contents: 'Bu sayfada',
    intro: 'Bu politika, Hydra su içme hatırlatıcısının kişisel verileri nasıl kullandığını açıklar. Hydra hesap açmadan çalışır; profil ve içecek kayıtları uygulama depolamasında cihazınızda tutulur. İsteğe bağlı konum ve hava durumu özellikleri ise aşağıda açıklanan harici hizmetleri kullanır. Web sitesinin ayrı bir gizlilik politikası vardır.',
    sections: [
      {
        id: 'controller', title: 'Geliştirici ve iletişim',
        paragraphs: [
          'Hydra’nın geliştiricisi ve geliştiriciye gönderdiğiniz destek taleplerinden sorumlu kişi Türkiye’de bulunan Emirhan Güler’dir. Gizlilik soruları ve hak talepleri için ' + profile.email + ' adresine yazabilirsiniz.',
          'Bu politika Hydra’nın mevcut işleyişini kapsar. İşletim sistemi, uygulama mağazası, e-posta ve hava durumu sağlayıcıları kendi hizmetlerindeki işlemler bakımından kendi politikalarını uygular.',
        ],
      },
      {
        id: 'audience', title: 'Hedef kitle ve ilk yayın kapsamı',
        paragraphs: [
          'Hydra, 18 yaş ve üzerindeki yetişkinlerin günlük su içme alışkanlıklarını takip etmesi için tasarlanmıştır; 18 yaş altındaki kişilere yönelik bir hizmet değildir. İlk mağaza yayını Türkiye ve Amerika Birleşik Devletleri için planlanmaktadır. Güncel indirilebilirlik, ilgili uygulama mağazasındaki ülke ve bölge ayarlarına bağlıdır; bu politika tek başına bir konum veya erişim engeli uygulamaz.',
          'Mağazanın içerik yaş derecelendirmesi, Hydra’nın hedef kullanıcı yaşından ayrıdır. Örneğin mağazada 9+ görünmesi, su hedefi hesaplamalarının çocuklar için doğrulandığı veya çocuk kullanımına uygun olduğu anlamına gelmez.',
        ],
      },
      {
        id: 'local-data', title: 'Cihazda tutulan profil ve kayıtlar',
        paragraphs: [
          'Girdiğiniz yaş, cinsiyet, kilo, boy, günlük aktivite, egzersiz süresi, terleme düzeyi, kafein ve alkol tercihleri, uyanma ve uyuma saatleri ile şehir bilgisi profilinizde cihazda tutulur. Bu alanların tümü her hedef hesaplamasında kullanılmaz; mevcut baz su hedefi yetişkinlere yönelik bir tahmindir ve yaşa göre çocuklara özel hesaplama yapmaz. İçecek türü ve miktarı, su içme zamanları, egzersiz türü, süre, yoğunluk ve isteğe bağlı mesafe veya tempo gibi bilgiler; hedefler, günlük geçmiş ve seri bilgileriyle birlikte cihazda tutulur.',
          'Özel bardaklar, hatırlatıcı ve odak modu ayarları, dil tercihi, son konum ve hava durumu uyarlaması için gereken kayıtlar da yerel olarak saklanır. Bu bilgiler sağlık ve günlük yaşamınız hakkında çıkarım yapılmasına imkân verebilir; paylaşırken dikkatli olun.',
          'Mevcut Hydra sürümünde bu profil ve günlük kayıtlarını alan bir geliştirici sunucusu, kullanıcı hesabı, reklam ağı veya uygulama içi analiz hizmeti yoktur. Profiliniz ve içecek ya da egzersiz geçmişiniz hava durumu isteğine eklenmez. Temel kayıt özellikleri internet bağlantısı olmadan çalışabilir.',
        ],
      },
      {
        id: 'location', title: 'İsteğe bağlı konum ve hava durumu',
        paragraphs: [
          'Konum uyarlamasını açarsanız Hydra, sistem izniyle cihazın mevcut veya yakın zamanda bilinen konumunu alabilir ve şehrinizi bulmak için işletim sisteminin ters adres çözümleme hizmetini kullanabilir. Konum izni vermeden şehir seçebilir veya hava durumu uyarlamasını kullanmayabilirsiniz.',
          'Hava tahmini için Open-Meteo’ya enlem ve boylam gönderilir. Mevcut istekler koordinatları dört ondalık basamakla iletir; bu nedenle yalnızca şehir adının ya da anonim bir bölgenin paylaşıldığı varsayılmamalıdır. Şehri elle ararsanız arama metni Open-Meteo’nun şehir arama hizmetine gönderilir.',
          'Ağ bağlantısı sırasında sağlayıcı IP adresi ve teknik istek bilgilerini de görebilir. Open-Meteo; sıcaklık, hissedilen sıcaklık ve bağıl nem değerlerini döndürür. Hydra bunları günlük hedef için bir tahmin girdisi olarak kullanır. Sağlayıcının işleme ve saklama koşulları aşağıdaki bağlantıda yer alır; geliştirici bu hizmetin kayıtlarını yönetmez.',
          'Şehir çözümlemesinde kullanılan platform hizmetleri de konum verisini kendi koşulları kapsamında işleyebilir. Konum ve hava durumu özelliğini uygulama ayarlarından kapatabilir; sistem konum iznini cihaz ayarlarından geri alabilirsiniz.',
        ],
      },
      {
        id: 'background', title: 'Arka planda seyahat algılama',
        paragraphs: [
          'Otomatik seyahat algılama ayrı, isteğe bağlı bir özelliktir ve desteklenen cihazlarda arka plan konum izni gerektirir. Etkinleştirildiğinde uygulama, kayıtlı bölgeden çıkış gibi sistem olayları ve sistemin izin verdiği arka plan kontrolleriyle yer değişikliğini değerlendirebilir; yeni konumun hava durumunu alarak günün kalanına ilişkin tahmini güncelleyebilir.',
          'Bu özellik sürekli bir rota veya egzersiz GPS kaydı oluşturmak için tasarlanmamıştır. Kontrollerin zamanı ve çalışması işletim sistemine bağlıdır. Özelliği uygulamadan kapatabilir ve arka plan konum iznini sistem ayarlarından kaldırabilirsiniz. Kapattığınızda seyahat algılama için kayıtlı arka plan görevleri durdurulur.',
        ],
      },
      {
        id: 'notifications', title: 'Hatırlatıcılar ve dil',
        paragraphs: [
          'Su hatırlatıcıları cihazda planlanan yerel bildirimlerdir. Mevcut uygulama bu amaçla geliştiriciye bir uzaktan bildirim belirteci göndermez. Bildirim izni isteğe bağlıdır; sıklığı ve odak modunu uygulamadan, izin ve kilit ekranı görünürlüğünü sistem ayarlarından yönetebilirsiniz.',
          'İlk açılışta cihazın dil bilgisi yerel olarak okunur: Türkçe cihazlarda Türkçe, diğer dillerde İngilizce seçilir. Sonrasında uygulama ayarlarından dilinizi değiştirebilirsiniz. Dil seçimi için ayrı bir ağ isteği yapılmaz.',
        ],
      },
      {
        id: 'support', title: 'Destek mesajları, amaçlar ve hukuki dayanak',
        paragraphs: [
          'Bize e-posta gönderirseniz e-posta adresiniz, mesajınız ve eklediğiniz ekran görüntüsü veya diğer dosyalar destek talebini yanıtlamak için Gmail üzerinden işlenir. Profil veya sağlık bilgilerinizi göndermeniz zorunlu değildir; gerekli olmayan bilgileri ve ekran görüntülerindeki kişisel ayrıntıları paylaşmamanızı öneririz.',
          'Yerel profil ve kayıtların kullanım amacı seçtiğiniz su takibi ve hedef tahmini özelliklerini sunmaktır. Konum özellikleri seçiminize ve sistem izinlerine bağlıdır. Destek yazışmalarında, uygulanabilir hukuka göre, talebinize yanıt verilmesi ve hizmetin güvenliğinin sağlanmasına yönelik meşru menfaatler; zorunlu durumlarda hukuki yükümlülükler esas alınır. Kanunun ayrıca rıza gerektirdiği bir işlem için gerekli rıza ayrı olarak alınmalıdır; bu politikayı okumak veya bir işletim sistemi izni vermek her durumda bu rızanın yerine geçmez.',
          'Mevcut sürümde kişisel verilerin satılması, hedefli reklam için paylaşılması veya profil kayıtlarının pazarlama amacıyla geliştiriciye aktarılması söz konusu değildir. Kanunen zorunlu bir talep söz konusu olursa yalnızca geliştiricinin elinde bulunan ilgili destek kayıtları, gerekli kapsamda yetkili mercilere açıklanabilir.',
        ],
      },
      {
        id: 'providers', title: 'Hizmet sağlayıcılar ve uluslararası işleme',
        paragraphs: [
          'Open-Meteo hava durumu ve şehir araması; platform konum hizmetleri şehir çözümleme; Gmail ise sizin başlattığınız destek yazışmaları için kullanılır. Bu sağlayıcılar bulunduğunuz ülkeden farklı ülkelerde veri işleyebilir. Sağlayıcı politikaları aşağıda bağlantılanmıştır.',
          'Geliştiriciye gönderilmeyen yerel profil ve günlük kayıtları geliştirici tarafından bu sağlayıcılara aktarılmaz. Ancak izin verdiğiniz konum isteği ve kendiniz gönderdiğiniz destek mesajı yukarıda belirtilen alıcılara ulaşır. Cihazınızın yedekleme veya eşitleme özellikleri uygulama verilerini cihaz ya da bulut yedeğine dahil edebilir; bunları işletim sistemi hesabınızdan yönetmeniz gerekir.',
        ],
      },
      {
        id: 'retention', title: 'Saklama, silme ve güvenlik',
        paragraphs: [
          'Yerel bilgiler uygulama depolamasında, kullanımınıza ve silme işlemlerinize bağlı olarak tutulur. Uygulamadaki sıfırlama işlemi profil, günlük kayıtlar, hedef geçmişi ve konum/hava durumu kayıtlarını temizler. Ayrı saklanan dil tercihi kalabilir. Tüm yerel verileri temizlemek için cihazınızın uygulama verilerini silme seçeneklerini kullanabilirsiniz; uygulamayı kaldırmanın yedekler üzerindeki etkisi işletim sistemine bağlıdır.',
          'Sistem izinleri ve daha önce oluşturulmuş cihaz veya bulut yedekleri uygulama içi sıfırlamayla kendiliğinden kaldırılmaz. Destek yazışmaları, daha uzun saklama gerektiren bir hukuki yükümlülük veya uyuşmazlık olmadıkça, talep kapandıktan sonra en fazla ' + supportRetentionMonths + ' ay saklanır. Harici sağlayıcılar kendi saklama sürelerini belirler.',
          'Ağ istekleri HTTPS kullanır. Yerel kayıtlar işletim sisteminin uygulama depolamasında tutulur; Hydra ayrıca şifrelenmiş bir sağlık verisi kasası sunmaz. Cihaz erişimini ve kilit ekranı bildirimlerini korumanız önemlidir. Hiçbir depolama veya aktarım yöntemi mutlak güvenlik garantisi vermez.',
        ],
      },
      {
        id: 'rights', title: 'Seçimleriniz ve haklarınız',
        paragraphs: [
          'Konum, arka plan konumu ve bildirim izinlerini geri alabilir; ayarları değiştirebilir; yerel kayıtları sıfırlayabilirsiniz. İzinleri kapatmak temel su kaydını kullanmanıza engel değildir. Bu değişiklikler daha önce hukuka uygun yapılan işlemleri geriye dönük olarak ortadan kaldırmaz.',
          'Bulunduğunuz yere ve uygulanabilir hukuka göre verilerinize erişme, bilgi isteme, düzeltme, silme, işlemeyi sınırlandırma, itiraz, taşınabilirlik, rızayı geri çekme ve yetkili veri koruma kurumuna başvurma haklarınız olabilir. Türkiye’de KVKK kapsamındaki haklarınız da saklıdır. Hak kullanımı nedeniyle ayrımcılık yapılmaz.',
          'Talepleriniz için ' + profile.email + ' adresine başvurabilirsiniz. Yalnızca kimliğinizi ve talebinizi doğrulamak için gerekli bilgileri isteriz ve uygulanabilir yasal süreler içinde yanıtlarız. Geliştirici yerel profil kayıtlarını uzaktan göremez, düzeltemez veya silemez; bu kayıtların yönetimi cihazınız üzerinden yapılır. Sağlayıcının kendi kayıtlarına ilişkin talepler için ilgili sağlayıcıya da başvurmanız gerekebilir.',
        ],
      },
      {
        id: 'children', title: '18 yaş altı kullanıcılar ve çocuk gizliliği',
        paragraphs: [
          'Mevcut sürümde profil yaşı kullanıcı tarafından girilir; doğrulanmış yaş kontrolü, 18 yaş altı erişimini otomatik engelleyen bir mekanizma veya doğrulanabilir ebeveyn onayı akışı yoktur. Yalnızca bu politikada bir yaş sınırı belirtilmesi, teknik yaş doğrulaması veya hukuken gerekli ebeveyn onayı anlamına gelmez. Hydra çocuklara yönelik olarak pazarlanmaz.',
          'Bir çocuğun kişisel bilgilerinin geliştiriciye ulaştığını düşünüyorsanız ' + profile.email + ' adresine yazın. Talebi inceleyerek elimizdeki gerekli olmayan çocuk bilgilerini silmek ve gerekiyorsa diğer koruyucu işlemleri gerçekleştirmek için uygulanabilir hukuka göre hareket ederiz. Geliştirici, cihazda kalan profil veya günlük kayıtlarına uzaktan erişemez.',
          'Bir ebeveyn veya yasal temsilci, çocuğun paylaştığı bir destek mesajı hakkında bizimle iletişime geçebilir; cihazdaki kayıtları yerel silme seçenekleriyle kaldırabilir ve izinleri sistemden kapatabilir. Çocuğun konum veya sağlıkla ilgili bilgilerini gereksiz yere e-postayla göndermeyin. Uygulanabilir çocuk gizliliği kurallarının gerektirdiği hak ve korumalar saklıdır.',
        ],
      },
      {
        id: 'health-limits', title: 'Sağlık ve su hedefi tahminlerinin sınırları',
        paragraphs: [
          'Hydra genel yaşam alışkanlığı takibi sunar; tıbbi bir cihaz, teşhis veya tedavi hizmeti değildir. Günlük su hedefleri ile hava durumu ve egzersiz eklemeleri tahmindir; kişiye özel tıbbi sıvı ihtiyacını veya güvenli içme miktarını belirlemez. Hedefler çocuklar için doğrulanmış öneriler değildir.',
          'Bir sağlık uzmanının size verdiği sıvı önerisi veya kısıtlaması uygulama hedefinden önceliklidir. Böbrek veya kalp hastalığınız, sıvı kısıtlamanız, gebelik ya da emzirme gibi özel bir durumunuz varsa veya sıvı dengenizi etkileyen ilaçlar kullanıyorsanız uygulama hedefine dayanarak sıvı tüketiminizi değiştirmeden önce sağlık uzmanınıza danışın.',
        ],
      },
      {
        id: 'changes', title: 'Politika değişiklikleri',
        paragraphs: [
          'Uygulamanın veri işleyişi değişirse bu politika ve güncelleme tarihi yenilenir. Önemli değişiklikler için uygulanabilir hukukun gerektirdiği bildirim ve varsa yeniden rıza süreçleri izlenmelidir. Güncel metin bu sayfada yayımlanır.',
        ],
      },
    ],
    linksTitle: 'İlgili hizmetlerin politikaları', links, contact: 'Gizlilik hakkında iletişime geç',
  },
  en: {
    title: 'Hydra Privacy Policy',
    updated: 'Last updated: October 10, 2026',
    back: 'Back to Hydra',
    contents: 'On this page',
    intro: 'This policy explains how the Hydra water reminder uses personal information. Hydra works without an account; profile and drink records are kept in app storage on your device. Optional location and weather features use the external services described below. The website has its own privacy policy.',
    sections: [
      {
        id: 'controller', title: 'Developer and contact',
        paragraphs: [
          'Hydra is developed by Emirhan Güler, based in Türkiye, who is responsible for support requests sent to the developer. For privacy questions or rights requests, contact ' + profile.email + '.',
          'This policy covers Hydra’s current operation. Operating-system, app-store, email and weather providers apply their own policies to processing within their services.',
        ],
      },
      {
        id: 'audience', title: 'Intended audience and initial availability',
        paragraphs: [
          'Hydra is designed for adults aged 18 and over to track everyday drinking habits; it is not a service intended for people under 18. Initial app-store distribution is planned for Türkiye and the United States. Current download availability depends on the country and region settings in the relevant app store; this policy does not itself enforce a location or access restriction.',
          'An app store’s content age rating is separate from Hydra’s intended user age. For example, a 9+ store rating does not mean that water-goal calculations have been validated for children or are suitable for children’s use.',
        ],
      },
      {
        id: 'local-data', title: 'Profile and records on your device',
        paragraphs: [
          'Your age, gender, weight, height, everyday activity, exercise duration, sweating level, caffeine and alcohol preferences, waking and sleeping times, and city are kept in your on-device profile. Not all fields are used in every goal calculation; the current baseline water goal is an estimate intended for adults and does not perform age-specific calculations for children. Drink types and amounts, drinking times, exercise type, duration, intensity and optional distance or pace are kept on your device alongside goals, daily history and streaks.',
          'Custom cups, reminder and focus-mode settings, language preference, last location and records needed for weather adjustments are also stored locally. These details may reveal information about your health and everyday life; take care when sharing them.',
          'The current Hydra version has no developer backend receiving these profile or daily records, no user account, no advertising network and no in-app analytics service. Your profile and drink or exercise history are not included in weather requests. Basic logging can work without an internet connection.',
        ],
      },
      {
        id: 'location', title: 'Optional location and weather',
        paragraphs: [
          'When you enable location adaptation, Hydra may obtain your current or recently known device location with system permission and use the operating system’s reverse-geocoding service to identify your city. You can select a city without granting location access, or use the app without weather adaptation.',
          'Latitude and longitude are sent to Open-Meteo for a weather forecast. Current requests transmit coordinates to four decimal places; do not assume that only a city name or anonymous region is shared. If you search for a city manually, your search text is sent to Open-Meteo’s city-search service.',
          'The provider can also receive your IP address and technical request information when a connection is made. Open-Meteo returns temperature, apparent temperature and relative humidity. Hydra uses these as inputs to an estimated daily goal. The provider’s processing and retention terms are linked below; the developer does not manage that service’s logs.',
          'Platform services used to resolve a city may also process location under their own terms. You can turn off location and weather adaptation in the app and revoke system location permission in device settings.',
        ],
      },
      {
        id: 'background', title: 'Background travel detection',
        paragraphs: [
          'Automatic travel detection is a separate, optional feature requiring background location permission on supported devices. When enabled, the app can assess a location change through system events such as leaving a registered region and background checks allowed by the system. It may request weather for the new location to update the estimate for the remaining part of the day.',
          'This feature is not designed to create a continuous route or exercise GPS record. The timing and availability of checks depend on the operating system. You can disable the feature in the app and revoke background location permission in system settings. Disabling it stops registered background tasks used for travel detection.',
        ],
      },
      {
        id: 'notifications', title: 'Reminders and language',
        paragraphs: [
          'Water reminders are local notifications scheduled on your device. The current app does not send a remote push-notification token to the developer for this purpose. Notification permission is optional; you can manage frequency and focus mode in the app, and permission and lock-screen visibility in system settings.',
          'On first launch, the device language is read locally: Turkish is selected for Turkish-language devices, and English for other languages. You can change the language in app settings afterwards. Language selection does not require a separate network request.',
        ],
      },
      {
        id: 'support', title: 'Support, purposes and legal grounds',
        paragraphs: [
          'If you email us, your email address, message and any screenshots or other attachments you choose to send are processed through Gmail to answer your request. You do not need to send your profile or health information; please avoid sending unnecessary details or personal information visible in screenshots.',
          'Local profile and records are used to provide the water tracking and goal-estimation features you select. Location features depend on your choice and system permissions. For support correspondence, where applicable, the legal grounds are legitimate interests in responding to your request and maintaining service security, or a legal obligation where required. Where the law requires separate consent for processing, that consent must be obtained separately; reading this policy or granting an operating-system permission does not necessarily replace it.',
          'The current version does not sell personal information, share it for targeted advertising, or transmit profile records to the developer for marketing. If legally required, relevant support records actually held by the developer may be disclosed to competent authorities to the necessary extent.',
        ],
      },
      {
        id: 'providers', title: 'Providers and international processing',
        paragraphs: [
          'Open-Meteo is used for weather and city searches, platform location services for city resolution, and Gmail for support correspondence you initiate. These providers may process information in countries other than yours. Their policies are linked below.',
          'Local profile and daily records not received by the developer are not transferred by the developer to these providers. However, permitted location requests and support messages you send reach the recipients described above. Device backup or synchronisation features may include app data in device or cloud backups; manage these through your operating-system account.',
        ],
      },
      {
        id: 'retention', title: 'Retention, deletion and security',
        paragraphs: [
          'Local information remains in app storage according to your use and deletion actions. The app’s reset function clears the profile, daily records, goal history and location/weather records. The separately stored language preference may remain. To clear all local data, use your device’s app-data deletion options; the effect of uninstalling on backups depends on the operating system.',
          'System permissions and previously created device or cloud backups are not automatically removed by an in-app reset. Support correspondence is kept for up to ' + supportRetentionMonths + ' months after a request is closed, unless a legal obligation or dispute requires longer retention. External providers set their own retention periods.',
          'Network requests use HTTPS. Local records are held in operating-system app storage; Hydra does not provide a separately encrypted health-data vault. Protect device access and lock-screen notifications. No storage or transmission method can guarantee absolute security.',
        ],
      },
      {
        id: 'rights', title: 'Your choices and rights',
        paragraphs: [
          'You can revoke location, background-location and notification permissions, change settings, and reset local records. Disabling permissions does not prevent basic water logging. Changes do not retroactively undo processing that was lawful before the change.',
          'Depending on your location and applicable law, you may have rights to access, information, correction, deletion, restriction, objection, portability, withdrawal of consent and complaints to a competent data-protection authority. Rights under Türkiye’s KVKK also remain available where applicable. You will not be discriminated against for exercising your rights.',
          'Contact ' + profile.email + ' to make a request. We ask only for information necessary to verify your identity and request, and respond within applicable legal deadlines. The developer cannot remotely view, correct or delete your local profile records; those are managed on your device. For a provider’s own records, you may also need to contact that provider.',
        ],
      },
      {
        id: 'children', title: 'Users under 18 and children’s privacy',
        paragraphs: [
          'In the current version, profile age is entered by the user; there is no verified age check, mechanism that automatically blocks access for users under 18, or verifiable parental-consent flow. Stating an age limit in this policy alone is not technical age verification or legally required parental consent. Hydra is not marketed to children.',
          'If you believe a child’s personal information has reached the developer, contact ' + profile.email + '. We will review the request and act under applicable law to delete unnecessary children’s information we hold and take other protective steps where required. The developer cannot remotely access profile or daily records that remain on the device.',
          'A parent or legal guardian can contact us about a support message shared by a child, remove on-device records using local deletion options, and disable permissions in system settings. Please do not email a child’s location or health-related information unnecessarily. Rights and protections required by applicable children’s privacy laws remain unaffected.',
        ],
      },
      {
        id: 'health-limits', title: 'Health and water-goal estimation limits',
        paragraphs: [
          'Hydra provides general lifestyle tracking; it is not a medical device or a diagnosis or treatment service. Daily water goals and weather or exercise adjustments are estimates; they do not determine your individual medical fluid needs or a safe amount to drink. Goals are not validated recommendations for children.',
          'Fluid advice or restrictions given by a healthcare professional take priority over the app’s goals. If you have kidney or heart disease, a fluid restriction, a special circumstance such as pregnancy or breastfeeding, or take medicines affecting fluid balance, consult your healthcare professional before changing fluid intake based on an app goal.',
        ],
      },
      {
        id: 'changes', title: 'Policy changes',
        paragraphs: [
          'If the app’s data practices change, this policy and its update date will be revised. Material changes must follow any notice and renewed-consent requirements under applicable law. The current text is published on this page.',
        ],
      },
    ],
    linksTitle: 'Related service policies', links, contact: 'Contact us about privacy',
  },
} satisfies Record<Locale, PrivacyDocument>;
