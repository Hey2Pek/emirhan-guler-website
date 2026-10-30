import type { Locale } from './i18n';
import { profile } from './profile';
import { supportRetentionMonths, type PrivacyDocument } from './privacy';

const links = [
  { label: 'Open-Meteo — Terms & Privacy', href: 'https://open-meteo.com/en/terms' },
  { label: 'Apple — Privacy Policy', href: 'https://www.apple.com/legal/privacy/' },
  { label: 'Apple — WeatherKit & Privacy', href: 'https://developer.apple.com/weatherkit/' },
  { label: 'Google — Privacy Policy', href: 'https://policies.google.com/privacy' },
];

export const hydraPrivacy = {
  tr: {
    title: 'Hydra Gizlilik Politikası',
    updated: 'Son güncelleme: 30 Ekim 2026',
    back: 'Hydra’ya dön',
    contents: 'Bu sayfada',
    intro: 'Bu politika, Hydra su takip ve hatırlatma uygulamasının kişisel verileri nasıl kullandığını açıklar. Hydra hesap açmadan çalışır; su ve egzersiz kayıtları ile tercihleriniz cihazınızın uygulama depolamasında tutulur. İsteğe bağlı konum ve hava bilgisi aşağıda açıklanan harici hizmetleri kullanır. Web sitesinin ayrı bir gizlilik politikası vardır.',
    sections: [
      {
        id: 'controller', title: 'Geliştirici ve iletişim',
        paragraphs: [
          'Hydra’nın geliştiricisi ve geliştiriciye gönderdiğiniz destek taleplerinden sorumlu kişi Türkiye’de bulunan Emirhan Güler’dir. Gizlilik soruları ve hak talepleri için ' + profile.email + ' adresine yazabilirsiniz.',
          'Bu politika yayımlanmış Hydra sürümünü ve aşağıda ayrıca belirtilen, hazırlanmakta olan iOS güncellemesini birbirinden ayırır. Hazırlanan özelliklerin açıklanması, bunların indirdiğiniz sürümde bulunduğu anlamına gelmez. İşletim sistemi, uygulama mağazası, e-posta ve hava durumu sağlayıcıları kendi hizmetlerindeki işlemler bakımından kendi politikalarını uygular.',
        ],
      },
      {
        id: 'audience', title: 'Hedef kitle ve ilk yayın kapsamı',
        paragraphs: [
          'Hydra genel su içme alışkanlığı takibi sunar. Güncel indirilebilirlik, ilgili uygulama mağazasındaki ülke ve bölge ayarlarına bağlıdır; bu politika tek başına bir konum veya yaş engeli uygulamaz.',
          'Mağaza içerik yaş derecelendirmesi tıbbi uygunluk onayı değildir. Çocukların su hedefi ebeveyn ve uygun sağlık uzmanıyla belirlenmelidir; Hydra çocuklara özel tıbbi ihtiyaç hesabı yapmaz.',
        ],
      },
      {
        id: 'local-data', title: 'Cihazda tutulan profil ve kayıtlar',
        paragraphs: [
          'Yaş, cinsiyet, isteğe bağlı kilo ve boy, günlük aktivite seçimi, hesaplanan veya seçtiğiniz su hedefi, su miktarları ve zamanları, egzersiz türü, süre, yoğunluk ve isteğe bağlı mesafe veya tempo; günlük geçmiş ve seri bilgileriyle birlikte cihazda tutulur. Profil bilgileri cihazda, değiştirilebilir bir başlangıç hedefi tahmin etmek için kullanılır. Önceki sürümlerden kalan içecek kayıtları sıfırlayana kadar yerel depoda korunabilir; diğer içecekler su hedefine sayılmaz.',
          'Hatırlatma ve odak modu ayarları, uyanma/uyuma saatleri, dil tercihi, isteğe bağlı son konum ve hava bilgisi yerel saklanır. Egzersiz tahminini onaylayarak bugünün hedefine eklediğiniz miktar da egzersiz kaydıyla cihazda tutulur; kaydı silmek artışı geri alır. Önceki özel bardak tercihleri de korunabilir. Bu bilgiler sağlık ve günlük yaşamınız hakkında çıkarımlara imkân verebilir; paylaşırken dikkatli olun.',
          'Mevcut Hydra sürümünde bu profil ve günlük kayıtlarını alan bir geliştirici sunucusu, kullanıcı hesabı, reklam ağı veya uygulama içi analiz hizmeti yoktur. Profiliniz ve içecek ya da egzersiz geçmişiniz hava durumu isteğine eklenmez. Temel kayıt özellikleri internet bağlantısı olmadan çalışabilir.',
        ],
      },
      {
        id: 'upcoming-ios', title: 'Hazırlanan iOS güncellemesi',
        paragraphs: [
          'Bu bölümdeki WeatherKit, widget ve yeni bildirim eylemleri henüz App Store sürümüne eklenmemiştir. Yayımlandıklarında, bu özellikleri içeren güncellemeyi yükleyen kullanıcılar için aşağıdaki işleyiş geçerli olacaktır; mevcut hava hizmeti aşağıdaki konum bölümünde ayrıca açıklanır.',
          'iOS hava bilgisi Apple WeatherKit, elle şehir araması Apple MapKit ile sağlanacaktır. Şehir arama metni ve hava için seçilen konum Apple’a iletilir. Hava isteğindeki enlem/boylam iki ondalık, cihazdaki son konum üç ondalık basamakla tutulur. Apple, WeatherKit konum bilgisinin yalnızca tahmin sağlamak için kullanıldığını, kişiyi tanımlayan bilgilerle ilişkilendirilmediğini ve istekler arasında takip edilmediğini belirtir. Profil, su ve egzersiz geçmişi bu isteklere eklenmez. Geliştirici Apple’ın sunucu günlüklerine erişmez veya bunlar için saklama süresi belirlemez. Bu güncellemede Open-Meteo çağrısı yapılmayacaktır.',
          'İsteğe bağlı ana/kilit ekranı widget’ları günlük su miktarı ve hedefi gösterecektir. Widget ve bildirimden eklenen su; kayıt kimliği, miktar, zaman, hedef ve kaynak bilgisiyle cihazdaki ortak App Group alanında saklanacak, uygulama geçmişine tek kez aktarılacaktır. Hedef/bardak bilgisi, dil ve gerekli hatırlatma ayarları da bu alanda tutulacaktır; yaş, kilo, boy veya konum buraya kopyalanmayacaktır. Bu paylaşım aynı uygulama ile widget uzantısı arasındadır; geliştiricinin sunucusuna aktarım değildir. Sıfırlama eski ortak kayıtları geçersiz kılar ve sonraki eşitlemede temizler.',
          'Bildirimde miktar yazarak su kaydetme, uygun hatırlatma saatlerinde 15 dakika erteleme ve isteğe bağlı ayrı hafta sonu saat/sıklık ayarları cihazda işlenecektir. Widget seçerseniz su bilgileriniz ana/kilit ekranında görünebilir; görünürlüğü sistemden yönetebilirsiniz. Bu özellikler yeni bir kullanıcı hesabı, reklam ağı veya analiz hizmeti eklemez.',
        ],
      },
      {
        id: 'location', title: 'İsteğe bağlı konum ve hava durumu',
        paragraphs: [
          'İsteğe bağlı hava bilgisini açarsanız Hydra, uygulama kullanılırken sistem izniyle mevcut veya yakın zamanda bilinen konumu alabilir ve şehrinizi bulmak için işletim sisteminin ters adres çözümleme hizmetini kullanabilir. Konum izni yerine şehri elle seçebilirsiniz; yazdığınız şehir araması Open-Meteo adres çözümleme hizmetine gönderilir. Konum veya şehir seçmeden de temel su takibini kullanabilirsiniz.',
          'Open-Meteo hava isteğine iki ondalık basamağa yuvarlanmış enlem ve boylam gönderilir; cihazda saklanan son konum üç ondalık basamağa yuvarlanır. Bu yine konum verisidir; anonim olduğu veya yalnızca şehir adı paylaşıldığı varsayılmamalıdır.',
          'Sağlayıcı IP adresi ve teknik istek bilgilerini görebilir. Open-Meteo sıcaklık, hissedilen sıcaklık ve bağıl nem döndürür. Hydra bunları bilgilendirme ve sıcak hava uyarısı için kullanır; hedefe otomatik mililitre eklemez. Open-Meteo’nun mevcut politikasına göre koordinat içerebilen sunucu günlükleri 90 gün sonra silinir; geliştirici bu kayıtları yönetmez.',
          'Şehir çözümlemesinde kullanılan platform hizmetleri de konum verisini kendi koşulları kapsamında işleyebilir. Konum ve hava durumu özelliğini uygulama ayarlarından kapatabilir; sistem konum iznini cihaz ayarlarından geri alabilirsiniz.',
        ],
      },
      {
        id: 'background', title: 'Arka planda seyahat algılama',
        paragraphs: [
          'Yeni sürüm arka plan konumu, otomatik seyahat algılama veya rota/egzersiz GPS kaydı kullanmaz. Önceki sürümün kayıtlı seyahat algılama görevleri uygulama açıldığında durdurulur.',
          'Önceden verilmiş sistem izinleri uygulama güncellemesiyle her zaman kaldırılmaz. Bunları cihaz ayarlarından geri alabilirsiniz.',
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
          'Yerel kayıtların kullanım amacı seçtiğiniz su takibi, kişisel alışkanlık hedefi ve hatırlatma özelliklerini sunmaktır. Konum özellikleri seçiminize ve sistem izinlerine bağlıdır. Destek yazışmalarında, uygulanabilir hukuka göre, talebinize yanıt verilmesi ve hizmetin güvenliğinin sağlanmasına yönelik meşru menfaatler; zorunlu durumlarda hukuki yükümlülükler esas alınır. Kanunun ayrıca rıza gerektirdiği bir işlem için gerekli rıza ayrı olarak alınmalıdır; bu politikayı okumak veya bir işletim sistemi izni vermek her durumda bu rızanın yerine geçmez.',
          'Mevcut sürümde kişisel verilerin satılması, hedefli reklam için paylaşılması veya profil kayıtlarının pazarlama amacıyla geliştiriciye aktarılması söz konusu değildir. Kanunen zorunlu bir talep söz konusu olursa yalnızca geliştiricinin elinde bulunan ilgili destek kayıtları, gerekli kapsamda yetkili mercilere açıklanabilir.',
        ],
      },
      {
        id: 'providers', title: 'Hizmet sağlayıcılar ve uluslararası işleme',
        paragraphs: [
          'Open-Meteo hava bilgisi; platform konum hizmetleri şehir çözümleme; Gmail ise sizin başlattığınız destek yazışmaları için kullanılır. Bu sağlayıcılar bulunduğunuz ülkeden farklı ülkelerde veri işleyebilir. Sağlayıcı politikaları aşağıda bağlantılanmıştır.',
          'Geliştiriciye gönderilmeyen yerel profil ve günlük kayıtları geliştirici tarafından bu sağlayıcılara aktarılmaz. Ancak izin verdiğiniz konum isteği ve kendiniz gönderdiğiniz destek mesajı yukarıda belirtilen alıcılara ulaşır. Cihazınızın yedekleme veya eşitleme özellikleri uygulama verilerini cihaz ya da bulut yedeğine dahil edebilir; bunları işletim sistemi hesabınızdan yönetmeniz gerekir.',
        ],
      },
      {
        id: 'retention', title: 'Saklama, silme ve güvenlik',
        paragraphs: [
          'Yerel bilgiler uygulama depolamasında, kullanımınıza ve silme işlemlerinize bağlı olarak tutulur. Ayarlar → Profili ve Verileri Sıfırla işlemi profil, günlük kayıtlar, hedef geçmişi ve konum/hava durumu kayıtlarını temizler. Ayrı saklanan dil tercihi kalabilir. Tüm yerel verileri temizlemek için cihazınızın uygulama verilerini silme seçeneklerini kullanabilirsiniz; uygulamayı kaldırmanın yedekler üzerindeki etkisi işletim sistemine bağlıdır.',
          'Günlük geçmiş ve seri özetleri, siz verileri sıfırlayana veya uygulama verileri silinene kadar cihazda tutulur; güncel geçmişte 30 günlük sınır yoktur. Önceki sürümlerin silmiş olduğu kayıtlar geri getirilemez. Tercihler de sıfırlama işleminize göre yerel kalabilir.',
          'Sistem izinleri ve daha önce oluşturulmuş cihaz veya bulut yedekleri uygulama içi sıfırlamayla kendiliğinden kaldırılmaz. Destek yazışmaları, daha uzun saklama gerektiren bir hukuki yükümlülük veya uyuşmazlık olmadıkça, talep kapandıktan sonra en fazla ' + supportRetentionMonths + ' ay saklanır. Harici sağlayıcılar kendi saklama sürelerini belirler.',
          'Ağ istekleri HTTPS kullanır. Yerel kayıtlar işletim sisteminin uygulama depolamasında tutulur; Hydra ayrıca şifrelenmiş bir sağlık verisi kasası sunmaz. Cihaz erişimini ve kilit ekranı bildirimlerini korumanız önemlidir. Hiçbir depolama veya aktarım yöntemi mutlak güvenlik garantisi vermez.',
        ],
      },
      {
        id: 'rights', title: 'Seçimleriniz ve haklarınız',
        paragraphs: [
          'Konum ve bildirim izinlerini geri alabilir; ayarları değiştirebilir; yerel kayıtları sıfırlayabilirsiniz. İzinleri kapatmak temel su kaydını kullanmanıza engel değildir. Bu değişiklikler daha önce hukuka uygun yapılan işlemleri geriye dönük olarak ortadan kaldırmaz.',
          'Bulunduğunuz yere ve uygulanabilir hukuka göre verilerinize erişme, bilgi isteme, düzeltme, silme, işlemeyi sınırlandırma, itiraz, taşınabilirlik, rızayı geri çekme ve yetkili veri koruma kurumuna başvurma haklarınız olabilir. Türkiye’de KVKK kapsamındaki haklarınız da saklıdır. Hak kullanımı nedeniyle ayrımcılık yapılmaz.',
          'Talepleriniz için ' + profile.email + ' adresine başvurabilirsiniz. Yalnızca kimliğinizi ve talebinizi doğrulamak için gerekli bilgileri isteriz ve uygulanabilir yasal süreler içinde yanıtlarız. Geliştirici yerel profil kayıtlarını uzaktan göremez, düzeltemez veya silemez; bu kayıtların yönetimi cihazınız üzerinden yapılır. Sağlayıcının kendi kayıtlarına ilişkin talepler için ilgili sağlayıcıya da başvurmanız gerekebilir.',
        ],
      },
      {
        id: 'children', title: '18 yaş altı kullanıcılar ve çocuk gizliliği',
        paragraphs: [
          'Profilde kullanıcının bildirdiği yaş alınır; doğrulanmış yaş kontrolü veya doğrulanabilir ebeveyn onayı akışı yoktur. Yaş bilgisi cihazda kalır ve 18 yaş altına yetişkin başlangıç hesabı uygulanmaz. Mağaza yaş derecelendirmesi teknik yaş doğrulaması veya hukuken gerekli ebeveyn onayı yerine geçmez. Hydra çocuklara yönelik olarak pazarlanmaz. Çocukların hedefi ebeveyn ve uygun sağlık uzmanıyla belirlenmelidir.',
          'Bir çocuğun kişisel bilgilerinin geliştiriciye ulaştığını düşünüyorsanız ' + profile.email + ' adresine yazın. Talebi inceleyerek elimizdeki gerekli olmayan çocuk bilgilerini silmek ve gerekiyorsa diğer koruyucu işlemleri gerçekleştirmek için uygulanabilir hukuka göre hareket ederiz. Geliştirici, cihazda kalan profil veya günlük kayıtlarına uzaktan erişemez.',
          'Bir ebeveyn veya yasal temsilci, çocuğun paylaştığı bir destek mesajı hakkında bizimle iletişime geçebilir; cihazdaki kayıtları yerel silme seçenekleriyle kaldırabilir ve izinleri sistemden kapatabilir. Çocuğun konum veya sağlıkla ilgili bilgilerini gereksiz yere e-postayla göndermeyin. Uygulanabilir çocuk gizliliği kurallarının gerektirdiği hak ve korumalar saklıdır.',
        ],
      },
      {
        id: 'health-limits', title: 'Sağlık ve su hedefi tahminlerinin sınırları',
        paragraphs: [
          'Uygun profillerde egzersiz süresi ve tempo/yoğunluğundan isteğe bağlı bir hedef artışı da tahmin edilir. Seçenek başlangıçta kapalıdır; yalnızca onayladığınızda bugünün hedefine eklenir. Bu da klinik olarak doğrulanmış bir ihtiyaç hesabı değildir ve sıvı kısıtlaması olan kullanıcılar tarafından eklenmemelidir.',
          'Hydra genel alışkanlık takibi sunar; tıbbi cihaz, teşhis veya tedavi hizmeti değildir. Uygun yetişkin profillerinde profil ve günlük aktivite bilgileriyle değiştirilebilir bir başlangıç su hedefi tahmin edilir; kullanıcı kendi hedefini de seçebilir. Bu hesap kişisel tıbbi sıvı ihtiyacını veya güvenli içme miktarını belirleyen, klinik olarak doğrulanmış bir yöntem değildir. Hava bilgisi tek başına hedefi artırmaz; egzersiz tahmini ise ancak yukarıdaki gibi onaylarsanız eklenir. 18 yaş altı, gebelik veya emzirme bildirilen profillerde yetişkin hesabı kullanılmaz; uygun hedef sağlık uzmanıyla belirlenmelidir.',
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
    updated: 'Last updated: October 30, 2026',
    back: 'Back to Hydra',
    contents: 'On this page',
    intro: 'This policy explains how the Hydra water tracker and reminder uses personal information. Hydra works without an account; water and exercise records and preferences stay in app storage on your device. Optional location and weather information uses the external services described below. The website has its own privacy policy.',
    sections: [
      {
        id: 'controller', title: 'Developer and contact',
        paragraphs: [
          'Hydra is developed by Emirhan Güler, based in Türkiye, who is responsible for support requests sent to the developer. For privacy questions or rights requests, contact ' + profile.email + '.',
          'This policy distinguishes the released Hydra version from the iOS update in preparation, described separately below. Describing a planned feature does not mean it is available in the version you downloaded. Operating-system, app-store, email and weather providers apply their own policies to processing within their services.',
        ],
      },
      {
        id: 'audience', title: 'Intended audience and initial availability',
        paragraphs: [
          'Hydra provides general water-drinking habit tracking. Current availability depends on country and region settings in the relevant app store; this policy does not itself enforce a location or age restriction.',
          'A store content age rating is not medical suitability approval. Children’s goals should be chosen with a parent and an appropriate healthcare professional; Hydra does not calculate children’s individual medical needs.',
        ],
      },
      {
        id: 'local-data', title: 'Profile and records on your device',
        paragraphs: [
          'Age, gender, optional weight and height, daily activity choice, your calculated or chosen water goal, water amounts and times, exercise type, duration, intensity and optional distance or pace stay on your device with daily history and streaks. Profile details are used on-device to estimate a changeable starting goal. Older drink records may remain locally until reset; other drinks do not count toward water goals.',
          'Reminder and focus-mode settings, waking/sleeping times, language preference and optional last location/weather information stay locally. An exercise estimate you confirm as an increase to today’s goal is also stored on-device with the workout; deleting the entry removes the increase. Older custom-cup preferences may also remain. These details may reveal health and lifestyle information; take care when sharing them.',
          'The current Hydra version has no developer backend receiving these profile or daily records, no user account, no advertising network and no in-app analytics service. Your profile and drink or exercise history are not included in weather requests. Basic logging can work without an internet connection.',
        ],
      },
      {
        id: 'upcoming-ios', title: 'iOS update in preparation',
        paragraphs: [
          'The WeatherKit, widget and new notification actions in this section have not yet been added to the App Store version. Once released, the following practices will apply to users who install the update containing these features; the existing weather service is described separately in the location section below.',
          'On iOS, Apple WeatherKit will provide weather and Apple MapKit will provide manual city search. Search text and the location selected for weather are sent to Apple. Weather coordinates are rounded to two decimal places; the last on-device location uses three. Apple states that WeatherKit location is used only for forecasts, is not associated with personally identifiable information and is not tracked between requests. Profile, water and exercise history are not added to these requests. The developer cannot access Apple’s server logs or set their retention periods. This update will not make Open-Meteo requests.',
          'Optional Home and Lock Screen widgets will display daily water intake and goals. Water added from a widget or notification will be stored in an on-device shared App Group with its entry identifier, amount, time, goal and source, then imported into app history once. Goal/cup display information, language and required reminder settings will also be stored there; age, weight, height and location will not be copied there. Sharing is between the app and its widget extension, not a transfer to a developer server. Resetting data invalidates old shared entries and clears them on the next sync.',
          'Entering a water amount from a notification, snoozing for 15 minutes within reminder hours and choosing separate weekend times/frequency will be processed on-device. If you choose a widget, water information may appear on your Home or Lock Screen; manage visibility in system settings. These features do not add a user account, advertising network or analytics service.',
        ],
      },
      {
        id: 'location', title: 'Optional location and weather',
        paragraphs: [
          'If you enable optional weather information, Hydra may obtain your current or recently known location with system permission while using the app and use operating-system reverse geocoding to identify your city. You can choose a city manually instead of granting location permission; the city search you enter is sent to Open-Meteo’s geocoding service. Basic water tracking works without location or a selected city.',
          'Open-Meteo weather requests receive latitude/longitude rounded to two decimal places; the last location stored on-device uses three decimal places. This is still location data; do not assume it is anonymous or that only a city name is shared.',
          'The provider can see your IP address and technical request information. Open-Meteo returns temperature, apparent temperature and relative humidity for information and hot-weather advice; Hydra does not automatically add millilitres to your goal. Open-Meteo’s current policy deletes server logs, which may contain coordinates, after 90 days; the developer does not manage those logs.',
          'Platform services used to resolve a city may also process location under their own terms. You can turn off location and weather adaptation in the app and revoke system location permission in device settings.',
        ],
      },
      {
        id: 'background', title: 'Background travel detection',
        paragraphs: [
          'The new version does not use background location, automatic travel detection or route/exercise GPS tracking. Registered travel-detection tasks from older versions are stopped when the app opens.',
          'Previously granted system permissions are not necessarily removed by an app update. You can revoke them in device settings.',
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
          'Local records provide your selected water tracking, habit goal and reminder features. Location features depend on your choice and system permissions. For support correspondence, where applicable, the legal grounds are legitimate interests in responding to your request and maintaining service security, or a legal obligation where required. Where the law requires separate consent for processing, that consent must be obtained separately; reading this policy or granting an operating-system permission does not necessarily replace it.',
          'The current version does not sell personal information, share it for targeted advertising, or transmit profile records to the developer for marketing. If legally required, relevant support records actually held by the developer may be disclosed to competent authorities to the necessary extent.',
        ],
      },
      {
        id: 'providers', title: 'Providers and international processing',
        paragraphs: [
          'Open-Meteo is used for weather, platform location services for city resolution, and Gmail for support correspondence you initiate. These providers may process information in countries other than yours. Their policies are linked below.',
          'Local profile and daily records not received by the developer are not transferred by the developer to these providers. However, permitted location requests and support messages you send reach the recipients described above. Device backup or synchronisation features may include app data in device or cloud backups; manage these through your operating-system account.',
        ],
      },
      {
        id: 'retention', title: 'Retention, deletion and security',
        paragraphs: [
          'Local information remains in app storage according to your use and deletion actions. Settings → Reset profile and data clears the profile, daily records, goal history and location/weather records. The separately stored language preference may remain. To clear all local data, use your device’s app-data deletion options; the effect of uninstalling on backups depends on the operating system.',
          'Daily history and streak summaries remain on your device until you reset the data or app data is removed; current history has no 30-day limit. Records deleted by previous versions cannot be recovered. Preferences may also remain locally according to your reset choices.',
          'System permissions and previously created device or cloud backups are not automatically removed by an in-app reset. Support correspondence is kept for up to ' + supportRetentionMonths + ' months after a request is closed, unless a legal obligation or dispute requires longer retention. External providers set their own retention periods.',
          'Network requests use HTTPS. Local records are held in operating-system app storage; Hydra does not provide a separately encrypted health-data vault. Protect device access and lock-screen notifications. No storage or transmission method can guarantee absolute security.',
        ],
      },
      {
        id: 'rights', title: 'Your choices and rights',
        paragraphs: [
          'You can revoke location and notification permissions, change settings, and reset local records. Disabling permissions does not prevent basic water logging. Changes do not retroactively undo processing that was lawful before the change.',
          'Depending on your location and applicable law, you may have rights to access, information, correction, deletion, restriction, objection, portability, withdrawal of consent and complaints to a competent data-protection authority. Rights under Türkiye’s KVKK also remain available where applicable. You will not be discriminated against for exercising your rights.',
          'Contact ' + profile.email + ' to make a request. We ask only for information necessary to verify your identity and request, and respond within applicable legal deadlines. The developer cannot remotely view, correct or delete your local profile records; those are managed on your device. For a provider’s own records, you may also need to contact that provider.',
        ],
      },
      {
        id: 'children', title: 'Users under 18 and children’s privacy',
        paragraphs: [
          'The profile asks for self-reported age; there is no verified age check or verifiable parental-consent flow. Age stays on-device and the adult starting calculation is not applied to users under 18. Store age ratings do not replace technical age verification or legally required parental consent. Hydra is not marketed to children. Children’s goals should be chosen with a parent and an appropriate healthcare professional.',
          'If you believe a child’s personal information has reached the developer, contact ' + profile.email + '. We will review the request and act under applicable law to delete unnecessary children’s information we hold and take other protective steps where required. The developer cannot remotely access profile or daily records that remain on the device.',
          'A parent or legal guardian can contact us about a support message shared by a child, remove on-device records using local deletion options, and disable permissions in system settings. Please do not email a child’s location or health-related information unnecessarily. Rights and protections required by applicable children’s privacy laws remain unaffected.',
        ],
      },
      {
        id: 'health-limits', title: 'Health and water-goal estimation limits',
        paragraphs: [
          'Eligible profiles may also receive an optional goal-increase estimate based on exercise duration and pace/intensity. The option starts off; only your confirmation adds it to today’s goal. This is not a clinically validated needs calculation either and should not be added by users with fluid restrictions.',
          'Hydra provides general habit tracking, not a medical device, diagnosis or treatment service. For eligible adult profiles, profile and everyday activity details produce a changeable starting water estimate; users can also choose their own goal. This is not a clinically validated method for determining individual medical fluid needs or a safe amount to drink. Weather alone does not increase the goal; an exercise estimate is added only with your confirmation as described above. The adult calculation is not used for profiles reporting an age under 18, pregnancy or breastfeeding; an appropriate goal should be chosen with a healthcare professional.',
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
