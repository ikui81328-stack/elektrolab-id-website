import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://ikui81328-stack.github.io',
  base: '/elektrolab-id-website',
  vite: {
    plugins: [tailwindcss()],
  },
});
