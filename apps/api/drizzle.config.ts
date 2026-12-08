import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  schema: './src/database/schema.ts',
  out: './drizzle',
  driver: 'pg',
  dbCredentials: {
    connectionString: process.env.DATABASE_URL || 'postgresql://gcic:gcic_dev_password@localhost:5432/gcic',
  },
  verbose: true,
  strict: true,
});