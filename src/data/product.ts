export interface ProductShot { file: string; previewFile?: string; width: number; height: number; title: string; text: string; alt: string; }
export interface ProductContent {
  label: string; title: string; description: string; discover: string; privacy: string; store: string; heroAlt: string;
  wordmark?: false; heroKind?: 'icon'; heroFile?: string; heroPreviewFile?: string; heroWidth?: number; heroHeight?: number; howAnchor?: string; galleryKind?: 'campaign';
  howLabel: string; howTitle: string; howDescription: string; steps: { title: string; text: string }[];
  galleryLabel: string; galleryTitle: string; galleryDescription: string; screenshotsNote: string; shots: ProductShot[];
  featuresLabel?: string; featuresTitle?: string; features?: { title: string; text: string }[];
  moreTitle: string; moreText: string; notice?: string; supportTitle: string; supportText: string; support: string;
}
