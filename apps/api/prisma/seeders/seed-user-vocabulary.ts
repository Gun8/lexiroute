import type {
  Prisma,
  PrismaClient,
} from '../../src/generated/prisma/client.js';
import { seedUserVocabularyData } from '../seed-data/user-vocabulary.js';
import { createWordSenseLookupKey } from './helpers/create-word-sense-lookup-key.js';

const userEmails = Array.from(
  new Set(seedUserVocabularyData.map(({ userEmail }) => userEmail)),
);

const uniqueWordSenseData = new Map(
  seedUserVocabularyData.map(({ normalizedText, senseKey }) => [
    createWordSenseLookupKey(normalizedText, senseKey),
    {
      normalizedText,
      senseKey,
    },
  ]),
);

const wordSenseFilters: Prisma.WordSenseWhereInput[] = Array.from(
  uniqueWordSenseData.values(),
  ({ normalizedText, senseKey }) => ({
    senseKey,
    word: {
      normalizedText,
    },
  }),
);

export async function seedUserVocabulary(prisma: PrismaClient): Promise<void> {
  const users = await prisma.user.findMany({
    where: {
      email: {
        in: userEmails,
      },
    },
    select: {
      id: true,
      email: true,
    },
  });

  const wordSenses = await prisma.wordSense.findMany({
    where: {
      OR: wordSenseFilters,
    },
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

  const userIdByEmail = new Map(users.map((user) => [user.email, user.id]));
  const wordSenseIdByLookupKey = new Map(
    wordSenses.map((wordSense) => [
      createWordSenseLookupKey(
        wordSense.word.normalizedText,
        wordSense.senseKey,
      ),
      wordSense.id,
    ]),
  );

  const userVocabularyRows: Prisma.UserVocabularyCreateManyInput[] =
    seedUserVocabularyData.map(({ userEmail, senseKey, normalizedText }) => {
      const userId = userIdByEmail.get(userEmail);
      const wordSenseId = wordSenseIdByLookupKey.get(
        createWordSenseLookupKey(normalizedText, senseKey),
      );

      if (!userId) {
        throw new Error(`User with an email "${userEmail}" was not found`);
      }

      if (!wordSenseId) {
        throw new Error(
          `Word sense with sense key "${senseKey}" for the word "${normalizedText}" was not found`,
        );
      }

      return {
        userId,
        wordSenseId,
      };
    });

  const result = await prisma.userVocabulary.createMany({
    data: userVocabularyRows,
    skipDuplicates: true,
  });

  console.log(`Created ${result.count} user vocabularies`);
}
