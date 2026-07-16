# Architecture

## Current status

Architecture documentation will be expanded as Lexiroute is implemented.

## Confirmed decisions

- Client: Expo + React Native
- Platforms: Android, iOS and web
- Backend: NestJS
- Database: PostgreSQL
- ORM: Prisma
- Package manager: pnpm
- API port: 3001
- Repository structure: monorepo-style with `apps/api` and a future `apps/app`

## Next documentation step

Add the initial database model after implementing:

- User
- Word
- WordSense
- Tag
- WordSenseTag
- UserVocabulary
