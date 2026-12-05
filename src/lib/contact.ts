import { SOCIALS } from '../config';

export interface ContactRow {
  name: string;
  /** What to show as the "handle": the address without protocol. */
  handle: string;
  href: string;
  /** Short action word in the right-hand column. */
  action: string;
  download?: boolean;
}

const display = (href: string) =>
  href
    .replace(/^mailto:/, '')
    .replace(/^https?:\/\/(www\.)?/, '')
    .replace(/\/$/, '');

/** Rows of the Contact table (also the count shown in the side menu). */
export const CONTACT_ROWS: ContactRow[] = [
  { name: SOCIALS.email.label, handle: display(SOCIALS.email.href), href: SOCIALS.email.href, action: 'Send' },
  { name: SOCIALS.github.label, handle: display(SOCIALS.github.href), href: SOCIALS.github.href, action: 'Open' },
  { name: SOCIALS.linkedin.label, handle: display(SOCIALS.linkedin.href), href: SOCIALS.linkedin.href, action: 'Open' },
  { name: SOCIALS.medium.label, handle: display(SOCIALS.medium.href), href: SOCIALS.medium.href, action: 'Open' },
  { name: 'Resume', handle: 'resume.pdf', href: '/resume.pdf', action: 'Download', download: true },
];
