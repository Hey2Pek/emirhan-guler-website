import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://emirhan-guler.com',
  output: 'static',
  trailingSlash: 'always',
  server: { host: 'localhost', port: 4321 },
  vite: { server: { strictPort: true } },
});
