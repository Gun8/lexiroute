import type { CefrLevel, Prisma } from '../../src/generated/prisma/client.js';

type VocabularySenseSeed = {
  senseKey: string;
  cefrLevel: CefrLevel;
  partOfSpeech: string;
  definition: string;
  exampleSentence: string;
  tags: string[];
};

type VocabularyWordSeed = {
  text: string;
  normalizedText: string;
  senses: VocabularySenseSeed[];
};

/**
 * Canonical source of vocabulary seed data.
 *
 * Other seed arrays should be derived from this object instead of
 * maintaining duplicate lists of words and senses.
 *
 * Important:
 * These CEFR levels are development placeholders. Production vocabulary
 * must later come from a properly licensed and verified source.
 */
export const vocabularySeedData = [
  // A1 — 10 senses

  {
    text: 'book',
    normalizedText: 'book',
    senses: [
      {
        senseKey: 'printed-or-digital-pages',
        cefrLevel: 'A1',
        partOfSpeech: 'noun',
        definition:
          'A set of printed or digital pages containing writing or pictures.',
        exampleSentence: 'I am reading a book about Japan.',
        tags: ['general', 'education'],
      },
    ],
  },
  {
    text: 'city',
    normalizedText: 'city',
    senses: [
      {
        senseKey: 'large-populated-place',
        cefrLevel: 'A1',
        partOfSpeech: 'noun',
        definition: 'A large town where many people live and work.',
        exampleSentence: 'Kyiv is a large city.',
        tags: ['general', 'travel'],
      },
    ],
  },
  {
    text: 'food',
    normalizedText: 'food',
    senses: [
      {
        senseKey: 'things-people-or-animals-eat',
        cefrLevel: 'A1',
        partOfSpeech: 'noun',
        definition: 'Things that people or animals eat.',
        exampleSentence: 'We bought food for the whole week.',
        tags: ['general', 'nutrition'],
      },
    ],
  },
  {
    text: 'friend',
    normalizedText: 'friend',
    senses: [
      {
        senseKey: 'person-known-and-liked',
        cefrLevel: 'A1',
        partOfSpeech: 'noun',
        definition: 'A person whom you know and like.',
        exampleSentence: 'I met my friend after work.',
        tags: ['general', 'relationships'],
      },
    ],
  },
  {
    text: 'house',
    normalizedText: 'house',
    senses: [
      {
        senseKey: 'building-for-living',
        cefrLevel: 'A1',
        partOfSpeech: 'noun',
        definition: 'A building where people live.',
        exampleSentence: 'They live in a small house.',
        tags: ['general', 'home'],
      },
    ],
  },
  {
    text: 'learn',
    normalizedText: 'learn',
    senses: [
      {
        senseKey: 'gain-knowledge-or-skill',
        cefrLevel: 'A1',
        partOfSpeech: 'verb',
        definition: 'To gain knowledge or a skill by studying or practising.',
        exampleSentence: 'I want to learn English.',
        tags: ['general', 'education'],
      },
    ],
  },
  {
    text: 'run',
    normalizedText: 'run',
    senses: [
      {
        senseKey: 'move-quickly-on-foot',
        cefrLevel: 'A1',
        partOfSpeech: 'verb',
        definition: 'To move quickly using your legs.',
        exampleSentence: 'I run in the park every morning.',
        tags: ['general', 'fitness', 'sport'],
      },
      {
        senseKey: 'manage-or-operate',
        cefrLevel: 'B2',
        partOfSpeech: 'verb',
        definition: 'To manage or operate a business, organization, or system.',
        exampleSentence: 'She runs a small software company.',
        tags: ['business', 'software-development'],
      },
    ],
  },
  {
    text: 'speak',
    normalizedText: 'speak',
    senses: [
      {
        senseKey: 'say-words-or-converse',
        cefrLevel: 'A1',
        partOfSpeech: 'verb',
        definition: 'To say words or have a conversation.',
        exampleSentence: 'Can you speak English?',
        tags: ['general', 'communication'],
      },
    ],
  },
  {
    text: 'water',
    normalizedText: 'water',
    senses: [
      {
        senseKey: 'clear-drinkable-liquid',
        cefrLevel: 'A1',
        partOfSpeech: 'noun',
        definition:
          'The clear liquid that people drink and that fills rivers and seas.',
        exampleSentence: 'Remember to drink enough water.',
        tags: ['general', 'health'],
      },
    ],
  },
  {
    text: 'work',
    normalizedText: 'work',
    senses: [
      {
        senseKey: 'perform-job-or-activity',
        cefrLevel: 'A1',
        partOfSpeech: 'verb',
        definition: 'To do a job or perform an activity that requires effort.',
        exampleSentence: 'I work as a software developer.',
        tags: ['general', 'business', 'software-development'],
      },
    ],
  },

  // A2 — 10 senses

  {
    text: 'arrive',
    normalizedText: 'arrive',
    senses: [
      {
        senseKey: 'reach-a-place',
        cefrLevel: 'A2',
        partOfSpeech: 'verb',
        definition: 'To reach a place after travelling.',
        exampleSentence: 'We arrived at the airport early.',
        tags: ['general', 'travel'],
      },
    ],
  },
  {
    text: 'choose',
    normalizedText: 'choose',
    senses: [
      {
        senseKey: 'select-from-options',
        cefrLevel: 'A2',
        partOfSpeech: 'verb',
        definition:
          'To decide which person or thing you want from several possibilities.',
        exampleSentence: 'You can choose which words you want to learn.',
        tags: ['general', 'education'],
      },
    ],
  },
  {
    text: 'improve',
    normalizedText: 'improve',
    senses: [
      {
        senseKey: 'become-or-make-better',
        cefrLevel: 'A2',
        partOfSpeech: 'verb',
        definition: 'To become better or make something better.',
        exampleSentence: 'Daily practice will improve your English.',
        tags: ['general', 'education', 'self-development'],
      },
    ],
  },
  {
    text: 'message',
    normalizedText: 'message',
    senses: [
      {
        senseKey: 'information-sent-to-someone',
        cefrLevel: 'A2',
        partOfSpeech: 'noun',
        definition:
          'A piece of information sent to another person by phone or computer.',
        exampleSentence: 'I sent a message to my colleague.',
        tags: ['general', 'communication', 'business'],
      },
    ],
  },
  {
    text: 'plan',
    normalizedText: 'plan',
    senses: [
      {
        senseKey: 'future-action-decisions',
        cefrLevel: 'A2',
        partOfSpeech: 'noun',
        definition:
          'A set of decisions about how to do something in the future.',
        exampleSentence: 'We made a plan for our trip.',
        tags: ['general', 'travel', 'business'],
      },
    ],
  },
  {
    text: 'problem',
    normalizedText: 'problem',
    senses: [
      {
        senseKey: 'difficult-situation-needing-solution',
        cefrLevel: 'A2',
        partOfSpeech: 'noun',
        definition:
          'A difficult situation that needs to be solved or dealt with.',
        exampleSentence: 'There is a problem with the application.',
        tags: ['general', 'software-development'],
      },
    ],
  },
  {
    text: 'travel',
    normalizedText: 'travel',
    senses: [
      {
        senseKey: 'go-from-place-to-place',
        cefrLevel: 'A2',
        partOfSpeech: 'verb',
        definition: 'To go from one place to another.',
        exampleSentence: 'I would like to travel around Japan.',
        tags: ['general', 'travel'],
      },
    ],
  },
  {
    text: 'useful',
    normalizedText: 'useful',
    senses: [
      {
        senseKey: 'helpful-for-a-purpose',
        cefrLevel: 'A2',
        partOfSpeech: 'adjective',
        definition: 'Helping you do or achieve something in a practical way.',
        exampleSentence: 'This phrase is useful at work.',
        tags: ['general', 'business', 'education'],
      },
    ],
  },
  {
    text: 'usually',
    normalizedText: 'usually',
    senses: [
      {
        senseKey: 'most-often',
        cefrLevel: 'A2',
        partOfSpeech: 'adverb',
        definition: 'In the way that happens most often.',
        exampleSentence: 'I usually study English in the evening.',
        tags: ['general'],
      },
    ],
  },
  {
    text: 'website',
    normalizedText: 'website',
    senses: [
      {
        senseKey: 'internet-page-collection',
        cefrLevel: 'A2',
        partOfSpeech: 'noun',
        definition:
          'A collection of pages and information available on the internet.',
        exampleSentence: 'The company launched a new website.',
        tags: ['general', 'technology', 'software-development'],
      },
    ],
  },

  // B1 — 5 senses

  {
    text: 'average',
    normalizedText: 'average',
    senses: [
      {
        senseKey: 'arithmetic-mean',
        cefrLevel: 'B1',
        partOfSpeech: 'noun',
        definition:
          'A number calculated by adding several values and dividing by their quantity.',
        exampleSentence: 'My average running pace improved this month.',
        tags: ['general', 'fitness', 'data'],
      },
    ],
  },
  {
    text: 'maintain',
    normalizedText: 'maintain',
    senses: [
      {
        senseKey: 'keep-same-condition',
        cefrLevel: 'B1',
        partOfSpeech: 'verb',
        definition:
          'To keep something in the same condition or at the same level.',
        exampleSentence: 'It is difficult to maintain focus for several hours.',
        tags: ['general', 'business', 'self-development'],
      },
    ],
  },
  {
    text: 'suggest',
    normalizedText: 'suggest',
    senses: [
      {
        senseKey: 'propose-an-idea',
        cefrLevel: 'B1',
        partOfSpeech: 'verb',
        definition:
          'To mention an idea or possible action for someone to consider.',
        exampleSentence: 'I suggest adding validation to this endpoint.',
        tags: ['general', 'business', 'software-development'],
      },
    ],
  },
  {
    text: 'support',
    normalizedText: 'support',
    senses: [
      {
        senseKey: 'help-or-enable',
        cefrLevel: 'B1',
        partOfSpeech: 'verb',
        definition:
          'To help someone or make it possible for something to continue.',
        exampleSentence:
          'The application supports both web and mobile devices.',
        tags: ['general', 'business', 'software-development'],
      },
    ],
  },
  {
    text: 'issue',
    normalizedText: 'issue',
    senses: [
      {
        senseKey: 'problem-needing-attention',
        cefrLevel: 'B1',
        partOfSpeech: 'noun',
        definition: 'A problem or subject that needs attention or discussion.',
        exampleSentence: 'We found an issue in the authentication flow.',
        tags: ['general', 'business', 'software-development'],
      },
    ],
  },

  // B2 — 4 senses here, plus the second "run" sense above

  {
    text: 'approach',
    normalizedText: 'approach',
    senses: [
      {
        senseKey: 'way-of-dealing-with-something',
        cefrLevel: 'B2',
        partOfSpeech: 'noun',
        definition:
          'A particular way of dealing with a problem or completing a task.',
        exampleSentence: 'We need a different approach to error handling.',
        tags: ['general', 'business', 'software-development'],
      },
    ],
  },
  {
    text: 'constraint',
    normalizedText: 'constraint',
    senses: [
      {
        senseKey: 'limitation-or-restriction',
        cefrLevel: 'B2',
        partOfSpeech: 'noun',
        definition:
          'A limitation or restriction that affects what can be done.',
        exampleSentence: 'Time is the main constraint on this project.',
        tags: ['general', 'business', 'software-development'],
      },
    ],
  },
  {
    text: 'estimate',
    normalizedText: 'estimate',
    senses: [
      {
        senseKey: 'calculate-approximately',
        cefrLevel: 'B2',
        partOfSpeech: 'verb',
        definition:
          'To calculate approximately how large, expensive, or long something will be.',
        exampleSentence: 'Can you estimate how long this task will take?',
        tags: ['general', 'business', 'software-development'],
      },
    ],
  },
  {
    text: 'reliable',
    normalizedText: 'reliable',
    senses: [
      {
        senseKey: 'works-well-or-can-be-trusted',
        cefrLevel: 'B2',
        partOfSpeech: 'adjective',
        definition: 'Consistently working well or able to be trusted.',
        exampleSentence: 'The service needs a reliable backup system.',
        tags: ['general', 'business', 'software-development'],
      },
    ],
  },
] satisfies VocabularyWordSeed[];

/**
 * Data that can be passed directly to prisma.word.createMany().
 *
 * This produces 29 Word records because "run" has two senses but only
 * one Word record.
 */
export const seedWordsData = vocabularySeedData.map(
  ({ text, normalizedText }) => ({
    text,
    normalizedText,
  }),
) satisfies Prisma.WordCreateManyInput[];

/**
 * Helper structure for seeding WordSense.
 *
 * normalizedText is not a WordSense database field. It is used by
 * seed.ts to find the corresponding Word ID.
 *
 * tags are also not direct WordSense fields. They will later be used
 * to create WordSenseTag records.
 */
export type WordSenseSeedData = Pick<
  Prisma.WordSenseCreateManyInput,
  'senseKey' | 'cefrLevel' | 'partOfSpeech' | 'definition' | 'exampleSentence'
> & {
  normalizedText: string;
};

export const seedWordSensesData: WordSenseSeedData[] =
  vocabularySeedData.flatMap(({ normalizedText, senses }) =>
    senses.map(
      ({ senseKey, cefrLevel, partOfSpeech, definition, exampleSentence }) => ({
        senseKey,
        normalizedText,
        cefrLevel,
        partOfSpeech,
        definition,
        exampleSentence,
      }),
    ),
  );

export type WordSenseTagSeedData = {
  normalizedText: string;
  senseKey: string;
  tagSlug: string;
};

export const seedWordSenseTagsData: WordSenseTagSeedData[] =
  vocabularySeedData.flatMap(({ normalizedText, senses }) =>
    senses.flatMap(({ senseKey, tags }) =>
      tags.map((tagSlug) => ({
        normalizedText,
        senseKey,
        tagSlug,
      })),
    ),
  );
