import type { APIContext } from 'astro';
import { createSession, createUser } from '@/lib/server/auth';
import { isDatabaseMissingError, json, jsonError, readJson } from '@/lib/server/http';

interface SignupInput {
  email?: string;
  name?: string;
  password?: string;
  activityConsent?: boolean;
}

export async function POST(context: APIContext) {
  const body = await readJson<SignupInput>(context.request);

  if (!body?.email || !body.name || !body.password) {
    return jsonError('Name, email, and password are required.');
  }

  if (body.password.length < 8) {
    return jsonError('Password must be at least 8 characters.');
  }

  try {
    const user = await createUser({
      email: body.email,
      name: body.name,
      password: body.password,
      activityConsent: body.activityConsent === true,
    });

    await createSession(context, user.id);

    return json({ user }, { status: 201 });
  } catch (error) {
    if ((error as { code?: string }).code === '23505') {
      return jsonError('An account already exists for that email.', 409);
    }

    if (isDatabaseMissingError(error)) {
      return jsonError('Database is not configured.', 503);
    }

    console.error(error);
    return jsonError('Unable to create account.', 500);
  }
}
