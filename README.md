# Lexiroute

Lexiroute is a personalized English vocabulary application that estimates which word meanings a user knows and generates interest-based flashcards.

## Technology stack

### Client

- Expo
- React Native
- TypeScript
- Android, iOS and web

### Backend

- NestJS
- PostgreSQL
- Prisma
- TypeScript

### Package manager

This repository uses **pnpm**.

## Current project structure

```text
lexiroute/
├── apps/
│   ├── api/                # NestJS backend
│   └── app/                # Expo React Native app, added later
├── docs/
│   ├── product-roadmap.md
│   ├── architecture.md
│   └── development-setup.md
├── README.md
├── pnpm-workspace.yaml
└── package.json
```

## Backend initialization

The NestJS CLI was installed globally:

```bash
npm install -g @nestjs/cli
```

The backend application was created inside the `apps` directory:

```bash
mkdir -p apps
cd apps
nest new api --strict
```

During NestJS project creation, **pnpm** was selected as the package manager.

The generated backend is located at:

```text
apps/api
```

Start the backend in development mode:

```bash
cd apps/api
pnpm start:dev
```

The application should be available at:

```text
http://localhost:3001
```

## Current milestone

The current milestone is to build Lexiroute’s database foundation:

- run PostgreSQL with Docker;
- install and configure Prisma;
- model words and word senses;
- model tags;
- model users’ known vocabulary;
- create the initial database migration;
- seed 30 development word senses.

The current seed data is only for development and learning purposes. It is not an authoritative CEFR dataset.

Before production use, Lexiroute must use a properly licensed and verified vocabulary source.
