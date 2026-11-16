import { defineConfig } from 'astro/config';

// Deployed to GitHub Pages on a custom domain (abhijna.is-a.dev),
// so the site lives at the domain root and no `base` is needed.
export default defineConfig({
  site: 'https://abhijna.is-a.dev',
  output: 'static',
  trailingSlash: 'always',
});
