import type { APIContext } from 'astro';
import { createHash, randomBytes, scrypt as scryptCallback, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { query } from './db';

const scrypt = promisify(scryptCallback);
const sessionCookieName = 'anibas_session';
const sessionTtlSeconds = 60 * 60 * 24 * 30;

export interface AuthUser {
  id: number;
  email: string;
  name: string;
  activityConsent: boolean;
  createdAt: string;
}

interface UserRow {
  id: string;
  email: string;
  name: string;
  activity_consent: boolean;
  created_at: string;
}

interface UserWithPasswordRow extends UserRow {
  password_hash: string;
  password_salt: string;
}

const toUser = (row: UserRow): AuthUser => ({
  id: Number(row.id),
  email: row.email,
  name: row.name,
  activityConsent: row.activity_consent,
  createdAt: row.created_at,
});

export function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

export async function hashPassword(password: string, salt = randomBytes(16).toString('base64url')) {
  const derivedKey = (await scrypt(password, salt, 64)) as Buffer;

  return {
    hash: derivedKey.toString('base64url'),
    salt,
  };
}

export async function verifyPassword(password: string, salt: string, expectedHash: string) {
  const derivedKey = (await scrypt(password, salt, 64)) as Buffer;
  const expected = Buffer.from(expectedHash, 'base64url');

  return expected.length === derivedKey.length && timingSafeEqual(expected, derivedKey);
}

export function getSessionTokenHash(token: string) {
  return createHash('sha256').update(token).digest('hex');
}

export async function createSession(context: APIContext, userId: number) {
  const token = randomBytes(32).toString('base64url');
  const tokenHash = getSessionTokenHash(token);

  await query(
    `INSERT INTO sessions (user_id, token_hash, expires_at)
     VALUES ($1, $2, NOW() + ($3 * INTERVAL '1 second'))`,
    [userId, tokenHash, sessionTtlSeconds],
  );

  context.cookies.set(sessionCookieName, token, {
    httpOnly: true,
    maxAge: sessionTtlSeconds,
    path: '/',
    sameSite: 'lax',
    secure: import.meta.env.PROD,
  });
}

export async function clearSession(context: APIContext) {
  const token = context.cookies.get(sessionCookieName)?.value;

  if (token) {
    await query('DELETE FROM sessions WHERE token_hash = $1', [getSessionTokenHash(token)]);
  }

  context.cookies.delete(sessionCookieName, { path: '/' });
}

export async function getCurrentUser(context: APIContext): Promise<AuthUser | null> {
  const token = context.cookies.get(sessionCookieName)?.value;

  if (!token) {
    return null;
  }

  const result = await query<UserRow>(
    `SELECT users.id, users.email, users.name, users.activity_consent, users.created_at
     FROM sessions
     JOIN users ON users.id = sessions.user_id
     WHERE sessions.token_hash = $1 AND sessions.expires_at > NOW()
     LIMIT 1`,
    [getSessionTokenHash(token)],
  );

  return result.rows[0] ? toUser(result.rows[0]) : null;
}

export async function findUserByEmail(email: string) {
  const result = await query<UserWithPasswordRow>(
    `SELECT id, email, name, password_hash, password_salt, activity_consent, created_at
     FROM users
     WHERE email = $1
     LIMIT 1`,
    [normalizeEmail(email)],
  );

  return result.rows[0] ?? null;
}

export async function createUser(input: {
  email: string;
  name: string;
  password: string;
  activityConsent: boolean;
}) {
  const password = await hashPassword(input.password);
  const result = await query<UserRow>(
    `INSERT INTO users (email, name, password_hash, password_salt, activity_consent)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id, email, name, activity_consent, created_at`,
    [
      normalizeEmail(input.email),
      input.name.trim(),
      password.hash,
      password.salt,
      input.activityConsent,
    ],
  );

  return toUser(result.rows[0]);
}

export async function setActivityConsent(userId: number, activityConsent: boolean) {
  const result = await query<UserRow>(
    `UPDATE users
     SET activity_consent = $2, updated_at = NOW()
     WHERE id = $1
     RETURNING id, email, name, activity_consent, created_at`,
    [userId, activityConsent],
  );

  return toUser(result.rows[0]);
}
