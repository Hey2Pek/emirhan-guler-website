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
  {
    slug: 'hydra', name: 'Hydra', logo: '/apps/hydra/icon.png',
    appStoreUrl: 'https://apps.apple.com/tr/app/hydra/id6776209975?l=tr',
    appStoreUrls: {
      tr: 'https://apps.apple.com/tr/app/hydra/id6776209975?l=tr',
      en: 'https://apps.apple.com/us/app/hydra-my-water-routine/id6776209975',
    },
  },
  {
    slug: 'meoword', name: 'Meoword', logo: '/apps/meoword/icon.webp',
    appStoreUrl: null,
  },
  { slug: 'lotus', name: 'Lotus', appStoreUrl: null, logo: null },
];
