export type Locale = 'tr' | 'en';

export function localizedPath(path: string, locale: Locale): string {
  const base = path === '/en' ? '/' : path.startsWith('/en/') ? path.slice(3) : path;
  return locale === 'en' ? `/en${base}` : base;
}

export const translations = {
  tr: {
    title: 'Bilgisayar Mühendisi',
    introduction: 'Dokuz Eylül Üniversitesi Bilgisayar Mühendisliği mezunuyum. Mobil ve web uygulamaları geliştiriyor, yapay zekâ alanında çalışmalar yapıyorum. Kendi uygulama projelerimde hem kullanıcı arayüzü hem de yazılım geliştirme süreçleriyle ilgileniyorum. Burada geliştirdiğim uygulamaları ve yeni çalışmalarımı paylaşıyorum.',
    skip: 'İçeriğe geç', navigation: 'Ana gezinme', discover: 'Keşfet', about: 'Hakkımda', privacy: 'Site gizliliği',
    apps: 'Uygulamalar', allApps: 'Tüm uygulamalar', contact: 'İletişim', getInTouch: 'İletişime geç',
    menu: 'Menü', openMenu: 'Menüyü aç', closeMenu: 'Menüyü kapat', language: 'Dil seçimi',
    exploreApps: 'Uygulamaları incele', sendMessage: 'Mesaj gönder',
    characterAlt: "Emirhan'ı temsil eden, dizüstü bilgisayarda çalışan oyun karakteri",
    gallery: 'Uygulama galerisi', carousel: 'karusel', slide: 'slayt',
    featureApp: 'uygulamasını öne getir', openApp: 'sayfasını aç', previousApp: 'Önceki uygulama', nextApp: 'Sonraki uygulama',
    appDescription: "Emirhan Güler'in uygulaması.", viewInStore: 'App Store’da görüntüle',
    contactDescription: "Emirhan Güler'e mesaj gönderin.",
    contactIntro: 'Adınızı ve e-posta adresinizi paylaşmadan mesaj gönderebilirsiniz. Yanıt almak isterseniz e-posta alanını doldurun.',
    home: 'Ana sayfa', contactForm: 'İletişim formu', name: 'Adınız', email: 'E-posta', optional: '(isteğe bağlı)',
    subject: 'Konu', message: 'Mesajınız', placeholder: 'Mesajınızı buraya yazın…', hint: 'En az 10 karakter.',
    honeypot: 'Bu alanı boş bırakın', serviceBefore: 'Mesajınız', serviceAfter: 'üzerinden iletilir.',
    noScript: 'Gönderim sırasında doğrulama için FormSubmit sayfasına yönlendirileceksiniz.',
    form: {
      validation: 'Lütfen en az 10 karakterlik bir mesaj yazın.', anonymous: 'İsimsiz ziyaretçi',
      subjectPrefix: 'Kişisel site: ', defaultSubject: 'Kişisel siteden yeni mesaj',
      sending: 'İletiliyor…', submit: 'Mesajı gönder', success: 'Mesajınız alındı. Teşekkürler.',
      activation: 'Mesaj gönderimi henüz etkinleştirilmemiş. Yukarıdaki e-posta adresinden ulaşabilirsiniz.',
      failure: 'Mesaj iletilemedi. Yazdıklarınız korunuyor; tekrar deneyebilir veya e-posta ile ulaşabilirsiniz.',
    },
  },
  en: {
    title: 'Computer Engineer',
    introduction: 'I’m a Computer Engineering graduate of Dokuz Eylül University. I develop mobile and web applications and work on artificial intelligence projects. In my own app projects, I’m involved in both user interface design and software development. Here, I share the applications I build and my latest work.',
    skip: 'Skip to content', navigation: 'Main navigation', discover: 'Explore', about: 'About me', privacy: 'Website privacy',
    apps: 'Apps', allApps: 'All apps', contact: 'Contact', getInTouch: 'Get in touch',
    menu: 'Menu', openMenu: 'Open menu', closeMenu: 'Close menu', language: 'Choose language',
    exploreApps: 'Explore my apps', sendMessage: 'Send a message',
    characterAlt: 'A game character representing Emirhan working on a laptop',
    gallery: 'App gallery', carousel: 'carousel', slide: 'slide',
    featureApp: 'Show app:', openApp: 'Open app page:', previousApp: 'Previous app', nextApp: 'Next app',
    appDescription: 'An app by Emirhan Güler.', viewInStore: 'View on the App Store',
    contactDescription: 'Send a message to Emirhan Güler.',
    contactIntro: 'You can send a message without sharing your name or email address. If you’d like a reply, please fill in the email field.',
    home: 'Home', contactForm: 'Contact form', name: 'Your name', email: 'Email', optional: '(optional)',
    subject: 'Subject', message: 'Your message', placeholder: 'Write your message here…', hint: 'At least 10 characters.',
    honeypot: 'Leave this field empty', serviceBefore: 'Your message is delivered via', serviceAfter: '.',
    noScript: 'You will be redirected to FormSubmit for verification when you submit.',
    form: {
      validation: 'Please write a message of at least 10 characters.', anonymous: 'Anonymous visitor',
      subjectPrefix: 'Personal website: ', defaultSubject: 'New message from the personal website',
      sending: 'Sending…', submit: 'Send message', success: 'Your message has been received. Thank you.',
      activation: 'Messaging has not been activated yet. You can reach me at the email address above.',
      failure: 'Your message could not be sent. Your text has been kept; please try again or contact me by email.',
    },
  },
};
