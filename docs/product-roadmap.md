# Lexiroute Product Roadmap

## Project purpose

Lexiroute is a personalized English vocabulary application.

It helps users:

1. identify words and meanings they already know;
2. estimate vocabulary knowledge by CEFR level;
3. select interests and reasons for learning English;
4. generate personalized flashcards;
5. review vocabulary using spaced repetition;
6. track progress by CEFR level and topic.

---

# Current milestone

## Milestone 1: Database foundation

The purpose of the first milestone is to learn and implement:

- PostgreSQL;
- Docker;
- Prisma;
- database migrations;
- relational database modelling;
- one-to-many relationships;
- many-to-many relationships;
- seed data.

### Models included

- `User`
- `Word`
- `WordSense`
- `Tag`
- `WordSenseTag`
- `UserVocabulary`

### Initial seed data

The first seed contains approximately:

- 10 A1 word senses;
- 10 A2 word senses;
- 5 B1 word senses;
- 5 B2 word senses.

These entries are development placeholders.

They are intended to test:

- database relationships;
- migrations;
- repeated seed execution;
- queries;
- vocabulary selection;
- vocabulary statistics.

They must not be treated as an authoritative CEFR vocabulary dataset.

---

# Important data-quality requirement

Before Lexiroute is released as a real learning product, its vocabulary data must come from properly licensed and verifiable sources.

The production dataset must provide, where possible:

- dictionary lemma;
- normalized lemma;
- word sense;
- part of speech;
- CEFR level;
- English definition;
- natural example sentence;
- topic tags;
- frequency or usefulness information;
- pronunciation information;
- image metadata where appropriate;
- source and license information.

The CEFR level should normally belong to a specific word sense rather than only to the word.

For example:

```text
run — move quickly using your legs — lower CEFR level

run — manage a company or system — higher CEFR level
```

Knowing one meaning does not necessarily mean that the user knows every meaning.

---

# Future vocabulary-source investigation

A future task must compare possible vocabulary sources.

For every potential dataset, investigate:

- whether commercial use is allowed;
- whether redistribution is allowed;
- whether attribution is required;
- whether definitions may be stored locally;
- whether example sentences may be stored locally;
- whether CEFR levels are provided;
- whether the data is organized by word or word sense;
- whether an API is required;
- whether the API has request limits;
- whether the data may be cached;
- whether the license can change;
- whether the dataset supports updates and corrections.

Do not copy vocabulary lists, definitions, or example sentences into the production database until their licensing conditions are understood.

---

# Content provenance

Production vocabulary records should eventually contain source information.

Possible future fields:

```ts
sourceName: string;
sourceEntryId?: string;
sourceUrl?: string;
licenseName?: string;
licenseUrl?: string;
importedAt: Date;
lastVerifiedAt?: Date;
```

This allows Lexiroute to answer:

- Where did this definition come from?
- Which dataset assigned this CEFR level?
- When was the entry last verified?
- Can the content legally be displayed?
- Does the entry need to be updated?

---

# Editorial verification

Imported data should not automatically be considered correct.

A future review workflow may include these statuses:

```ts
type ContentStatus =
  | "IMPORTED"
  | "NEEDS_REVIEW"
  | "VERIFIED"
  | "NEEDS_CORRECTION"
  | "ARCHIVED";
```

Content should be checked for:

- incorrect CEFR level;
- unnatural example sentence;
- unclear definition;
- duplicate senses;
- inappropriate tags;
- outdated usage;
- spelling differences;
- image mismatch;
- licensing problems.

---

# Planned milestones

## Milestone 1: Database foundation

Implement:

- PostgreSQL with Docker;
- Prisma;
- vocabulary models;
- migrations;
- development seed data.

Out of scope:

- authentication;
- API endpoints;
- React Native screens;
- flashcards;
- images;
- production vocabulary import.

---

## Milestone 2: Vocabulary scan API

Implement:

- retrieve word senses by CEFR level;
- paginate vocabulary results;
- mark a word sense as known;
- unmark a known word sense;
- retrieve the user’s known vocabulary;
- calculate known-word statistics by CEFR level.

Example endpoints:

```text
GET /word-senses
GET /word-senses?level=A1
POST /vocabulary/known
DELETE /vocabulary/known/:wordSenseId
GET /vocabulary
GET /vocabulary/stats
```

---

## Milestone 3: Authentication

Implement:

- registration;
- login;
- password hashing;
- authenticated requests;
- user ownership checks;
- logout or token invalidation;
- refresh-token strategy if required.

---

## Milestone 4: Vocabulary scan interface

Implement with Expo and React Native:

- responsive web and mobile layout;
- word selection;
- selected-word counter;
- CEFR filters;
- ability to review and uncheck known words;
- synchronization with the backend.

---

## Milestone 5: Interests and learning goals

Allow users to select:

- general English;
- business;
- software development;
- travel;
- fitness;
- football;
- entertainment;
- other future categories.

Store:

- topics of interest;
- reasons for learning English;
- preferred difficulty;
- daily card target;
- recognition versus production goal.

---

## Milestone 6: Personalized card generation

Generate cards based on:

- known vocabulary;
- unknown vocabulary;
- estimated CEFR knowledge;
- selected interests;
- desired difficulty;
- previous reviews;
- words already generated.

The algorithm should focus primarily on the user’s learning frontier.

Example:

```text
A1 knowledge: 100%
A2 knowledge: 90%
B1 knowledge: 70%
B2 knowledge: 30%

Possible generated distribution:
A2: 10%
B1: 30%
B2: 50%
C1: 10%
```

This distribution must remain configurable rather than permanently hard-coded.

---

## Milestone 7: Flashcards

Initial recognition card:

### Front

- word;
- natural context sentence;
- optional small image.

### Back

- definition;
- larger version of the same image;
- part of speech;
- CEFR level;
- common collocations;
- tags.

Possible future production card:

### Front

- image or situational context;
- sentence with a missing word.

### Back

- target word;
- complete sentence;
- definition;
- pronunciation;
- related collocations.

Images should not contain the target word because that would reveal the answer.

Images must be optional. A misleading image is worse than no image.

---

## Milestone 8: Spaced repetition

Implement:

- due cards;
- review ratings;
- next-review calculation;
- review history;
- lapses;
- mastery status;
- daily review limits.

Possible review answers:

```text
Again
Hard
Good
Easy
```

The scheduling algorithm should initially be simple and well tested. It can later be replaced with a more advanced algorithm.

---

## Milestone 9: Image integration

Investigate free-image providers and their licenses.

Store:

```ts
imageUrl: string;
imageProvider: string;
imageAuthor?: string;
attributionUrl?: string;
licenseName?: string;
```

Requirements:

- images should be relevant to the word sense;
- images should not contain the target word;
- the same image may appear on both card sides;
- images should be optional for abstract vocabulary;
- attribution requirements must be respected;
- external images should not disappear without fallback handling.

---

## Milestone 10: Production vocabulary import

Replace development seed data with a properly licensed dataset.

Implement:

- import scripts;
- duplicate detection;
- word normalization;
- sense matching;
- source tracking;
- import versioning;
- validation reports;
- manual corrections;
- rollback support.

The import process must be repeatable and idempotent.

---

## Milestone 11: Progress analytics

Show progress by:

- CEFR level;
- topic;
- part of speech;
- known words;
- learning words;
- mastered words;
- daily reviews;
- retention rate;
- difficult words.

Avoid presenting vocabulary percentages as exact language proficiency. They are estimates based on the Lexiroute dataset and the user’s selections.

---

# Technical principles

## Keep development seed data separate

Use separate seed categories:

```text
Development seed
Test fixtures
Production vocabulary import
```

Development data should never silently become the production dataset.

## Prefer word senses over raw words

User knowledge should normally reference `WordSense`.

## Preserve source information

Do not import production content without storing where it came from.

## Make imports repeatable

Running an import twice should not create duplicate words, senses, or tags.

## Keep algorithms configurable

Flashcard distribution, daily limits, and CEFR weighting should be configurable.

## Validate educational claims

Do not advertise vocabulary percentages as an official CEFR certification.

---

# Current decision log

- Project name: **Lexiroute**
- Client: **Expo + React Native**
- Platforms: **Android, iOS and web**
- Backend: **NestJS**
- Database: **PostgreSQL**
- ORM: **Prisma**
- Language: **TypeScript**
- First feature: **vocabulary scan**
- Knowledge unit: **word sense**
- Initial seed: **30 development word senses**
- Images: **optional, potentially shown on both flashcard sides**
- Production vocabulary source: **not yet selected**
- Production vocabulary licensing: **must be investigated before import**
