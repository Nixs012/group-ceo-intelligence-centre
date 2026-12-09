require('dotenv').config();

const { drizzle } = require('drizzle-orm/node-postgres');
const { migrate } = require('drizzle-orm/node-postgres/migrator');
const { Pool } = require('pg');

async function runMigrations() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error('DATABASE_URL must be set before running migrations.');
  }

  const pool = new Pool({ connectionString });
  try {
    await migrate(drizzle(pool), { migrationsFolder: './drizzle' });
    console.log('Drizzle migrations applied successfully.');
  } finally {
    await pool.end();
  }
}

runMigrations().catch((error) => {
  const message = error instanceof Error ? error.message : 'Unknown migration error';
  console.error(`Drizzle migration failed: ${message}`);
  process.exitCode = 1;
});
