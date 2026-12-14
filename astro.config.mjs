import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages for this repo is a project site:
// https://seventhaura.com/NATUROPATIA/
// Pages is set to "Deploy from a branch" (main /). The build copies dist/ to the
// repo root so a merge to main goes live without a settings change.
export default defineConfig({
  site: 'https://seventhaura.com',
  base: '/NATUROPATIA',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'es',
        locales: { es: 'es', en: 'en' },
      },
      filter: (page) => !page.includes('404'),
    }),
  ],
});
