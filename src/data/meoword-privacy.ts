import type { Locale } from './i18n';
import { profile } from './profile';
import { supportRetentionMonths, type PrivacyDocument } from './privacy';

export const meowordPrivacy: Record<Locale, PrivacyDocument> = {
  tr: {
    title: 'Gizlilik politikası',
    updated: 'Son güncelleme: 26 Aralık 2026',
    back: 'Meoword’e dön',
    contents: 'Bu sayfada',
    intro: 'Bu politika, Meoword’ün iOS ve masaüstü sürümlerindeki yerel oyun kayıtlarını, çevrim dışı çalışma yapısını ve destek için paylaştığın bilgileri açıklar. Diğer uygulamalar veya bu web sitesinin iletişim formu bu metnin kapsamında değildir.',
    sections: [
      {
        id: 'developer',
        title: 'Geliştirici ve iletişim',
        paragraphs: [
          `Meoword, Türkiye’de bulunan bağımsız geliştirici ${profile.name} tarafından geliştirilir. Geliştiricinin yürüttüğü kişisel veri işlemlerinin sorumlusu ${profile.name}’dir. Gizlilik sorularını ve veri taleplerini ${profile.email} adresine gönderebilirsin.`,
        ],
      },
      {
        id: 'game-data',
        title: 'Cihazında tutulan oyun bilgileri',
        paragraphs: [
          'Meoword hesap oluşturmanı istemez ve tamamen çevrim dışı çalışacak şekilde tasarlanmıştır. Oyuncu adın (takma ad), seçtiğin ve açtığın kedi avatarları ile ortam temaları, bölüm ilerlemen, bulunan kelimeler, günlük bulmaca kayıtların, kedi albümü kartların, oyun içi coin bakiyen, joker envanterin, görev/başarı durumun, günlük serin, Hızlı Pati rekorun ve ses/müzik/animasyon tercihlerin yalnızca cihazında yerel olarak saklanır.',
          'Oyun, veri kaybını önlemek için ana kayıt dosyasının yanında cihazında bir yerel kurtarma yedeği de tutar. Günlük bulmaca takvimi için cihazın UTC saati üzerinden sabit İstanbul saat dilimi (UTC+03:00) hesaplanır. Bu yerel oyun kayıtları geliştiriciye ait bir sunucuya gönderilmez; geliştiricinin sunduğu bir bulut kayıt veya çevrimiçi oyuncu hesabı yoktur. iOS’un yedekleme özellikleri, kendi ayarlarına bağlı olarak uygulama verilerini ayrıca yedekleyebilir.',
          'Meoword kamera, mikrofon, kişiler, fotoğraf arşivi veya konum erişimi istemez. Mevcut sürümde üçüncü taraf reklam SDK’sı, analitik/izleme aracı veya gerçek parayla uygulama içi satın alma bulunmaz.',
        ],
      },
      {
        id: 'external-links',
        title: 'Uygulama içi harici bağlantılar',
        paragraphs: [
          'Ayarlar → Görsel Kaynakları ekranında ve kazanılan kedi kartlarının fotoğraf bilgisinde, ilgili gerçek kedi fotoğraflarının Wikimedia Commons kaynak ve lisans sayfalarına bağlantılar yer alır. Bu bağlantılara dokunduğunda cihazının varsayılan tarayıcısı açılır; açılan harici siteler kendi gizlilik politikalarına tabidir.',
        ],
      },
      {
        id: 'support',
        title: 'Destek yazışmaları',
        paragraphs: [
          `Destek, sözlük önerisi veya gizlilik talepleri için ${profile.email} adresine e-posta gönderdiğinde e-posta adresin, varsa adın, mesajın, eklerin ve yazışma tarihleri işlenir. Bunlar talebini yanıtlamak, sorunu takip etmek ve gerektiğinde aynı sorunla ilgili önceki çözümü değerlendirmek içindir. Bu yazışmalar pazarlama listesi oluşturmak için kullanılmaz.`,
          'Destek adresi Gmail kullanır; yazışmalar Google’ın e-posta hizmetinde de işlenir ve saklanır. Talebin için gerekmeyen kimlik belgesi, parola, ödeme bilgisi veya başka hassas bilgileri gönderme.',
        ],
      },
      {
        id: 'legal-bases',
        title: 'İşleme amaçları ve hukuki sebepler',
        paragraphs: [
          'Yerel oyun kayıtları yalnızca oyun işlevlerini ve tercihlerini cihazında sürdürmek için kullanılır; geliştirici tarafından uzaktan toplanmaz.',
          'Destek yazışmaları; talebine yanıt vermek ve teknik sorunu takip etmek yönündeki meşru menfaat kapsamında, temel hak ve özgürlüklerine zarar vermemek ve gerekli bilgilerle sınırlı kalmak şartıyla işlenir (KVKK m. 5/2-f; Avrupa Birliği veya Birleşik Krallık kuralları uygulanıyorsa GDPR m. 6/1-f). Yasal bir yükümlülük veya somut bir hukuki uyuşmazlık için gerekli kayıtlar, ilgili yükümlülüğün yerine getirilmesi veya bir hakkın tesisi, kullanılması ya da korunması dayanaklarıyla saklanabilir (KVKK m. 5/2-ç ve e).',
        ],
      },
      {
        id: 'retention',
        title: 'Saklama süreleri ve silme',
        paragraphs: [
          'Yerel oyun kayıtları ve yerel kurtarma yedeği, uygulama verileri cihazından silinene kadar kalır. iOS’ta uygulamayı silmek ile yalnızca boşaltmak farklıdır; boşaltma verileri koruyabilir. iCloud veya bilgisayar yedeklerini kendi yedekleme ayarlarından yönetebilirsin. Geliştirici cihazındaki oyun kaydını uzaktan silemez.',
          `Normal destek yazışmaları ve gerekli ekleri, talebin kapanmasından itibaren en fazla ${supportRetentionMonths} ay saklanır; ardından geliştiricinin kontrolündeki kopyalar silinir. Bu süre içinde de silme talebinde bulunabilirsin.`,
        ],
      },
      {
        id: 'rights',
        title: 'Hakların ve taleplerin',
        paragraphs: [
          'Uygulanabilir veri koruma kuralları (KVKK ve ilgili durumlarda GDPR) kapsamında; kişisel verilerinin işlenip işlenmediğini öğrenme, bilgi isteme, yanlış veya eksik bilgileri düzelttirme ve şartları oluştuğunda silme talep etme hakların vardır.',
          `Geliştiricinin kontrolündeki destek yazışmalarına ilişkin taleplerin için ${profile.email} adresine “Meoword Gizlilik Talebi” konusuyla yazabilirsin. Talepler uygulanabilir mevzuatın öngördüğü sürelerde yanıtlanır.`,
        ],
      },
      {
        id: 'children',
        title: 'Çocukların gizliliği',
        paragraphs: [
          'Meoword aile dostu, genel kitleye yönelik bir kelime oyunudur. Oyun içinde gerçek ad, doğum tarihi, e-posta, sohbet veya çevrim içi profil bilgisi toplanmaz; reklam veya üçüncü taraf izleme bulunmaz.',
          `Bir ebeveyn veya veli olarak çocuğunun destek e-postası üzerinden kişisel bilgi paylaştığını düşünüyorsan ${profile.email} adresine yazarak bilgilerin incelenmesini ve silinmesini isteyebilirsin.`,
        ],
      },
      {
        id: 'updates',
        title: 'Politika güncellemeleri',
        paragraphs: [
          'Oyunun özellikleri değiştikçe (örneğin ileride isteğe bağlı reklam, bulut yedekleme veya uygulama içi satın alma eklenirse) bu politika güncellenir ve güncel metin son güncelleme tarihiyle birlikte bu sayfada yayımlanır.',
        ],
      },
    ],
    linksTitle: 'İlgili gizlilik bağlantıları',
    links: [
      { label: 'Google Gizlilik Politikası (Destek e-postası / Gmail)', href: 'https://policies.google.com/privacy?hl=tr' },
    ],
    contact: 'Gizlilik için iletişim',
  },
  en: {
    title: 'Privacy policy',
    updated: 'Last updated: December 26, 2026',
    back: 'Back to Meoword',
    contents: 'On this page',
    intro: 'This policy explains local game records, offline operation, and information you share for support in the iOS and desktop versions of Meoword. It does not cover other applications or this website’s contact form.',
    sections: [
      {
        id: 'developer',
        title: 'Developer and contact',
        paragraphs: [
          `Meoword is developed by ${profile.name}, an independent developer based in Türkiye. ${profile.name} is responsible for the personal data processing he carries out. Send privacy questions and data requests to ${profile.email}.`,
        ],
      },
      {
        id: 'game-data',
        title: 'Game information stored on your device',
        paragraphs: [
          'Meoword does not require an account and is designed to work completely offline. Your chosen nickname, unlocked and selected cat avatars and themes, level progress, discovered words, daily puzzle records, cat album cards, in-game coin balance, hint inventory, mission and achievement progress, daily streak, Fast Paw high score, and sound, music, and motion preferences are stored locally on your device only.',
          'To protect against data loss, the game also maintains a local recovery backup beside the main save file on your device. Daily calendar dates are calculated locally using your device’s UTC clock with a fixed Istanbul offset (UTC+03:00). Local game records are never uploaded to a developer-operated server, and the developer does not offer cloud saving or online player accounts. iOS backup features may separately back up application data according to your device settings.',
          'Meoword does not request access to your camera, microphone, contacts, photo library, or location. The current version contains no third-party advertising SDKs, analytics or tracking SDKs, or real-money in-app purchases.',
        ],
      },
      {
        id: 'external-links',
        title: 'External links inside the app',
        paragraphs: [
          'The Settings → Visual Credits screen and unlocked cat breed cards include links to Wikimedia Commons source and license pages for the real cat photographs used in the album. Tapping those links opens your device’s default web browser, and external websites are governed by their own privacy policies.',
        ],
      },
      {
        id: 'support',
        title: 'Support correspondence',
        paragraphs: [
          `When you email ${profile.email} for support, dictionary suggestions, or privacy requests, your email address, name if supplied, message, attachments, and correspondence dates are processed to answer your request and follow up on the issue. Correspondence is not used to build a marketing list.`,
          'The support address uses Gmail, so correspondence is also processed and stored by Google’s email service. Do not send identity documents, passwords, payment information, or other unnecessary sensitive details.',
        ],
      },
      {
        id: 'legal-bases',
        title: 'Purposes and legal grounds',
        paragraphs: [
          'Local game records are used solely on your device to maintain gameplay and preferences and are not collected remotely by the developer.',
          'Support correspondence is processed on the basis of legitimate interests to respond to your inquiry and resolve technical issues, balanced against your rights and limited to necessary information (Article 5(2)(f) of Türkiye’s KVKK; and GDPR Article 6(1)(f) where EU or UK rules apply). Records needed for a legal obligation or specific legal dispute may be retained under the applicable legal obligation or right-protection grounds.',
        ],
      },
      {
        id: 'retention',
        title: 'Retention periods and deletion',
        paragraphs: [
          'Local game records and the local recovery backup remain on your device until you delete the application data. Deleting an iOS app differs from offloading it; offloading may preserve its data. Manage iCloud or computer backups through your device settings. The developer cannot remotely delete local save data on your device.',
          `Routine support correspondence and necessary attachments are retained for no more than ${supportRetentionMonths} months after the request is closed, after which copies under the developer’s control are deleted. You may also request deletion earlier.`,
        ],
      },
      {
        id: 'rights',
        title: 'Your rights and requests',
        paragraphs: [
          'Under applicable data protection laws (including KVKK and, where applicable, GDPR), you have rights to learn whether your personal data is processed, request access and information, request correction of inaccurate data, and request deletion when the legal conditions are met.',
          `For requests regarding support correspondence under the developer’s control, email ${profile.email} with the subject “Meoword Privacy Request.” Requests are answered within the timeframes required by applicable law.`,
        ],
      },
      {
        id: 'children',
        title: 'Children’s privacy',
        paragraphs: [
          'Meoword is a family-friendly word puzzle game for a general audience. The game does not collect real names, dates of birth, email addresses, chat messages, or online profiles, and contains no ads or third-party tracking.',
          `If you are a parent or guardian and believe your child shared personal information via support email, contact ${profile.email} to request review and deletion.`,
        ],
      },
      {
        id: 'updates',
        title: 'Policy updates',
        paragraphs: [
          'If game features change in the future (for example, if optional ads, cloud sync, or in-app purchases are added), this policy will be updated and published on this page with a revised last-updated date.',
        ],
      },
    ],
    linksTitle: 'Related privacy links',
    links: [
      { label: 'Google Privacy Policy (Support email / Gmail)', href: 'https://policies.google.com/privacy?hl=en' },
    ],
    contact: 'Privacy contact',
  },
};
