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
  /** Footer line: "© <year> · <location>". The year updates itself at build time. */
  copyright: `© ${new Date().getFullYear()}`,
  location: 'Bengaluru, India',
} as const;

/** Top-bar links, left to right. */
export const NAV = [
  { key: 'about', label: 'About', href: '/' },
  { key: 'writing', label: 'Writing', href: '/writing/' },
  { key: 'work', label: 'Work', href: '/work/' },
  { key: 'research', label: 'Research', href: '/research/' },
  { key: 'misc', label: 'Misc', href: '/misc/' },
] as const;
export type NavKey = (typeof NAV)[number]['key'];

/** Footer and hero link to the CV. Replace public/resume.pdf with yours. */
export const RESUME = { label: 'Résumé', href: '/resume.pdf' } as const;

/**
 * OLD (to be replaced in phases 2-5): the six sections shown in the side menu, top to bottom.
 * `lede` is the one-line sentence under each page heading: write your own.
 */
export const SECTIONS = [
  { key: 'overview', label: 'Overview', href: '/', lede: '[One-line lede for Overview]' },
  { key: 'writing', label: 'Writing', href: '/writing/', lede: '[One-line lede for Writing]' },
  { key: 'work', label: 'Work', href: '/work/', lede: '[One-line lede for Work]' },
  { key: 'research', label: 'Research', href: '/research/', lede: '[One-line lede for Research]' },
  { key: 'now', label: 'Now', href: '/now/', lede: '[One-line lede for Now]' },
  { key: 'contact', label: 'Contact', href: '/contact/', lede: '[One-line lede for Contact]' },
] as const;

/** The pill at the top of About: coral dot, then "<label> from <from>". */
export const AVAILABILITY = {
  label: 'Open to ML engineering roles',
  from: '[Month YYYY]',
} as const;

/** The slowly scrolling strip of focus areas under the hero. */
export const TICKER = ['[Focus area 1]', '[Focus area 2]', '[Focus area 3]', '[Focus area 4]', '[Focus area 5]'] as const;

/** The three tiles on About. Write your own one-liners. */
export const TILES = [
  { label: 'Work', href: '/work/', text: '[One line about your work]' },
  { label: 'Research', href: '/research/', text: '[One line about your research]' },
  { label: 'Misc', href: '/misc/', text: '[One line about Misc]' },
] as const;

/** External profiles. Used by the Contact page and the command search. */
export const SOCIALS = {
  github: { label: 'GitHub', href: 'https://github.com/spabhijna' },
  linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/abhijnasp/' },
  medium: { label: 'Medium', href: 'https://medium.com/@abhijnasp1' },
  email: { label: 'Email', href: 'mailto:abhijnasp.12@gmail.com' },
} as const;
