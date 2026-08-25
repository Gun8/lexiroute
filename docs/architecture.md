# Architecture

This document records confirmed architecture decisions. Update it as the implementation evolves.

## Repository structure

Lexiroute uses a monorepo-style layout. `apps/app` is reserved for the client and is not yet implemented.

```text
lexiroute/
├── apps/
│   ├── api/
│   └── app/
├── docs/
└── README.md
```

The backend is organized around feature modules:

```text
apps/api/src/
├── common/            # cross-feature DTOs, enums and utils
│   ├── dto/
│   ├── enums/
│   └── utils/
├── generated/prisma/  # generated Prisma client
├── prisma/            # PrismaModule and PrismaService
├── vocabulary/        # VocabularyModule
├── app.module.ts
└── main.ts
```

## Stack

| Layer    | Technology                                                    |
| -------- | ------------------------------------------------------------- |
| Client   | Expo, React Native, TypeScript — Android, iOS and web (planned) |
| Backend  | NestJS, TypeScript — port `3000`                               |
| Database | PostgreSQL 17, Prisma ORM with `@prisma/adapter-pg`            |

The client is mobile-first while remaining usable on desktop web.

## Request flow

```text
HTTP client → Controller → Service → PrismaService → Prisma Client → PostgreSQL
```

`PrismaModule` provides and exports `PrismaService`; feature modules import it when they need database access. `VocabularyModule` owns the vocabulary HTTP and application layer:

```text
VocabularyModule
├── VocabularyController
├── VocabularyService
└── imports PrismaModule
```

## Configuration

Environment configuration is loaded through the NestJS `ConfigModule` with global scope. `DATABASE_URL` is required — `PrismaService` fails at application startup if it is missing.

## Local runtime

NestJS runs on the host machine; PostgreSQL runs in Docker with a persistent volume.

```text
Expo or web client → NestJS API on localhost:3000 → Prisma → PostgreSQL on localhost:5432
```

Relevant paths:

| Path                              | Contents                     |
| --------------------------------- | ---------------------------- |
| `apps/api/compose.yaml`           | Local Docker Compose stack   |
| `apps/api/prisma/schema.prisma`   | Prisma schema                |
| `apps/api/src/generated/prisma/`  | Generated Prisma client      |

## HTTP validation

A global `ValidationPipe` is enabled with `transform: true` and `whitelist: true`. Query parameters are represented by DTOs and validated before reaching the service layer, with shared concerns — pagination and sort order — under `src/common`. Prisma-generated enums remain the source of truth for database enums such as `CefrLevel`.

## Vocabulary API

Two endpoints are implemented: `GET /vocabulary` and `GET /vocabulary/:id`.

### GET /vocabulary

Filtering, sorting and pagination inputs are validated through `VocabularyQueryDto`.

| Parameter   | Values                | Default     |
| ----------- | --------------------- | ----------- |
| `cefrLevel` | `CefrLevel`           | —           |
| `page`      | integer               | `1`         |
| `limit`     | integer               | `10`        |
| `sort`      | `createdAt`, `cefrLevel` | `createdAt` |
| `order`     | `asc`, `desc`         | `desc`      |

The list uses offset pagination (`skip = (page - 1) * limit`, `take = limit`). `findMany()` and `count()` share the same filter and run together in a Prisma `$transaction([...])`.

```json
{
  "data": [],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 30,
    "totalPages": 3
  }
}
```

### GET /vocabulary/:id

Retrieves a `WordSense` by unique `id`. Missing records return HTTP `404 Not Found`.

## Vocabulary domain

The database models are `User`, `Word`, `WordSense`, `Tag`, `WordSenseTag` and `UserVocabulary`.

```text
Word 1 ──────── * WordSense

WordSense * ─── * Tag
        through WordSenseTag

User * ──────── * WordSense
        through UserVocabulary
```

A `Word` represents a dictionary lemma; a `WordSense` represents one specific meaning of that word. A single word may have multiple senses differing in definition, examples, CEFR level, part of speech and topic tags. User vocabulary therefore references `WordSense` rather than `Word`.

## Development vocabulary data

The development seed contains 30 word senses and exists for development and testing only. Production vocabulary data must come from a properly licensed and verified source.
