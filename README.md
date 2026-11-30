<div align="center">

# emirhan-guler.com

Personal portfolio and app showcase site, in Turkish and English.

[![Live site](https://img.shields.io/badge/Live-emirhan--guler.com-111111?logo=cloudflare&logoColor=F38020)](https://emirhan-guler.com)
![Astro](https://img.shields.io/badge/Astro-BC52EE?logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Cloudflare Pages](https://img.shields.io/badge/Cloudflare_Pages-F38020?logo=cloudflare&logoColor=white)

</div>

## Overview

A fully static site built with Astro that presents my profile and my published apps (ColorHop, Hydra, Lotus). Every push to `main` is built and deployed automatically by Cloudflare Pages.

- **Bilingual routing:** Turkish at `/` and English at `/en/`; the TR / EN switcher keeps the same page, anchors and query parameters.
- **App gallery:** keyboard, touch and arrow navigation between app cards; one shared template per app page.
- **Privacy pages:** per-app privacy policies and a site notice, generated from typed data files.
- **Contact form:** serverless delivery through FormSubmit's AJAX endpoint, with localized validation and error states.
- **Performance and accessibility:** responsive WebP images generated at build time, self-hosted fonts, and `prefers-reduced-motion` support.

## Tech stack

Astro, TypeScript, CSS custom properties (design tokens), Node test runner, Cloudflare Pages.

## Project structure

```
src/
  components/   Page templates (Home, App, Contact, Privacy)
  data/         Profile, apps, translations and privacy content
  styles/       Global styles and design tokens
public/         Static assets
tests/          Contact form and i18n route tests
docs/           Deployment guide and development notes
```

## Development

```sh
npm install
npm run dev          # http://localhost:4321
npm run check
npm run build && npm run test:i18n
npm run test:contact
```

Deployment details: [docs/cloudflare-pages.md](docs/cloudflare-pages.md). Detailed development notes (Turkish): [docs/DEVELOPMENT.tr.md](docs/DEVELOPMENT.tr.md).

## License

Copyright (c) 2026 Emirhan Güler. All rights reserved. See [LICENSE](LICENSE).
