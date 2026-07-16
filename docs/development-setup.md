# Development Setup

## Requirements

Install:

- Node.js
- pnpm
- Docker Desktop
- Git

Check installed versions:

```bash
node --version
pnpm --version
docker --version
git --version
```

## Package manager

Lexiroute uses **pnpm**.

NestJS generated `apps/api` with pnpm selected as its package manager.

Do not mix package managers inside the project. Avoid running:

```bash
npm install
yarn install
```

Use:

```bash
pnpm install
pnpm add <package>
pnpm add -D <package>
```

Using multiple package managers could create conflicting lock files such as:

```text
package-lock.json
yarn.lock
pnpm-lock.yaml
```

Lexiroute should keep only:

```text
pnpm-lock.yaml
```

## NestJS CLI

The NestJS CLI was installed globally using npm:

```bash
npm install -g @nestjs/cli
```

Using npm for the global CLI installation is acceptable. The Lexiroute project itself still uses pnpm.

Verify the CLI:

```bash
nest --version
```

## Create the backend

From the Lexiroute repository root:

```bash
mkdir -p apps
cd apps
nest new api --strict
```

When prompted for the package manager, select:

```text
pnpm
```

The `--strict` option enables stricter TypeScript compiler checks.

The generated application is located at:

```text
apps/api
```

## Run the backend

```bash
cd apps/api
pnpm start:dev
```

Expected address:

```text
http://localhost:3000
```

The development command watches source files and restarts the NestJS server after changes.

## Verify the setup

The setup is successful when:

1. `pnpm start:dev` completes without TypeScript errors.
2. NestJS reports that the application started successfully.
3. Opening `http://localhost:3000` returns the default NestJS response.

## Git commit

After verifying the generated project:

```bash
git add .
git commit -m "chore: initialize NestJS API"
```
