// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://food-machinery-web.pages.dev',
  trailingSlash: 'ignore',
  vite: {
    plugins: [/** @type {any} */ (tailwindcss())],
  },
});
