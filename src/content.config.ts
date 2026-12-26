import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const resources = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/resources' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    summary: z.string(),
    url: z.string().optional().default(''),
    github: z.string().optional().default(''),
    selfHostedUrl: z.string().optional().default(''),
    ages: z.array(z.enum(['3-6', 'grade-1-3', 'grade-4-6', 'middle-school'])),
    subjects: z.array(z.enum(['english', 'math', 'chinese', 'coding', 'science', 'art', 'habits'])),
    access: z.enum(['direct', 'slow', 'proxy']),
    pricing: z.enum(['free', 'freemium', 'opensource']),
    pricingNote: z.string(),
    loginRequired: z.boolean(),
    language: z.string(),
    devices: z.array(z.enum(['mobile', 'tablet', 'desktop', 'offline'])),
    openSource: z.boolean().default(false),
    license: z.string().optional().default(''),
    featured: z.boolean().default(false),
    pinned: z.boolean().default(false),
    lastVerified: z.string(),
    coverImage: z.string().optional().default(''),
    collections: z.array(z.string()).optional().default([]),
    faqs: z.array(
      z.object({
        q: z.string(),
        a: z.string(),
      })
    ).default([]),
  }),
});

export const collections = { resources };
