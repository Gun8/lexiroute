# Development Setup

## Requirements

Install:

- Node.js
- pnpm
- Docker Desktop
- Git

## Backend location

The NestJS backend is located at:

```text
apps/api
```

It was created with:

```bash
nest new api --strict
```

During initialization, `pnpm` was selected as the package manager.

Use pnpm for project dependencies and scripts.

## Database

The Docker Compose configuration is located at:

```text
apps/api/compose.yaml
```

Start PostgreSQL:

```bash
cd apps/api
docker compose up -d
```

Reset the local database when necessary:

```bash
docker compose down -v
```

> This command deletes all local PostgreSQL data.

## API

Start the NestJS API from `apps/api`:

```bash
pnpm start:dev
```

The API runs at:

```text
http://localhost:3000
```
