// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://bobsultanov.com',
  trailingSlash: 'never',
  build: { format: 'file' },
});
