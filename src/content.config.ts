import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * What an image actually shows. Used for labelling so that a render is never
 * presented as a completed building.
 */
export const imageKinds = ['render', 'photograph', 'interior', 'construction'] as const;

export const projectCategories = {
  residential: 'Residential',
  contemporary: 'Contemporary',
  'traditional-kerala': 'Traditional Kerala',
  interiors: 'Interiors',
  visualisations: 'Visualisations',
  commercial: 'Commercial',
} as const;

type CategoryKey = keyof typeof projectCategories;
const categoryKeys = Object.keys(projectCategories) as [CategoryKey, ...CategoryKey[]];

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string().max(220),
      categories: z.array(z.enum(categoryKeys)).min(1),
      /** What the project images represent overall. */
      presentation: z.enum(['visualisation', 'built', 'interior', 'under-construction']),
      cover: image(),
      coverAlt: z.string(),
      gallery: z
        .array(z.object({ src: image(), alt: z.string(), kind: z.enum(imageKinds) }))
        .default([]),
      // Only fill these with information the client has confirmed.
      location: z.string().optional(),
      year: z.number().int().optional(),
      featured: z.boolean().default(false),
      /** Use this project's cover as the homepage hero image. Set on one project only. */
      homeHero: z.boolean().default(false),
      order: z.number().default(100),
      draft: z.boolean().default(false),
    }),
});

const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      shortTitle: z.string(),
      order: z.number(),
      seoTitle: z.string(),
      description: z.string().max(170),
      summary: z.string(),
      image: image().optional(),
      imageAlt: z.string().optional(),
      icon: z.enum(['plan', 'permit', 'estimate', 'cube', 'interior', 'renovate']).default('plan'),
      benefits: z.array(z.object({ title: z.string(), text: z.string() })).min(2),
      includes: z.array(z.string()).min(3),
      faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
      related: z.array(reference('services')).default([]),
      notice: z.string().optional(),
    }),
});

/**
 * Guides: helpful articles for people planning a building in Kerala.
 * Keep them factual. No fees, rates, cost-per-sq-ft or timelines unless confirmed.
 */
const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string(),
    description: z.string().max(170),
    summary: z.string(),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    related: z.array(reference('services')).default([]),
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, services, guides };
