import type { APIContext } from 'astro';
import { getCurrentUser, setActivityConsent } from '@/lib/server/auth';
import { isDatabaseMissingError, json, jsonError, readJson } from '@/lib/server/http';

interface ConsentInput {
  activityConsent?: boolean;
}

export async function POST(context: APIContext) {
  const body = await readJson<ConsentInput>(context.request);

  if (typeof body?.activityConsent !== 'boolean') {
    return jsonError('activityConsent must be true or false.');
  }

  try {
    const user = await getCurrentUser(context);

    if (!user) {
      return jsonError('Sign in to update activity consent.', 401);
    }

    const updatedUser = await setActivityConsent(user.id, body.activityConsent);
    return json({ user: updatedUser });
  } catch (error) {
    if (isDatabaseMissingError(error)) {
      return jsonError('Database is not configured.', 503);
    }

    console.error(error);
    return jsonError('Unable to update activity consent.', 500);
  }
}
