require('dotenv').config();

const { randomBytes, scrypt } = require('crypto');
const { promisify } = require('util');
const { Pool } = require('pg');

const scryptAsync = promisify(scrypt);

async function hashPassword(password) {
  const salt = randomBytes(16);
  const derivedKey = await scryptAsync(password, salt, 64);
  return `scrypt$16384$8$1$${salt.toString('hex')}$${derivedKey.toString('hex')}`;
}

async function main() {
  const email = process.env.GCIC_ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.GCIC_ADMIN_PASSWORD;
  const connectionString = process.env.DATABASE_URL;

  if (!email || !password || !connectionString) {
    throw new Error('GCIC_ADMIN_EMAIL, GCIC_ADMIN_PASSWORD and DATABASE_URL are required');
  }
  if (password.length < 12) {
    throw new Error('GCIC_ADMIN_PASSWORD must contain at least 12 characters');
  }

  const pool = new Pool({ connectionString });
  try {
    const passwordHash = await hashPassword(password);
    const result = await pool.query(
      `INSERT INTO users (email, password_hash, display_name, role, is_active)
       VALUES ($1, $2, $3, 'admin', true)
       ON CONFLICT (email) DO NOTHING
       RETURNING id`,
      [email, passwordHash, 'Initial Administrator'],
    );
    if (result.rowCount !== 1) {
      throw new Error('That administrator email already exists; provisioning will not modify an existing account.');
    }
    console.log('Provisioned initial administrator.');
  } finally {
    await pool.end();
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : 'Administrator provisioning failed');
  process.exitCode = 1;
});
