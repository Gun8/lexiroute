import { PrismaClient } from '../../src/generated/prisma/client.js';
import { seedWordsData } from '../seed-data/vocabulary.js';

export async function seedWords(prisma: PrismaClient): Promise<void> {
  const result = await prisma.word.createMany({
    data: seedWordsData,
    skipDuplicates: true,
  });

  console.log(`Created ${result.count} words`);
}
