/**
 * SITE-WIDE SETTINGS — edit this one file and the whole site updates.
 */

export const SITE = {
  /** Shown top-left in the header and in the default <title>. */
  name: 'Abhijna S P',
  /** Default meta description (used where a page has none). */
  description:
    'AI/ML & Backend Systems Engineer building deterministic multi-agent workflows, low-latency voice/vision pipelines, and resilient APIs in Python.',
  /** Production URL, no trailing slash. Also set in astro.config.mjs. */
  url: 'https://abhijna.is-a.dev',
  email: 'abhijnasp.12@gmail.com',
  /** Footer copyright line. The year updates itself at build time. */
  copyright: `© ${new Date().getFullYear()} Abhijna S P`,
} as const;

/** Header navigation, left to right. */
export const NAV = [
  { label: 'About', href: '/about/' },
  { label: 'Projects', href: '/projects/' },
  { label: 'Research', href: '/about/#research' },
  { label: 'Writing', href: '/writing/' },
  { label: 'Resume', href: '/resume/' },
] as const;

/** External profiles. Used by the footer and (Phase 2) the Intro link row. */
export const SOCIALS = {
  github: { label: 'GitHub', href: 'https://github.com/spabhijna' },
  linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/abhijnasp/' },
  medium: { label: 'Medium', href: 'https://medium.com/@abhijnasp1' },
  email: { label: 'Email', href: 'mailto:abhijnasp.12@gmail.com' },
} as const;

/** Footer links, left to right. */
export const FOOTER_LINKS = [
  SOCIALS.github,
  SOCIALS.linkedin,
  SOCIALS.medium,
  { label: 'Resume', href: '/resume/' },
  { label: 'RSS', href: '/rss.xml' },
] as const;