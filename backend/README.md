# Backend SetUp
## Node version
26
## Install packages and dependencies
This backend application use pnpm to manage packages and dependencies
```bash
  npm install -g pnpm@latest
  pnpm -v #if the terminal show the version you can use pnpm, if not, run the next command: corepack enable pnpm@latest
  pnpm install
```

## Run the docker database
```bash
  docker compose up -d
```

## Environment variables
For local development, use a .env.local file to store your environment variabels.
In production, use a .env file.
The application requires the following environment variables:
- NODE_ENV=development -- defines the current application environment
- PORT -- the port on which the server listens.
- DATABASE_URL -- the PostgreSQL database connection string

## Drizzle commands

Use the pnpm scripts below instead of `npx drizzle-kit ...`: npm 12 (bundled with Node 26) misresolves local pnpm bin shims.

```bash
  pnpm run db:generate #to generate a .sql file with database schema.
  pnpm run db:migrate
  pnpm run db:push #to push drizzle schema to de pg database
  pnpm run db:studio
```

## Generate resources with nest cli
```bash
  pnpm exec nest g resource [resource]
```
