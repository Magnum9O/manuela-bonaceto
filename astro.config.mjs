// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Il dominio pubblico NON sta nel codice: arriva dalla variabile SITE_URL
// (in GitHub: Settings → Secrets and variables → Actions → Variables).
// Porting su un altro dominio = cambiare quella variabile + il Custom domain di Pages.
const SITE_URL = process.env.SITE_URL || 'https://example.invalid';

export default defineConfig({
  site: SITE_URL,
  vite: {
    plugins: [tailwindcss()],
  },
});
