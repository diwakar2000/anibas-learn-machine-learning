import type { APIContext } from 'astro';
import { createSession, findUserByEmail, verifyPassword } from '@/lib/server/auth';
import { isDatabaseMissingError, json, jsonError, readJson } from '@/lib/server/http';

interface LoginInput {
  email?: string;
  password?: string;
}

export async function POST(context: APIContext) {
  const body = await readJson<LoginInput>(context.request);

  if (!body?.email || !body.password) {
    return jsonError('Email and password are required.');
  }

  try {
    const user = await findUserByEmail(body.email);

    if (!user || !(await verifyPassword(body.password, user.password_salt, user.password_hash))) {
      return jsonError('Email or password is incorrect.', 401);
    }

    await createSession(context, Number(user.id));

    return json({
      user: {
        id: Number(user.id),
        email: user.email,
        name: user.name,
        activityConsent: user.activity_consent,
        createdAt: user.created_at,
      },
    });
  } catch (error) {
    if (isDatabaseMissingError(error)) {
      return jsonError('Database is not configured.', 503);
    }

    console.error(error);
    return jsonError('Unable to sign in.', 500);
  }
}
