import type { Locale } from './i18n';
import { profile } from './profile';
import { supportRetentionMonths, type PrivacyDocument } from './privacy';

export const websitePrivacy = {
  tr: {
    title: 'Site gizlilik bildirimi', updated: 'Son güncelleme: 10 Ekim 2026', back: 'Ana sayfaya dön', contents: 'Bu sayfada',
    intro: 'Bu bildirim emirhan-guler.com ziyaretlerini, iletişim formunu ve bu site üzerinden başlayan yazışmaları kapsar. ColorHop ve Hydra’nın uygulama içi veri işlemleri bu bildirimin kapsamında değildir; her uygulamanın gizlilik politikası kendi tanıtım sayfasında ayrıca bulunur.',
    sections: [
      { id: 'controller', title: 'Sorumlu ve iletişim', paragraphs: [
        `Site, Türkiye’de bulunan ${profile.name} tarafından işletilir. Site kapsamında yürüttüğü kişisel veri işlemlerinin sorumlusu ${profile.name}’dir. Gizlilik soruları ve hak talepleri için ${profile.email} adresine yazabilirsin.`,
      ] },
      { id: 'visits', title: 'Siteyi ziyaret ettiğinde', paragraphs: [
        'Sitenin Cloudflare Pages üzerinden sunulması sırasında Cloudflare; IP adresi, istenen adres, istek zamanı, tarayıcı ve bağlantı bilgileri gibi teknik bilgileri siteyi ulaştırmak, güvenliği sağlamak ve kötüye kullanımı önlemek için işleyebilir. Bu teknik işlemler iletişim formundan bağımsızdır.',
        'Site koduna reklam, kullanıcı hesabı, ziyaretçi profilleme veya üçüncü taraf analiz betiği eklenmemiştir. Yazı tipleri siteden sunulur. Site kodu analiz veya reklam çerezi oluşturmaz; hizmet sağlayıcıların güvenlik ve doğrulama işlemleri ayrı olabilir. Tarayıcın önbellek ve çerezlerini kendi ayarlarından yönetebilirsin.',
      ] },
      { id: 'messages', title: 'Mesaj gönderdiğinde', paragraphs: [
        `Formda mesaj zorunludur; ad, e-posta ve konu isteğe bağlıdır. Gönderdiğin alanlar FormSubmit üzerinden ${profile.email} adresindeki Gmail gelen kutusuna iletilir. Doğrudan e-posta gönderirsen adresin, mesajın, varsa adın ve eklerin ile yazışma tarihleri işlenir. E-posta adresi paylaşmazsan sana e-posta ile yanıt verilemez.`,
        'Adını veya e-postanı yazmamak, teknik olarak tamamen anonim olduğun anlamına gelmez. FormSubmit, bağlantıyı ve gönderimi gerçekleştirmek veya kötüye kullanımı önlemek için IP adresi ve teknik istek bilgileri işleyebilir. Hizmet doğrulama isteyebilir. Form aracılığıyla parola, kimlik belgesi, ödeme bilgisi veya gereksiz hassas bilgi gönderme.',
      ] },
      { id: 'purposes', title: 'Amaçlar ve hukuki sebepler', paragraphs: [
        'Mesajlar yalnız talebini değerlendirmek, yanıtlamak ve gerekli takibi yapmak için kullanılır; pazarlama listesi oluşturulmaz. Sitenin sunulması ve korunması ile talep ettiğin iletişimin yürütülmesi, gerekli bilgilerle sınırlı ve haklarınla dengelenmiş meşru menfaate dayanır (KVKK m. 5/2-f; uygulanıyorsa GDPR m. 6/1-f). Yasal yükümlülükler ve somut hukuki uyuşmazlıklar için gerekli kayıtlar ilgili yasal dayanakla işlenebilir.',
        'Bu bildirim bir reklam izni veya sınırsız veri kullanım onayı değildir. İsteğe bağlı alanları boş bırakabilirsin; formu kullanmadan e-posta ile de iletişim kurabilirsin.',
      ] },
      { id: 'providers', title: 'Hizmet sağlayıcılar ve yurt dışı işlemler', paragraphs: [
        'Cloudflare siteyi sunar ve korur; FormSubmit form gönderimini iletir; Google/Gmail yazışmaları işler ve saklar. Bu sağlayıcılar Türkiye dışındaki, ABD dahil farklı ülkelerdeki altyapıları kullanabilir. Hukuken gerekli olduğunda yalnız ilgili kayıtlar yetkili mercilerle paylaşılabilir. Geliştirici iletişim mesajlarını satmaz veya reklam profillemesi için paylaşmaz.',
        'Sağlayıcıların kendi veri kullanımları ve güvenceleri aşağıdaki bağlantılarda açıklanır. Uluslararası işleme hakkında ek bilgi veya geliştiricinin kontrolündeki kayıtlarla ilgili talep için iletişim adresini kullanabilirsin.',
      ] },
      { id: 'retention', title: 'Saklama ve silme', paragraphs: [
        `Normal iletişim ve destek yazışmaları, talebin kapanmasından itibaren en fazla ${supportRetentionMonths} ay tutulur; sonra geliştiricinin kontrolündeki kopyalar silinir. Gereksiz bilgiler daha erken silinir. Somut bir hukuki uyuşmazlık veya yasal yükümlülük için gerekli olan sınırlı kayıtlar gerekçe devam ettiği sürece saklanabilir.`,
        'FormSubmit, kendi dokümantasyonunda form gönderimlerini 30 gün arşivlediğini belirtir. Bu süre, geliştiricinin Gmail gelen kutusundaki kopyanın süresinden ayrıdır. Sağlayıcıların teknik, güvenlik ve yedek kayıtları kendi uygulamalarına bağlıdır; geliştirici bunların tamamını doğrudan silemez.',
      ] },
      { id: 'rights', title: 'Hakların ve başvuru', paragraphs: [
        `Uygulanabilir kurallar kapsamında verilerin hakkında bilgi ve erişim, düzeltme veya şartları oluştuğunda silme talep edebilirsin. KVKK kapsamındaki diğer hakların da saklıdır. Avrupa Birliği veya Birleşik Krallık kuralları uygulanıyorsa şartları oluştuğunda işlemeyi kısıtlama, meşru menfaate dayanan işlemeye itiraz ve veri taşınabilirliği hakların da olabilir. Taleplerini ${profile.email} adresine “Site Gizlilik Talebi” konusuyla gönder.`,
        'Talebini ve ilgili kaydı bulmaya yetecek bilgiyi belirt; başlangıçta kimlik belgesi veya parola gönderme. Gerektiğinde ölçülü doğrulama bilgisi istenebilir. Talepler uygulanabilir mevzuattaki sürelerde yanıtlanır. Yetkili veri koruma kurumuna şikâyet hakkın olabilir. Bir çocuğun mesajla kişisel bilgi paylaştığını düşünüyorsan ebeveyn veya veli olarak da yazabilirsin.',
        'İşleme şekli veya hizmetler değiştiğinde bu bildirim ve güncelleme tarihi değiştirilir; uygulanabilir kurallar gerektiriyorsa ayrıca bilgilendirme yapılır.',
      ] },
    ],
    linksTitle: 'Hizmet sağlayıcıların açıklamaları', contact: 'Gizlilik için iletişim',
    links: [
      { label: 'Cloudflare gizlilik politikası', href: 'https://www.cloudflare.com/privacypolicy/' },
      { label: 'FormSubmit gizlilik açıklaması', href: 'https://formsubmit.co/privacy.pdf' },
      { label: 'FormSubmit gönderim arşivi', href: 'https://formsubmit.co/documentation' },
      { label: 'Google gizlilik politikası', href: 'https://policies.google.com/privacy?hl=tr' },
    ],
  },
  en: {
    title: 'Website privacy notice', updated: 'Last updated: October 10, 2026', back: 'Back to home', contents: 'On this page',
    intro: 'This notice covers visits to emirhan-guler.com, its contact form, and correspondence started through this website. It does not cover data processing inside ColorHop or Hydra; each app has a separate privacy policy linked from its product page.',
    sections: [
      { id: 'controller', title: 'Controller and contact', paragraphs: [
        `The website is operated by ${profile.name}, based in Türkiye. ${profile.name} is responsible for the personal data processing he carries out through this website. Send privacy questions and rights requests to ${profile.email}.`,
      ] },
      { id: 'visits', title: 'When you visit', paragraphs: [
        'When the website is delivered through Cloudflare Pages, Cloudflare may process technical information such as your IP address, requested URL, request time, browser, and connection details to deliver the website, provide security, and prevent abuse. This is separate from the contact form.',
        'The website code includes no advertisements, user accounts, visitor profiling, or third-party analytics scripts. Fonts are served from the website. Its code does not set analytics or advertising cookies; service providers may separately carry out security and verification operations. You can manage browser cache and cookies in your browser settings.',
      ] },
      { id: 'messages', title: 'When you send a message', paragraphs: [
        `The form requires a message; name, email, and subject are optional. Submitted fields are delivered through FormSubmit to the Gmail inbox at ${profile.email}. If you email directly, your address, message, name and attachments if supplied, and correspondence dates are processed. Without an email address, you cannot receive an email reply.`,
        'Omitting your name or email does not make the submission technically anonymous. FormSubmit may process your IP address and technical request information to establish the connection, deliver the submission, or prevent abuse. The service may request verification. Do not submit passwords, identity documents, payment details, or unnecessary sensitive information.',
      ] },
      { id: 'purposes', title: 'Purposes and legal grounds', paragraphs: [
        'Messages are used only to consider and respond to your request and provide necessary follow-up, not to build a marketing list. Delivering and protecting the website and handling the communication you request rely on legitimate interests, limited to necessary information and balanced against your rights (KVKK Article 5(2)(f); GDPR Article 6(1)(f) where applicable). Limited records necessary for legal obligations or specific legal disputes may be processed on the relevant legal grounds.',
        'This notice is not advertising consent or authorization for unlimited data use. You may leave optional fields blank and contact the developer by email instead of using the form.',
      ] },
      { id: 'providers', title: 'Providers and international processing', paragraphs: [
        'Cloudflare delivers and protects the website; FormSubmit delivers form submissions; Google/Gmail processes and stores correspondence. These providers may use infrastructure outside Türkiye, including in the United States and other countries. Where legally required, relevant records may be shared with competent authorities. The developer does not sell contact messages or share them for advertising profiling.',
        'The links below describe the providers’ own data use and safeguards. Use the contact address to request further information about international processing or records under the developer’s control.',
      ] },
      { id: 'retention', title: 'Retention and deletion', paragraphs: [
        `Routine contact and support correspondence is retained for no more than ${supportRetentionMonths} months after the request is closed; copies under the developer’s control are then deleted. Unnecessary information is deleted earlier. Limited records needed for a specific legal dispute or legal obligation may be retained while that reason continues.`,
        'FormSubmit states in its documentation that form submissions are archived for 30 days. This is separate from the retention of the copy in the developer’s Gmail inbox. Providers’ technical, security, and backup records are subject to their own practices; the developer cannot directly delete all of them.',
      ] },
      { id: 'rights', title: 'Your rights and requests', paragraphs: [
        `Under applicable rules, you may request information about and access to your data, correction, or deletion when the conditions are met. Other rights under Türkiye’s KVKK remain available. Where European Union or United Kingdom rules apply, rights to restrict processing, object to legitimate-interest processing, and data portability may also apply when their conditions are met. Email ${profile.email} with the subject “Website Privacy Request.”`,
        'Provide enough information to describe your request and locate the relevant record; do not initially send identity documents or passwords. Proportionate additional verification may be requested when necessary. Requests are answered within applicable legal deadlines. You may have a right to complain to a competent data protection authority. A parent or guardian may also contact the developer if a child has shared personal information in a message.',
        'This notice and its update date will change when processing or services change; additional notice will be given where applicable rules require it.',
      ] },
    ],
    linksTitle: 'Service provider information', contact: 'Privacy contact',
    links: [
      { label: 'Cloudflare Privacy Policy', href: 'https://www.cloudflare.com/privacypolicy/' },
      { label: 'FormSubmit privacy notice', href: 'https://formsubmit.co/privacy.pdf' },
      { label: 'FormSubmit submission archive', href: 'https://formsubmit.co/documentation' },
      { label: 'Google Privacy Policy', href: 'https://policies.google.com/privacy?hl=en' },
    ],
  },
} satisfies Record<Locale, PrivacyDocument>;
