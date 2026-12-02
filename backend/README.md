# Backend SetUp
## Node version
26
## Install packages and dependencies
This backend application use pnpm to manage packages and dependencies
```bash
  npm install -g pnpm@latest
  corepack use pnpm@latest
  pnpm install
```

## Run the docker database
```bash
  docker compose up -d
```

## Drizzle commands

Use the pnpm scripts below instead of `npx drizzle-kit ...`: npm 12 (bundled with Node 26) misresolves local pnpm bin shims.

```bash
  pnpm run db:generate
  pnpm run db:migrate
  pnpm run db:push
  pnpm run db:studio
```
