import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import pg from 'pg';

const { Pool } = pg;
const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  console.error('DATABASE_URL is required to run migrations.');
  process.exit(1);
}

const here = dirname(fileURLToPath(import.meta.url));
const schemaPath = join(here, 'db', 'schema.sql');
const schema = await readFile(schemaPath, 'utf8');
const pool = new Pool({ connectionString: databaseUrl });

try {
  await pool.query(schema);
  console.log('Anibas database schema is ready.');
} finally {
  await pool.end();
}
