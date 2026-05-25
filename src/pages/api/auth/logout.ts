import type { APIContext } from 'astro';
import { clearSession } from '@/lib/server/auth';
import { isDatabaseMissingError, json, jsonError } from '@/lib/server/http';

export async function POST(context: APIContext) {
  try {
    await clearSession(context);
    return json({ ok: true });
  } catch (error) {
    if (isDatabaseMissingError(error)) {
      return json({ ok: true });
    }

    console.error(error);
    return jsonError('Unable to sign out.', 500);
  }
}
