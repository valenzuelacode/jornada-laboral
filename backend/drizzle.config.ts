import { defineConfig } from 'drizzle-kit';
import dotenv from 'dotenv';

dotenv.config({
  path: process.env.NODE_ENV === 'develop'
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
