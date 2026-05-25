import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import svelte from '@astrojs/svelte';

export default defineConfig({
  adapter: node({
    mode: 'standalone',
  }),
  integrations: [svelte()],
  output: 'server',
  site: 'https://anibas.example.com',
});
