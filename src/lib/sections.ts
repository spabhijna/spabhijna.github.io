import { SECTIONS } from '../config';

export type Section = (typeof SECTIONS)[number];

/** Which sidebar section a URL path belongs to (undefined for pages outside the six). */
export function sectionForPath(path: string): Section | undefined {
  if (path === '/') return SECTIONS[0];
  // /projects is the old name of /work; both highlight Work.
  const normalised = path.replace(/^\/projects(\/|$)/, '/work$1');
  return SECTIONS.find((s) => s.href !== '/' && normalised.startsWith(s.href));
}
