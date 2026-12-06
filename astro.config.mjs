import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// Deployed to GitHub Pages on a custom domain (abhijna.is-a.dev),
// so the site lives at the domain root and no `base` is needed.
export default defineConfig({
  site: 'https://abhijna.is-a.dev',
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    mdx(),
    // Lists real pages only: no 404, and none of the old-address redirect pages.
    sitemap({ filter: (page) => !/\/(404|projects|about|resume|now|contact)\/?$/.test(page) }),
  ],
  // Old addresses keep working.
  redirects: {
    '/projects': '/work/',
    '/projects/[slug]': '/work/[slug]',
    '/about': '/',
    '/now': '/misc/',
    '/contact': '/',
    '/resume': '/resume.pdf',
  },
  markdown: {
    // Code blocks carry both palettes as CSS variables; prose.css picks one
    // based on the active theme, so highlighting follows the toggle.
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      defaultColor: false,
    },
  },
});
