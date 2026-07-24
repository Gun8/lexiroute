import { PrismaClient } from '../../src/generated/prisma/client.js';
import { seedTagsData } from '../seed-data/tags.js';

export async function seedTags(prisma: PrismaClient): Promise<void> {
  const result = await prisma.tag.createMany({
    data: seedTagsData,
    skipDuplicates: true,
  });

  console.log(`Created ${result.count} tags`);
}
