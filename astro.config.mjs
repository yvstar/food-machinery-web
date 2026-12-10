// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // TODO: replace with the production domain (used for canonical URLs & JSON-LD)
  site: 'https://www.example-foodmachinery.com',
  trailingSlash: 'ignore',
  vite: {
    plugins: [/** @type {any} */ (tailwindcss())],
  },
});
