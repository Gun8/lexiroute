import { PrismaClient } from '../../src/generated/prisma/client.js';
import { seedWordSensesData } from '../seed-data/vocabulary.js';

export async function seedWordSenses(prisma: PrismaClient): Promise<void> {
  const words = await prisma.word.findMany({
    select: {
      id: true,
      normalizedText: true,
    },
  });

  const wordIdByNormalizedText = new Map(
    words.map((word) => [word.normalizedText, word.id]),
  );

  const wordSenseRows = seedWordSensesData.map(
    ({
      normalizedText,
      senseKey,
      cefrLevel,
      partOfSpeech,
      definition,
      exampleSentence,
    }) => {
      const wordId = wordIdByNormalizedText.get(normalizedText);

      if (!wordId) {
        throw new Error(`Word "${normalizedText}" was not found`);
      }

      return {
        senseKey,
        wordId,
        cefrLevel,
        partOfSpeech,
        definition,
        exampleSentence,
      };
    },
  );

  const result = await prisma.wordSense.createMany({
    data: wordSenseRows,
    skipDuplicates: true,
  });

  console.log(`Created ${result.count} word senses`);
}
