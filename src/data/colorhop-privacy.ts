import type { Locale } from './i18n';
import { profile } from './profile';
import { supportRetentionMonths } from './privacy';

interface PrivacyContent {
  title: string; updated: string; back: string; contents: string; intro: string;
  sections: { id: string; title: string; paragraphs: string[] }[];
  linksTitle: string; googlePrivacy: string; googlePartners: string; firebasePrivacy: string; contact: string;
}

export const colorhopPrivacy = {
  tr: {
    title: 'Gizlilik politikası', updated: 'Son güncelleme: 25 Ekim 2026', back: 'ColorHop’a dön', contents: 'Bu sayfada',
    intro: 'Bu politika, ColorHop’un iOS sürümündeki yerel oyun kayıtlarını, reklam hizmetlerinin veri kullanımını, isteğe bağlı Firebase Analytics ölçümünü ve destek için paylaştığın bilgileri açıklar. Diğer uygulamalar veya bu web sitesinin iletişim formu bu metnin kapsamında değildir.',
    sections: [
      {
        id: 'developer', title: 'Geliştirici ve iletişim',
        paragraphs: [
          `ColorHop, Türkiye’de bulunan bağımsız geliştirici ${profile.name} tarafından geliştirilir. Geliştiricinin yürüttüğü kişisel veri işlemlerinin sorumlusu ${profile.name}’dir. Gizlilik sorularını ve veri taleplerini ${profile.email} adresine gönderebilirsin.`,
        ],
      },
      {
        id: 'game-data', title: 'Cihazında tutulan oyun bilgileri',
        paragraphs: [
          'ColorHop hesap oluşturmanı istemez. Bölüm ilerlemen, oyun içi jetonların, canların ve yenilenme zamanları, yardım envanterin, açılan ve seçilen görünümler, rozetler, günlük bulmacalar ve ödüller, öğretici durumu ve ödülün tekrar verilmesini önleyen işlem kayıtları cihazında tutulur. Ses, titreşim ve dil tercihlerin ile kullanım ölçümü seçimin de yerel olarak saklanır. Günlük içerik ve zamanlayıcılar için cihazın tarih, saat, saat dilimi ve UTC farkı kullanılır.',
          'Bu bilgiler oyunu kaldığın yerden sürdürmek, tercihlerini hatırlamak ve aynı ödülün birden fazla verilmesini önlemek içindir. Tam oyun kaydı ve önceki sağlam kaydın yerel yedeği geliştiriciye ait bir sunucuya gönderilmez. Ölçüme izin verirsen aşağıdaki Analytics bölümünde açıklanan seçili oyun olayları Google’a gönderilebilir; bu, tam oyun kaydının yüklenmesi değildir. Geliştiricinin sunduğu bir bulut kayıt veya çevrimiçi oyuncu hesabı yoktur. iOS’un yedekleme özellikleri, kendi ayarlarına bağlı olarak uygulama verilerini ayrıca yedekleyebilir.',
          'Oyun kamera, mikrofon, kişiler veya kesin GPS konumu erişimi istemez. Görünümler ve yardımlar oyun jetonlarıyla alınır; mevcut sürümde gerçek parayla uygulama içi satın alma bulunmaz.',
        ],
      },
      {
        id: 'advertising', title: 'İsteğe bağlı reklamlar ve işlenen bilgiler',
        paragraphs: [
          'ColorHop, can veya oyun içi jeton kazanmak için Google AdMob’un ödüllü reklamlarını kullanır. Reklamı başlatmayı sen seçersin; banner veya bölümler arasında otomatik gösterilen reklam yoktur. Ödül, reklam hizmetinin tamamlanma bildirimi geldiğinde eklenir. Reklam izlemeden de oyun oynanabilir; canların normal yenilenmesini bekleyebilirsin.',
          'Can veya jeton teklifini açtığında gerekli izin bilgisi kontrol edilebilir ve reklam önceden yüklenebilir. Bu nedenle reklamı oynat düğmesine basmadan, reklamın hazırlanması sırasında da Google’a ağ isteği gönderilebilir. Gerekli izin kontrolü reklam isteğinden önce yapılır.',
          'Google Mobile Ads SDK; IP adresi ve bundan çıkarılan yaklaşık konum, cihaz veya uygulama tanımlayıcıları, reklam istekleri, gösterimleri ve etkileşimleri, uygulama etkileşimleri ile çökme ve performans bilgilerini işleyebilir. Amaçlar reklam sunumu ve ölçümü, analiz, hizmet performansının iyileştirilmesi, güvenlik ve kötüye kullanımın önlenmesini içerir. İşlenen bilgiler kullanılan SDK’ya, cihaz ayarlarına, izinlerine ve Google’ın hizmetlerine bağlıdır.',
          'Tam oyun kaydı ve oyun içi cüzdan dosyası geliştirici tarafından reklam hizmetine yüklenmez. Ancak ayrı ölçüm izninle bölüm kimliği ve sonucu gibi seçili olaylar Firebase Analytics’e gönderilebilir ve bağlantı kurulduğunda Google Ads kampanya ölçümünde kullanılabilir. Bu olaylar ve reklam hizmetinin topladığı teknik bilgiler, cihazındaki tam oyun kaydından ayrıdır.',
        ],
      },
      {
        id: 'analytics', title: 'İsteğe bağlı kullanım ve kurulum ölçümü',
        paragraphs: [
          'Bu bölüm, Firebase Analytics içeren ColorHop 1.1.0 ve sonraki sürümler için geçerlidir; önceki sürümlerde bu özellik bulunmayabilir. İzin verirsen Google Firebase Analytics, uygulama kullanımını ve kurulumları anlamak, bölümlerin nasıl oynandığını değerlendirmek ve Google Ads kampanyalarının sonuçlarını ölçmek için kullanılır.',
          'Ölçüm; SDK’nın otomatik ilk açılış ve oturum olaylarını, bölüm başlangıcını ve sonucunu, öğreticinin tamamlanmasını içerebilir. Olaylarla birlikte bölüm kimliği, oyun modu, başarı durumu, hamle sayısı, aktif oynama süresi, başarısızlık nedeni ve öğretici adımı gibi bilgiler gönderilebilir. Firebase SDK ayrıca uygulama örneği tanımlayıcısı gibi takma adlı tanımlayıcılar ile cihaz, uygulama ve otomatik kullanım bilgilerini işleyebilir. Bu nedenle ölçüm tamamen anonim olarak tanımlanmaz. Bu entegrasyonda özel Analytics olaylarına adın, e-posta adresin, telefon numaran veya kesin GPS konumun eklenmez.',
          'Bu ölçüm varsayılan olarak kapalıdır. Kullanım ve Kurulum Ölçümü ekranında izin verebilir veya izin vermeden oynamaya devam edebilirsin. Seçimini Ayarlar → Kullanım ve Kurulum Ölçümü üzerinden değiştirebilirsin. İzni kapatmak sonraki ölçüm toplamayı durdurur; daha önce işlenmiş verileri otomatik silmez.',
          'Veriler Google hizmetlerinde işlenir; Google Ads hesabıyla bağlantı kurulduğunda kurulum ve reklam performansı ölçümünde kullanılabilir. Bu Firebase yapılandırmasında kişiselleştirilmiş reklam sinyalleri kapalı tutulur ve Firebase üzerinden Apple reklam kimliğine (IDFA) erişim etkinleştirilmez. Bu ölçüm izni, ödüllü reklamlar için sunulan AdMob/UMP gizlilik seçimlerinden ayrıdır; birini değiştirmek diğerinin yerine geçmez.',
        ],
      },
      {
        id: 'choices', title: 'Reklam tercihlerin ve iOS izinleri',
        paragraphs: [
          'Google User Messaging Platform (UMP), uygulanabilir olduğunda reklam amaçlı veri kullanımına ilişkin izin formunu gösterir. Reklam isteği gönderilmeden önce bu sistemin izin durumu kontrol edilir. Gerekli görüldüğünde Ayarlar → Reklam Gizliliği üzerinden seçeneklerini yeniden açabilir ve değiştirebilirsin.',
          'Kişiselleştirilmiş reklamı reddetmek, reklam hizmetlerinin bütün teknik veri işlemlerini kendiliğinden durdurmaz. İzin formunda sunulan seçenekler ve cihaz ayarların hangi reklamların hazırlanabileceğini etkiler. Reklamı izlememeyi seçmen de daha önce gönderilmiş bir reklam isteğini veya kaydını geri almaz.',
          'Mevcut oyun akışı iOS App Tracking Transparency (ATT) izin penceresini açmaz. ATT izni ile Google’ın reklam tercih formu farklı mekanizmalardır; birindeki seçim diğerinin yerine geçmez. iOS gizlilik ayarlarını cihazından yönetebilirsin.',
        ],
      },
      {
        id: 'support', title: 'Destek yazışmaları',
        paragraphs: [
          `Destek veya gizlilik için ${profile.email} adresine e-posta gönderdiğinde e-posta adresin, varsa adın, mesajın, eklerin ve yazışma tarihleri işlenir. Bunlar talebini yanıtlamak, sorunu takip etmek ve gerektiğinde aynı sorunla ilgili önceki çözümü değerlendirmek içindir. Bu yazışmalar pazarlama listesi oluşturmak için kullanılmaz.`,
          'Destek adresi Gmail kullanır; yazışmalar Google’ın e-posta hizmetinde de işlenir ve saklanır. Talebin için gerekmeyen kimlik belgesi, parola, ödeme bilgisi veya başka hassas bilgileri gönderme. Sorunu anlamak için gerekli olmayan ekler ve bilgiler daha erken silinir.',
        ],
      },
      {
        id: 'legal-bases', title: 'İşleme amaçları ve hukuki sebepler',
        paragraphs: [
          'Yerel oyun kayıtları oyun işlevlerini ve tercihlerini sürdürmek için cihazında kullanılır. İsteğe bağlı Firebase Analytics ölçümü iznine dayanır ve seçim yapmadığında kapalı kalır. Reklam kapsamında izin gerektiren veri işlemlerinde ayrıca uygulanabilir açık rıza veya izin mekanizması kullanılır. Google’ın kendi yürüttüğü işlemler bakımından amaç ve dayanaklar, sunduğu izin bilgileri ve gizlilik açıklamalarında yer alır.',
          'Avrupa Birliği veya Birleşik Krallık veri koruma kuralları uygulanıyorsa, geliştiricinin destek taleplerini yanıtlama ve gerekli takibi yapma amacı, haklarınla dengelenmiş meşru menfaate dayanır (GDPR m. 6/1-f). İsteğe bağlı Analytics ölçümünde ve izin gerektiren reklam işlemlerinde rıza, zorunlu yasal işlemlerde ilgili hukuki yükümlülük esas alınır.',
          'Destek yazışmaları; talebine yanıt vermek ve teknik sorunu takip etmek yönündeki meşru menfaat kapsamında, temel hak ve özgürlüklerine zarar vermemek ve gerekli bilgilerle sınırlı kalmak şartıyla işlenir (KVKK m. 5/2-f). Yasal bir yükümlülük veya somut bir hukuki uyuşmazlık için gerekli kayıtlar, ilgili yükümlülüğün yerine getirilmesi veya bir hakkın tesisi, kullanılması ya da korunması dayanaklarıyla saklanabilir (KVKK m. 5/2-ç ve e).',
        ],
      },
      {
        id: 'sharing', title: 'Hizmet sağlayıcılar ve yurt dışı işlemler',
        paragraphs: [
          'Geliştirici yerel bölüm ilerlemeni satmaz veya kendi reklam profillemesi için bir sunucuya yüklemez. Reklam hazırlanması ve gösterimi sırasında Google ve ilgili reklam hizmeti sağlayıcıları teknik veri işleyebilir. Ayrı ölçüm izninle olaylar ve ilgili teknik bilgiler Google Firebase Analytics/Google Analytics hizmetlerinde, hesap bağlantısı kurulduğunda da Google Ads kampanya ölçümünde işlenebilir. Destek yazışmalarında ise e-posta hizmeti sağlayıcısı Google bilgileri işler. Hukuken gerekli olduğunda, ilgili taleple sınırlı bilgiler yetkili mercilerle paylaşılabilir.',
          'Google’ın reklam, Analytics ve e-posta hizmetleri, Türkiye dışında ve ABD dahil farklı ülkelerdeki sunucularda veri işleyebilir. Google’ın veri kullanımı ve sunduğu korumalar aşağıdaki bağlantılarda açıklanır. Bu durum, geliştiricinin yerel oyun kayıtları için bir bulut kayıt hizmeti sunduğu anlamına gelmez.',
        ],
      },
      {
        id: 'retention', title: 'Saklama süreleri ve silme',
        paragraphs: [
          'Yerel oyun kayıtları ve yerel kurtarma yedeği, uygulama verileri cihazından silinene kadar kalabilir. iOS’ta uygulamayı silmek ile yalnızca boşaltmak farklıdır; boşaltma verileri koruyabilir. iCloud veya bilgisayar yedeklerini ayrıca kendi yedekleme ayarlarından yönetmelisin. Geliştirici cihazındaki oyun kaydını uzaktan silemez.',
          `Firebase/Google Analytics ölçüm verilerinin saklanması, kullanılan Google Analytics mülkünün yapılandırılmış veri saklama ayarlarına ve Google’ın ilgili hizmet politikalarına bağlıdır. Güncel saklama süresini öğrenmek veya silme talebi iletmek için ${profile.email} adresine yazabilirsin. Bir Analytics kaydı destek e-postanla kendiliğinden eşleşmez; talebin karşılanabilmesi için ilgili kaydın belirlenebilir olması gerekir. Ölçüm iznini kapatmak daha önce toplanan verileri otomatik silmez.`,
          `Normal destek yazışmaları ve gerekli ekleri, talebin kapanmasından itibaren en fazla ${supportRetentionMonths} ay saklanır; ardından geliştiricinin kontrolündeki kopyalar silinir. Amaç ortadan kalkmışsa veya bilgi gereksizse daha erken silinebilir. Bu süre içinde de silme talebinde bulunabilirsin.`,
          'Yasal bir yükümlülük veya somut bir uyuşmazlık nedeniyle daha uzun saklanması gereken bilgiler bu genel süreden istisnadır. Yalnız gerekli kayıtlar ilgili yükümlülük veya uyuşmazlık süresince tutulur; gerekçe sona erdiğinde silinir. Google’ın reklam verileri ve kendi hizmet kayıtları için saklama ve silme uygulamaları Google’ın politikalarına ve sunduğu kontrollere bağlıdır. Geliştirici Google’ın bütün kayıtlarını doğrudan silemez.',
        ],
      },
      {
        id: 'rights', title: 'Hakların ve taleplerin',
        paragraphs: [
          'Uygulanabilir veri koruma kuralları kapsamında; kişisel verilerinin işlenip işlenmediğini öğrenme, bunlara ve kullanım amaçlarına ilişkin bilgi isteme, aktarıldıkları alıcıları öğrenme, yanlış veya eksik bilgileri düzelttirme ve şartları oluştuğunda silme talep etme hakların vardır. Uygun durumlarda düzeltme veya silmenin alıcılara bildirilmesini, yalnız otomatik değerlendirmeden doğan aleyhine bir sonuca itiraz etmeyi ve hukuka aykırı işleme nedeniyle zararının giderilmesini de isteyebilirsin.',
          `Geliştiricinin kontrolündeki bilgiler için ${profile.email} adresine “ColorHop Gizlilik Talebi” konusuyla yazabilirsin. Talebini ve ilgili yazışmayı bulmaya yetecek bilgiyi belirt; başlangıçta kimlik belgesi veya parola göndermene gerek yoktur. Gerektiğinde kimliğini doğrulamak için ölçülü ek bilgi istenebilir. Talepler uygulanabilir mevzuatın öngördüğü sürelerde yanıtlanır.`,
          'Ölçüm iznini Ayarlar → Kullanım ve Kurulum Ölçümü üzerinden; reklam seçimlerini ise ilgili Reklam Gizliliği seçeneklerinden ayrı ayrı geri alabilir veya değiştirebilirsin. Geri alma önceki hukuka uygun işlemleri etkilemez. Bulunduğun yerdeki kurallara göre yetkili veri koruma kurumuna şikâyet ve ek hakların da olabilir.',
          'Avrupa Birliği veya Birleşik Krallık kuralları uygulanıyorsa, şartları oluştuğunda işlemeyi kısıtlama, meşru menfaate dayanan işlemeye itiraz etme ve taşınabilirlik kapsamındaki verilerini yapılandırılmış, yaygın kullanılan ve makineyle okunabilir biçimde alma hakların da olabilir. ABD’de uygulanabilir eyalet kurallarına göre reklam amaçlı veri paylaşımı veya hedefli reklamdan vazgeçme hakların bulunabilir; bölgen için sunulan Reklam Gizliliği seçeneklerini kullanabilir veya geliştiriciye yazabilirsin. Haklarını kullanman nedeniyle geliştiricinin sunduğu destek bakımından ayrımcılık yapılmaz.',
        ],
      },
      {
        id: 'children', title: 'Çocukların gizliliği',
        paragraphs: [
          'ColorHop genel kitleye yönelik bir bulmaca oyunudur. Oyun içinde ad, doğum tarihi, e-posta veya sohbet bilgisi girilmesi istenmez. Bu durum, reklam ve izin verilen ölçüm hizmetlerinin hiçbir teknik veri işlemediği anlamına gelmez; bu hizmetlerin veri kullanımı ve seçenekleri yukarıda açıklanmıştır.',
          `Bir ebeveyn veya veli olarak çocuğunun destek kanalı üzerinden kişisel bilgi paylaştığını düşünüyorsan ${profile.email} adresine yazabilirsin. Geliştiricinin kontrolündeki bilgilerin incelenmesini ve uygulanabilir kurallar kapsamında silinmesini isteyebilirsin.`,
        ],
      },
      {
        id: 'updates', title: 'Politika güncellemeleri',
        paragraphs: ['Oyunun özellikleri veya kullanılan hizmetler değiştikçe bu politika güncellenebilir. Güncel metin ve son güncelleme tarihi bu sayfada yayımlanır. Uygulanabilir kurallar gerektirdiğinde önemli değişiklikler için ek bilgilendirme veya izin sağlanır.'],
      },
    ],
    linksTitle: 'Google’ın gizlilik bilgileri', googlePrivacy: 'Google Gizlilik Politikası', googlePartners: 'Google’ın iş ortağı uygulamalarındaki bilgileri kullanımı', firebasePrivacy: 'Firebase gizlilik ve güvenlik bilgileri', contact: 'Gizlilik için iletişim',
  },
  en: {
    title: 'Privacy policy', updated: 'Last updated: October 25, 2026', back: 'Back to ColorHop', contents: 'On this page',
    intro: 'This policy explains local game records, advertising services’ data use, optional Firebase Analytics measurement, and information you share for support in the iOS version of ColorHop. It does not cover other applications or this website’s contact form.',
    sections: [
      {
        id: 'developer', title: 'Developer and contact',
        paragraphs: [`ColorHop is developed by ${profile.name}, an independent developer based in Türkiye. ${profile.name} is responsible for the personal data processing he carries out. Send privacy questions and data requests to ${profile.email}.`],
      },
      {
        id: 'game-data', title: 'Game information stored on your device',
        paragraphs: [
          'ColorHop does not require an account. Level progress, in-game coins, lives and refill times, assistance inventory, unlocked and selected appearances, badges, daily puzzles and rewards, tutorial status, and transaction records preventing duplicate rewards are stored on your device. Sound, vibration, and language preferences, along with your usage measurement choice, are also stored locally. Daily content and timers use the device’s date, time, time zone, and UTC offset.',
          'This information lets you continue playing, retain your preferences, and avoid receiving the same reward more than once. Your complete game record and its local recovery backup are not sent to a developer-operated server. If you allow measurement, selected gameplay events described in the Analytics section below may be sent to Google; this does not upload your complete game record. The developer does not provide cloud saving or an online player account. iOS backup features may separately back up application data according to your settings.',
          'The game does not request camera, microphone, contacts, or precise GPS location access. Appearances and assistance are obtained with in-game coins; the current version has no real-money in-app purchases.',
        ],
      },
      {
        id: 'advertising', title: 'Optional advertisements and information processed',
        paragraphs: [
          'ColorHop uses Google AdMob rewarded advertisements to offer lives or in-game coins. You choose whether to start an advertisement; the game has no banner advertisements or automatically displayed advertisements between levels. A reward is added when the advertising service reports completion. You can play without watching advertisements and wait for lives to refill normally.',
          'Opening a life or coin offer may trigger a check of the required privacy information and preload an advertisement. Network requests to Google can therefore occur while an advertisement is being prepared, before you press the button to play it. The required consent check takes place before an ad request.',
          'The Google Mobile Ads SDK may process IP addresses and inferred approximate location, device or app identifiers, ad requests, impressions and interactions, app interactions, and crash and performance information. Purposes include ad delivery and measurement, analytics, service performance improvements, security, and fraud prevention. The information processed depends on the SDK, device settings, permissions, and Google’s services.',
          'The developer does not upload your complete game record or in-game wallet file to the advertising service. However, with your separate measurement permission, selected events such as level identifiers and results may be sent to Firebase Analytics and, when linked, used to measure Google Ads campaigns. These events and technical information collected by the advertising service are separate from the complete game record on your device.',
        ],
      },
      {
        id: 'analytics', title: 'Optional usage and install measurement',
        paragraphs: [
          'This section applies to ColorHop 1.1.0 and later versions containing Firebase Analytics; earlier releases may not include this feature. With your permission, Google Firebase Analytics is used to understand app usage and installs, evaluate how levels are played, and measure the results of Google Ads campaigns.',
          'Measurement may include automatic SDK first-open and session events, level starts and results, and tutorial completion. Events may include a level identifier, game mode, completion status, move count, active playing time, failure reason, and tutorial step. The Firebase SDK may also process pseudonymous identifiers such as an app-instance identifier, device and app information, and automatically collected usage information. Measurement is therefore not described as completely anonymous. This integration does not add your name, email address, phone number, or precise GPS location to custom Analytics events.',
          'This measurement is off by default. You can allow it on the Usage and Install Measurement screen or continue playing without allowing it. You can change your choice through Settings → Usage and Install Measurement. Turning it off stops subsequent measurement collection; it does not automatically delete data already processed.',
          'Data is processed by Google services and, when a Google Ads account is linked, may be used to measure installs and advertising performance. This Firebase configuration keeps personalized advertising signals disabled and does not enable Firebase access to Apple’s advertising identifier (IDFA). This measurement permission is separate from the AdMob/UMP privacy choices for rewarded advertisements; changing one does not replace the other.',
        ],
      },
      {
        id: 'choices', title: 'Advertising choices and iOS permissions',
        paragraphs: [
          'Google’s User Messaging Platform (UMP) presents an advertising privacy form where applicable. Its consent status is checked before requesting advertisements. When required, you can reopen and change your choices through Settings → Reklam Gizliliği (Ad Privacy).',
          'Declining personalized advertisements does not automatically stop all technical processing by advertising services. The choices in the form and your device settings affect which advertisements can be prepared. Choosing not to watch an advertisement does not undo an ad request or record already sent.',
          'The current game flow does not present an iOS App Tracking Transparency (ATT) authorization prompt. ATT authorization and Google’s advertising privacy form are separate mechanisms; a choice in one does not replace the other. You can manage iOS privacy settings on your device.',
        ],
      },
      {
        id: 'support', title: 'Support correspondence',
        paragraphs: [
          `When you email ${profile.email} for support or privacy matters, your email address, name if supplied, message, attachments, and correspondence dates are processed. They are used to answer your request, follow up on the issue, and refer to a previous resolution of the same issue when needed. Correspondence is not used to build a marketing list.`,
          'The support address uses Gmail, so correspondence is also processed and stored by Google’s email service. Do not send identity documents, passwords, payment information, or other sensitive information that is unnecessary for your request. Information and attachments unnecessary to understand the issue are deleted earlier.',
        ],
      },
      {
        id: 'legal-bases', title: 'Purposes and legal grounds',
        paragraphs: [
          'Local game records are used on your device to maintain gameplay and preferences. Optional Firebase Analytics measurement relies on your consent and remains off if you do not choose to allow it. Advertising-related processing requiring consent separately uses the applicable consent or permission mechanism. For processing carried out by Google itself, purposes and grounds are described in its privacy notices and consent information.',
          'Where European Union or United Kingdom data protection rules apply, the developer’s handling of support requests and necessary follow-up relies on legitimate interests balanced against your rights (GDPR Article 6(1)(f)). Optional Analytics measurement and advertising processing requiring consent rely on consent, and mandatory legal processing relies on the relevant legal obligation.',
          'Support correspondence is processed for the legitimate interests of responding to your request and following up on technical issues, provided your fundamental rights and freedoms are not harmed and processing is limited to necessary information (Article 5(2)(f) of Türkiye’s Personal Data Protection Law, KVKK). Records necessary for a legal obligation or a specific legal dispute may be retained to meet that obligation or establish, exercise, or protect a right (KVKK Articles 5(2)(ç) and 5(2)(e)).',
        ],
      },
      {
        id: 'sharing', title: 'Service providers and international processing',
        paragraphs: [
          'The developer does not sell your local level progress or upload it to a server for his own advertising profiling. Google and relevant advertising service providers may process technical information when advertisements are prepared or shown. With your separate measurement permission, events and related technical information may be processed by Google Firebase Analytics/Google Analytics and, when an account is linked, for Google Ads campaign measurement. Google also processes support correspondence as the email service provider. Where legally required, information limited to the relevant request may be shared with competent authorities.',
          'Google’s advertising, Analytics, and email services may process information on servers outside Türkiye, including in the United States and other countries. The links below describe Google’s data use and safeguards. This does not mean that the developer offers a cloud saving service for local game records.',
        ],
      },
      {
        id: 'retention', title: 'Retention periods and deletion',
        paragraphs: [
          'Local game records and the local recovery backup may remain until application data is deleted from your device. Deleting an iOS app differs from offloading it; offloading may retain its data. Manage iCloud or computer backups separately through your backup settings. The developer cannot remotely delete your device’s game record.',
          `Retention of Firebase/Google Analytics measurement data depends on the configured data retention settings of the Google Analytics property and Google’s applicable service policies. To ask about the current retention period or request deletion, email ${profile.email}. An Analytics record is not automatically matched to your support email; fulfilling a request requires being able to identify the relevant record. Turning measurement off does not automatically delete previously collected data.`,
          `Routine support correspondence and necessary attachments are retained for no more than ${supportRetentionMonths} months after the request is closed; copies under the developer’s control are then deleted. Information may be deleted earlier if its purpose has ended or it is unnecessary. You may also request deletion during this period.`,
          'Information that must be retained longer for a legal obligation or a specific dispute is an exception to this general period. Only necessary records are kept for the duration of that obligation or dispute and deleted when the reason ends. Retention and deletion of Google’s advertising data and its own service records depend on Google’s policies and available controls. The developer cannot directly delete all of Google’s records.',
        ],
      },
      {
        id: 'rights', title: 'Your rights and requests',
        paragraphs: [
          'Under applicable data protection rules, you have rights to learn whether your personal data is processed, request information about it and its purposes, learn its recipients, correct inaccurate or incomplete information, and request deletion when the conditions are met. Where applicable, you may also request notification of corrections or deletion to recipients, object to an adverse outcome based solely on automated evaluation, and seek compensation for harm caused by unlawful processing.',
          `For information under the developer’s control, email ${profile.email} with the subject “ColorHop Privacy Request.” Describe your request and provide enough information to locate the relevant correspondence; you do not need to send an identity document or password initially. Proportionate additional verification may be requested when necessary. Requests are answered within the periods required by applicable law.`,
          'You can withdraw or change measurement permission through Settings → Usage and Install Measurement and manage advertising choices separately through the relevant Ad Privacy options. Withdrawal does not affect earlier lawful processing. Depending on the rules where you live, you may also complain to a competent data protection authority and have additional rights.',
          'Where European Union or United Kingdom rules apply and the conditions are met, you may also restrict processing, object to processing based on legitimate interests, and receive data covered by portability in a structured, commonly used, machine-readable format. Applicable US state rules may provide rights to opt out of advertising-related sharing or targeted advertising; use the Ad Privacy options available for your region or contact the developer. Exercising your rights will not result in discriminatory treatment in support provided by the developer.',
        ],
      },
      {
        id: 'children', title: 'Children’s privacy',
        paragraphs: [
          'ColorHop is a puzzle game for a general audience. The game does not ask players to enter a name, date of birth, email address, or chat information. This does not mean that advertising and permitted measurement services process no technical information; their data use and choices are described above.',
          `If you are a parent or guardian and believe your child shared personal information through the support channel, email ${profile.email}. You may request review and deletion of information under the developer’s control in accordance with applicable rules.`,
        ],
      },
      {
        id: 'updates', title: 'Policy updates',
        paragraphs: ['This policy may change as game features or services change. The current text and last updated date are published here. Additional notice or consent for significant changes will be provided when applicable rules require it.'],
      },
    ],
    linksTitle: 'Google’s privacy information', googlePrivacy: 'Google Privacy Policy', googlePartners: 'How Google uses information from partner apps', firebasePrivacy: 'Firebase privacy and security information', contact: 'Privacy contact',
  },
} satisfies Record<Locale, PrivacyContent>;
