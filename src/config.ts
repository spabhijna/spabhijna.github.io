/**
 * SITE-WIDE SETTINGS: edit this one file and the whole site updates.
 */

export const SITE = {
  /** Shown top-left in the header and in the default <title>. */
  name: 'Abhijna S P',
  /** Default meta description (used where a page has none). */
  description:
    'AI/ML and backend engineer building deterministic agent workflows, low-latency voice and vision pipelines, and resilient Python APIs.',
  /** Production URL, no trailing slash. Also set in astro.config.mjs. */
  url: 'https://abhijna.is-a.dev',
  email: 'abhijnasp.12@gmail.com',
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
 * The one-line sentence under each page heading.
 * (About draws its own hero; its lede lives in src/content/about.md.)
 */
export const SECTIONS = [
  { key: 'writing', label: 'Writing', href: '/writing/', lede: 'Notes on building AI systems that survive production.' },
  { key: 'work', label: 'Work', href: '/work/', lede: 'Agents, pipelines and backends I have shipped, and what each one taught me.' },
  { key: 'research', label: 'Research', href: '/research/', lede: 'Published work and open questions in retrieval and time series forecasting.' },
  { key: 'misc', label: 'Misc', href: '/misc/', lede: 'What I am doing now, and a few small things to play with.' },
] as const;

/** The pill at the top of About: coral dot, then "<label> from <from>". */
export const AVAILABILITY = {
  label: 'Open to AI/ML and backend roles',
  from: 'November 2026',
} as const;

/** The slowly scrolling strip of focus areas under the hero. */
export const TICKER = [
  'Agentic workflows',
  'Real-time voice pipelines',
  'Computer vision',
  'RAG systems',
  'Structured LLM outputs',
  'Python backends',
] as const;

/** The three tiles on About. */
export const TILES = [
  { label: 'Work', href: '/work/', text: 'Agents, pipelines and backends I have built.' },
  { label: 'Research', href: '/research/', text: 'Papers and work in progress.' },
  { label: 'Misc', href: '/misc/', text: 'Now, and small things to play with.' },
] as const;

/** External profiles. Used by the footer and the About page. */
export const SOCIALS = {
  github: { label: 'GitHub', href: 'https://github.com/spabhijna' },
  linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/abhijnasp/' },
  medium: { label: 'Medium', href: 'https://medium.com/@abhijnasp1' },
  email: { label: 'Email', href: `mailto:${SITE.email}` },
} as const;