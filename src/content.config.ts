import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      excerpt: z.string().optional().default(''),
      tags: z.array(z.string()).optional().default([]),
      author: z.union([z.array(z.string()), z.string()]).optional(),
      image: image().optional(),
      draft: z.boolean().optional().default(false),
      layout: z.string().optional(),
    }),
});

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    category: z.enum(['Physical AI', 'Robotics', 'Wildlife & Conservation', 'Simulation & Games']),
    status: z.string(),
    order: z.number(),
    cover: z.string().optional(),
    secondaryImage: z.string().optional(),
    github: z.string().url().optional(),
    stack: z.array(z.string()),
    highlights: z.array(z.string()),
  }),
});

export const collections = { blog, projects };
