import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel/serverless';

export default defineConfig({
  site: 'https://lighthouse.boston',
  output: 'hybrid',
  adapter: vercel(),
});
