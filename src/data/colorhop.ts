import type { Locale } from './i18n';

interface ColorHopShot { file: string; width: number; height: number; title: string; text: string; alt: string; }
interface ColorHopContent {
  label: string; title: string; description: string; discover: string; privacy: string; store: string; heroAlt: string;
  howLabel: string; howTitle: string; howDescription: string; steps: { title: string; text: string }[];
  galleryLabel: string; galleryTitle: string; galleryDescription: string; screenshotsNote: string; shots: ColorHopShot[];
  moreTitle: string; moreText: string; supportTitle: string; supportText: string; support: string;
}

export const colorhop = {
  tr: {
    label: 'RENKLERLE DÜŞÜN. KATMANLARI KEŞFET.',
    title: 'Her kaydırma, yeni bir olasılık.',
    description: 'Katmanları kaydır, geçitleri hizala ve her topu kendi rengindeki hazneye ulaştır. ColorHop, basit bir hareketi katman katman derinleşen bir bulmacaya dönüştürür.',
    discover: 'Oyunu keşfet', privacy: 'Gizlilik politikası', store: 'App Store’da görüntüle',
    heroAlt: 'ColorHop ana menüsü: oyun logosu, renkli bulmaca tahtası ve Oyna düğmesi.',
    howLabel: 'NASIL OYNANIR?', howTitle: 'Doğru renk. Doğru yol. Doğru an.',
    howDescription: 'Bir sonraki hareketini düşün. Tek bir katmanı kaydırmak, bütün topların yolunu değiştirebilir.',
    steps: [
      { title: 'Katmanları kaydır', text: 'Satırları sağa veya sola kaydırarak topların altındaki geçitleri hizala. Yönlendirici okları da planına kat.' },
      { title: 'Renkleri eşleştir', text: 'Nötr geçitler her rengi geçirir. Renkli geçitlerden ise yalnızca aynı renkteki toplar geçebilir.' },
      { title: 'Hedefe ulaştır', text: 'Her topu kendi rengindeki hazneye indir. Süreye ve varsa hamle sınırına dikkat et; sıradaki topların konumunu önceden gör.' },
    ],
    galleryLabel: 'OYUNUN İÇİNDEN', galleryTitle: 'Biraz renk. Biraz strateji. Bolca keşif.',
    galleryDescription: 'Yeni katmanlar, farklı yollar ve her bölümde yeniden düşünmeni sağlayan küçük sürprizler.',
    screenshotsNote: 'Gerçek oyun ekran görüntüleri. Oyun arayüzü bu görsellerde Türkçedir.',
    shots: [
      { file: 'layers.webp', width: 810, height: 1440, title: 'Katman katman düşün', text: 'Daha fazla renk ve katmanla yolları birlikte planla. Buz ve lav, her hareketi daha önemli kılar.', alt: 'Dört katmanlı ColorHop bulmacası; dört renkli top, buzlu sıra, lav ve eşleşen hazneler.' },
      { file: 'gameplay.webp', width: 472, height: 840, title: 'Yeni yollar keşfet', text: 'Tek kullanımlık geçitler ve yönlendiricilerle her top için doğru yolu bul.', alt: 'ColorHop 112. bölüm; üç katman, renkli geçitler ve sıradaki top önizlemeleri.' },
      { file: 'journey.webp', width: 810, height: 1440, title: 'Kendi yolunda ilerle', text: 'Temalı bölgeleri keşfet; farklı zorluklardaki bölümlerle ritmini bul.', alt: 'ColorHop bölüm haritası; Enerji Atölyesi bölgesi ve farklı zorlukları gösteren bölüm simgeleri.' },
      { file: 'portals.webp', width: 810, height: 1440, title: 'Her gün küçük bir hediye', text: 'Günlük giriş serini sürdür, jetonlarını biriktir ve oyun içi koleksiyonunu büyüt.', alt: 'ColorHop günlük hediye ekranı; yedi günlük giriş serisi ve jeton ödülleri.' },
    ],
    moreTitle: 'Bulmacayı kendi tarzınla çöz.',
    moreText: 'Toplarına ve eşleşen haznelerine özel görünümler seç. Günlük hediyeler, rozetler ve oyun içi jetonlarla koleksiyonunu büyüt. Takıldığında ipucu, zaman dondurma veya geçit jokeri gibi yardımlardan yararlan.',
    supportTitle: 'Bir sorunun ya da fikrin mi var?', supportText: 'ColorHop hakkında geri bildirim, destek ve gizlilik soruları için doğrudan iletişime geçebilirsin.', support: 'İletişime geç',
  },
  en: {
    label: 'THINK IN COLOR. EXPLORE THE LAYERS.',
    title: 'Every slide opens a possibility.',
    description: 'Slide the layers, line up the portals, and guide each ball into its matching colored container. ColorHop turns one simple gesture into a puzzle that grows deeper with every layer.',
    discover: 'Explore the game', privacy: 'Privacy policy', store: 'View on the App Store',
    heroAlt: 'ColorHop main menu showing the game logo, a colorful puzzle board, and the Play button.',
    howLabel: 'HOW TO PLAY', howTitle: 'The right color. The right path. The right moment.',
    howDescription: 'Think one move ahead. Sliding a single layer can change the path of every ball.',
    steps: [
      { title: 'Slide the layers', text: 'Move rows left or right to line up the portals beneath the balls. Include the directional arrows in your plan.' },
      { title: 'Match the colors', text: 'Neutral portals let every color through. Colored portals only let matching balls pass.' },
      { title: 'Reach the targets', text: 'Guide each ball to its matching container. Watch the timer and any move limit, and use the preview to see where the next balls will arrive.' },
    ],
    galleryLabel: 'INSIDE THE GAME', galleryTitle: 'A little color. A little strategy. Plenty to discover.',
    galleryDescription: 'New layers, different paths, and small surprises that invite you to rethink each puzzle.',
    screenshotsNote: 'Actual gameplay screenshots. The game interface shown here is in Turkish.',
    shots: [
      { file: 'layers.webp', width: 810, height: 1440, title: 'Think in layers', text: 'Plan connected paths as more colors and layers arrive. Ice and lava make every move matter.', alt: 'A four-layer ColorHop puzzle with four ball colors, a frozen row, lava, and matching containers.' },
      { file: 'gameplay.webp', width: 472, height: 840, title: 'Discover new paths', text: 'Find the right route for every ball using single-use portals and directional arrows.', alt: 'ColorHop level 112 showing three layers, colored portals, and previews of the next balls.' },
      { file: 'journey.webp', width: 810, height: 1440, title: 'Find your own rhythm', text: 'Explore themed regions and find your pace across puzzles with different levels of challenge.', alt: 'The ColorHop level map in the Energy Workshop region, with symbols for different difficulty levels.' },
      { file: 'portals.webp', width: 810, height: 1440, title: 'A little gift each day', text: 'Keep your daily login streak going, collect coins, and grow your in-game collection.', alt: 'ColorHop daily gift screen showing a seven-day login streak and coin rewards.' },
    ],
    moreTitle: 'Make each puzzle your own.',
    moreText: 'Choose distinctive looks for your balls and their matching containers. Grow your collection with daily gifts, badges, and in-game coins. When you need a hand, try a hint, a timer freeze, or a portal wildcard.',
    supportTitle: 'Have a question or an idea?', supportText: 'Get in touch directly for ColorHop feedback, support, and privacy questions.', support: 'Get in touch',
  },
} satisfies Record<Locale, ColorHopContent>;
