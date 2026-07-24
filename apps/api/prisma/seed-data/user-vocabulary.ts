export type UserVocabularySeedData = {
  userEmail: string;
  normalizedText: string;
  senseKey: string;
};

export const seedUserVocabularyData: UserVocabularySeedData[] = [
  {
    userEmail: 'dev@lexiroute.local',
    normalizedText: 'book',
    senseKey: 'printed-or-digital-pages',
  },
  {
    userEmail: 'dev@lexiroute.local',
    normalizedText: 'run',
    senseKey: 'move-quickly-on-foot',
  },
  {
    userEmail: 'dev@lexiroute.local',
    normalizedText: 'work',
    senseKey: 'perform-job-or-activity',
  },
  {
    userEmail: 'dev@lexiroute.local',
    normalizedText: 'website',
    senseKey: 'internet-page-collection',
  },
  {
    userEmail: 'dev@lexiroute.local',
    normalizedText: 'issue',
    senseKey: 'problem-needing-attention',
  },
];
