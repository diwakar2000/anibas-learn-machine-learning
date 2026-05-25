import type { APIContext } from 'astro';
import { getCurrentUser } from '@/lib/server/auth';
import { isDatabaseMissingError, json, jsonError } from '@/lib/server/http';

export async function GET(context: APIContext) {
  try {
    const user = await getCurrentUser(context);
    return json({ user });
  } catch (error) {
    if (isDatabaseMissingError(error)) {
      return json({ user: null, databaseConfigured: false });
    }

    console.error(error);
    return jsonError('Unable to load current user.', 500);
  }
}
