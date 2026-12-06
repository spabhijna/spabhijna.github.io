import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({ label: z.string(), url: z.string() });

/**
 * Single-file pages in src/content/*.md: about.md, faq.md and now.md.
 * `updated` is a plain string on purpose, so "[date]" placeholders look fake.
 */
const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content' }),
  schema: z.object({
    /** about.md: the big hero headline. */
    headline: z.string().optional(),
    /** about.md: one-line sentence under the headline. */
    lede: z.string().optional(),
    /** faq.md: the recruiter questions and answers. */
    items: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
    /** now.md: when the list was last updated, as free text. */
    updated: z.string().optional(),
  }),
});

/** One file per project in src/content/projects/. The filename becomes the URL slug. */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    year: z.string(),
    stack: z.array(z.string()),
    links: z.array(link).default([]),
    order: z.number(),
    featured: z.boolean().default(false),
  }),
});

/** One file per paper/entry in src/content/research/. */
const research = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/research' }),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()),
    venue: z.string(),
    links: z.array(link).default([]),
    order: z.number().default(0),
  }),
});

export const collections = { pages, projects, research };
