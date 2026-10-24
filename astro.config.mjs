// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from "@tailwindcss/vite";
import react from "@astrojs/react";
import vercel from "@astrojs/vercel";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: 'https://dusanosmokrovic.rs',
  output: 'server',
  adapter: vercel(),
  vite: {
      plugins: [tailwindcss()]
  },
  integrations: [
    react(),
    sitemap({
      filter: page => !page.includes('/404'),
      i18n: { defaultLocale: 'en', locales: { en: 'en', sr: 'sr-RS' } },
    }),
  ]
});