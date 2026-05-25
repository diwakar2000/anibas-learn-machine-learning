import type { APIContext } from 'astro';
import { getCurrentUser } from '@/lib/server/auth';
import { query } from '@/lib/server/db';
import { isDatabaseMissingError, json, jsonError, readJson } from '@/lib/server/http';

interface ActivityInput {
  eventType?: string;
  lessonId?: string;
  payload?: Record<string, unknown>;
}

const eventTypePattern = /^[a-z0-9_.:-]{1,80}$/;

export async function POST(context: APIContext) {
  const body = await readJson<ActivityInput>(context.request);

  if (!body?.eventType || !eventTypePattern.test(body.eventType)) {
    return jsonError('A valid eventType is required.');
  }

  try {
    const user = await getCurrentUser(context);

    if (!user) {
      return json({ recorded: false, reason: 'signed_out' });
    }

    if (!user.activityConsent) {
      return json({ recorded: false, reason: 'consent_required' });
    }

    const payload = body.payload && typeof body.payload === 'object' ? body.payload : {};

    await query(
      `INSERT INTO activity_events (user_id, event_type, lesson_id, payload)
       VALUES ($1, $2, $3, $4::jsonb)`,
      [user.id, body.eventType, body.lessonId ?? null, JSON.stringify(payload)],
    );

    return json({ recorded: true });
  } catch (error) {
    if (isDatabaseMissingError(error)) {
      return json({ recorded: false, reason: 'database_not_configured' });
    }

    console.error(error);
    return jsonError('Unable to record activity.', 500);
  }
}
