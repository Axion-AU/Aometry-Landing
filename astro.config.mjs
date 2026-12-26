// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Canonical origin for the Aometry landing subdomain; robots.txt, the
  // sitemap and canonical tags follow it.
  site: 'https://aometry.axionventures.com.au',
  output: 'static',
  compressHTML: true,
});
