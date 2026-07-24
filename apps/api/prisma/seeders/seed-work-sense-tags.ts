import { Prisma, PrismaClient } from '../../src/generated/prisma/client.js';
import { seedWordSenseTagsData } from '../seed-data/vocabulary.js';
import { createWordSenseLookupKey } from './helpers/create-word-sense-lookup-key.js';

export async function seedWordSenseTags(prisma: PrismaClient): Promise<void> {
  const tags = await prisma.tag.findMany({
    select: {
      id: true,
      slug: true,
    },
  });

  const wordSenses = await prisma.wordSense.findMany({
    select: {
      id: true,
      senseKey: true,
      word: {
        select: {
          normalizedText: true,
        },
      },
    },
  });

  const tagIdBySlug = new Map(tags.map(({ id, slug }) => [slug, id]));

  const wordSenseIdByKey = new Map(
    wordSenses.map(({ id, senseKey, word }) => [
      createWordSenseLookupKey(word.normalizedText, senseKey),
      id,
    ]),
  );

  const wordSenseTagRows: Prisma.WordSenseTagCreateManyInput[] =
    seedWordSenseTagsData.map(({ normalizedText, senseKey, tagSlug }) => {
      const wordSenseKey = createWordSenseLookupKey(normalizedText, senseKey);

      const wordSenseId = wordSenseIdByKey.get(wordSenseKey);

      if (!wordSenseId) {
        throw new Error(
          `Cannot seed WordSenseTag: word sense "${wordSenseKey}" was not found`,
        );
      }

      const tagId = tagIdBySlug.get(tagSlug);

      if (!tagId) {
        throw new Error(
          `Cannot seed WordSenseTag: tag "${tagSlug}" was not found`,
        );
      }

      return {
        wordSenseId,
        tagId,
      };
    });

  const result = await prisma.wordSenseTag.createMany({
    data: wordSenseTagRows,
    skipDuplicates: true,
  });

  console.log(`Created ${result.count} word-sense tag relationships`);
}
