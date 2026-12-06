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

/**
 * Commands in the search box (on Overview, and ⌘K on every page).
 * `key` picks the icon; `slug` is the small path shown on the right.
 */
export const COMMANDS = [
  { key: 'writing', label: 'Read my writing', href: '/writing/', slug: '/writing' },
  { key: 'work', label: "See what I've built", href: '/work/', slug: '/work' },
  { key: 'research', label: 'Research', href: '/research/', slug: '/research' },
  { key: 'now', label: "What I'm doing now", href: '/now/', slug: '/now' },
  { key: 'contact', label: 'Get in touch', href: '/contact/', slug: '/contact' },
  { key: 'resume', label: 'Download resume', href: '/resume.pdf', slug: '/resume.pdf', download: true },
] as const;

/** The card pinned to the bottom of the side menu. */
export const AVAILABILITY = {
  label: 'Open to ML roles',
  /** Shown as "from <this>". */
  from: '[Month YYYY]',
} as const;

/** Letter(s) in the square next to your name in the side menu. */
export const MONOGRAM = 'A';

/** Lines of the code-style "focus areas" block on Overview (Phase 3). */
export const FOCUS_AREAS = ['[Focus area 1]', '[Focus area 2]', '[Focus area 3]'] as const;

/** External profiles. Used by the Contact page and the command search. */
export const SOCIALS = {
  github: { label: 'GitHub', href: 'https://github.com/spabhijna' },
  linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/abhijnasp/' },
  medium: { label: 'Medium', href: 'https://medium.com/@abhijnasp1' },
  email: { label: 'Email', href: 'mailto:abhijnasp.12@gmail.com' },
} as const;
