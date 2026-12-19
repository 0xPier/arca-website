import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

// Static-first marketing site on Vercel. On-demand routes (lead capture, etc.)
// opt out per-route with `export const prerender = false;` (s11).
export default defineConfig({
  site: 'https://arca-ai.it',
  output: 'static',
  adapter: vercel(),
  trailingSlash: 'ignore',
});
