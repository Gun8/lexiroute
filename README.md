# Lexiroute

Lexiroute is a personalized English vocabulary application that helps users identify known word meanings, estimate vocabulary knowledge by CEFR level, and generate interest-based flashcards.

## Stack

### Client

Planned:

- Expo
- React Native
- TypeScript
- Android, iOS and web

### Backend

- NestJS
- TypeScript
- PostgreSQL
- Prisma

### Tooling

- pnpm
- Docker Compose

## Repository structure

```text
lexiroute/
├── apps/
│   ├── api/                 # NestJS backend
│   └── app/                 # Expo application, added later
├── docs/
│   ├── architecture.md
│   ├── development-setup.md
│   ├── product-roadmap.md
│   └── learning/            # Optional personal learning notes
└── README.md
```

Project-wide documentation belongs in the root `docs/` directory.

## Run locally

Start PostgreSQL:

```bash
cd apps/api
docker compose up -d
```

Start the API:

```bash
pnpm start:dev
```

The API is available at:

```text
http://localhost:3000
```

## Current milestone

The current milestone is the database foundation:

- configure PostgreSQL and Prisma;
- model words and word senses;
- model tags and known vocabulary;
- create the initial migration;
- seed 30 development word senses.

The initial vocabulary entries are development placeholders, not an authoritative CEFR dataset.

Production vocabulary must later come from a properly licensed and verified source.

## Documentation

- `docs/development-setup.md` — local setup
- `docs/architecture.md` — confirmed technical decisions
- `docs/product-roadmap.md` — planned product milestones
