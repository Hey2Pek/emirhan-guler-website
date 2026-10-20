import type { Locale } from './i18n';

export interface AppContent {
  slug: string;
  name: string;
  appStoreUrl: string | null;
  appStoreUrls?: Partial<Record<Locale, string>>;
  logo: string | null;
}
export const apps: AppContent[] = [
  {
    slug: 'colorhop', name: 'ColorHop', logo: '/apps/colorhop/icon.webp',
    appStoreUrl: 'https://apps.apple.com/tr/app/colorhop/id6818271856?l=tr',
    appStoreUrls: {
      tr: 'https://apps.apple.com/tr/app/colorhop/id6818271856?l=tr',
      en: 'https://apps.apple.com/us/app/colorhop-layer-puzzle/id6818271856',
    },
  },
  { slug: 'hydra', name: 'Hydra', appStoreUrl: null, logo: '/apps/hydra/icon.png' },
  { slug: 'lotus', name: 'Lotus', appStoreUrl: null, logo: null },
];
