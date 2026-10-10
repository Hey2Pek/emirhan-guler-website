export interface AppContent {
  slug: string;
  name: string;
  appStoreUrl: string | null;
  logo: string | null;
}
export const apps: AppContent[] = [
  { slug: 'colorhop', name: 'ColorHop', appStoreUrl: null, logo: '/apps/colorhop/icon.webp' },
  { slug: 'hydra', name: 'Hydra', appStoreUrl: null, logo: '/apps/hydra/icon.png' },
  { slug: 'lotus', name: 'Lotus', appStoreUrl: null, logo: null },
];
