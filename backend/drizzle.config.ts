import { defineConfig } from 'drizzle-kit';
import dotenv from 'dotenv';

dotenv.config({
  path: process.env.NODE_ENV === 'development'
    ? '.env.local'
    : '.env',
})

export default defineConfig({
  out: './drizzle',
  schema: './db/drizzle/pg/schema.ts',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
