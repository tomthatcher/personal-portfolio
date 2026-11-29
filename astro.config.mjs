import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://tomthatcher.github.io',
  base: '/personal-portfolio/',
  build: {
    format: 'file', // ← Forces compilation to biomap.html instead of biomap/index.html
  },
});