import pg, { type QueryResultRow } from 'pg';

const { Pool } = pg;

declare global {
  // eslint-disable-next-line no-var
  var anibasPool: pg.Pool | undefined;
}

export function getPool() {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is not configured.');
  }

  globalThis.anibasPool ??= new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.DATABASE_SSL === 'true' ? { rejectUnauthorized: false } : undefined,
  });

  return globalThis.anibasPool;
}

export async function query<T extends QueryResultRow>(text: string, params: unknown[] = []) {
  return getPool().query<T>(text, params);
}
