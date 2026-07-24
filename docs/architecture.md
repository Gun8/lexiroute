# Architecture

## Status

This document records confirmed architecture decisions.

It should be updated as real features are implemented.

## Repository structure

Lexiroute uses a monorepo-style structure:

```text
lexiroute/
├── apps/
│   ├── api/
│   └── app/
├── docs/
└── README.md
```

A formal pnpm workspace may be added when the Expo client is created.

## Client

Planned client stack:

- Expo
- React Native
- TypeScript
- Android, iOS and web

The client will be mobile-first while remaining usable on desktop web.

## Backend

- NestJS
- TypeScript
- API port: `3000`

## Database

- PostgreSQL 17
- Prisma ORM
- Docker Compose for local infrastructure
- Local PostgreSQL port: `5432`
- Persistent Docker volume

The Docker configuration is located at:

```text
apps/api/compose.yaml
```

The Prisma schema will be located at:

```text
apps/api/prisma/schema.prisma
```

## Local runtime

```text
Expo or web client
        ↓
NestJS API on localhost:3000
        ↓
Prisma
        ↓
PostgreSQL on localhost:5432
```

NestJS runs on the host machine during local development.

PostgreSQL runs inside Docker.

## Initial vocabulary domain

The first database milestone includes:

- `User`
- `Word`
- `WordSense`
- `Tag`
- `WordSenseTag`
- `UserVocabulary`

## Word and word-sense distinction

A `Word` represents a dictionary lemma:

```text
run
```

A `WordSense` represents one particular meaning:

```text
run — move quickly using your legs
run — manage or operate a company
```

A word may therefore have multiple senses with different:

- definitions;
- examples;
- CEFR levels;
- parts of speech;
- topic tags.

User vocabulary should normally reference a `WordSense`, because knowing one meaning does not mean knowing every meaning.

## Planned relationships

```text
Word 1 ──────── * WordSense

WordSense * ─── * Tag
        through WordSenseTag

User * ──────── * WordSense
        through UserVocabulary
```

## Development vocabulary data

The initial seed contains 30 development word senses.

It exists to support database development and testing.

It must not be treated as a production CEFR dataset.

Production vocabulary must later use a properly licensed and verified source.
