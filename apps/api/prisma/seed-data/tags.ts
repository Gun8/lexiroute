import type { Prisma } from '../../src/generated/prisma/client.js';

export const seedTagsData: Prisma.TagCreateManyInput[] = [
  { name: 'General', slug: 'general' },
  { name: 'Education', slug: 'education' },
  { name: 'Travel', slug: 'travel' },
  { name: 'Nutrition', slug: 'nutrition' },
  { name: 'Relationships', slug: 'relationships' },
  { name: 'Home', slug: 'home' },
  { name: 'Fitness', slug: 'fitness' },
  { name: 'Sport', slug: 'sport' },
  { name: 'Business', slug: 'business' },
  {
    name: 'Software Development',
    slug: 'software-development',
  },
  { name: 'Communication', slug: 'communication' },
  { name: 'Health', slug: 'health' },
  {
    name: 'Self Development',
    slug: 'self-development',
  },
  { name: 'Technology', slug: 'technology' },
  { name: 'Data', slug: 'data' },
] satisfies Prisma.TagCreateManyInput[];
