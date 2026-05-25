import type { APIContext } from 'astro';
import { getCurrentUser } from '@/lib/server/auth';
import { query } from '@/lib/server/db';
import { isDatabaseMissingError, json, jsonError, readJson } from '@/lib/server/http';

interface StateInput {
  activeLessonId?: unknown;
  lastOpenedAt?: unknown;
}

interface LearnerStateRow {
  active_lesson_id: string | null;
  last_opened_at: string | null;
  updated_at: string;
}

const toState = (row: LearnerStateRow | undefined) => row
  ? {
      activeLessonId: row.active_lesson_id,
      lastOpenedAt: row.last_opened_at,
      updatedAt: row.updated_at,
    }
  : null;

function normalizeLessonId(value: unknown) {
  if (typeof value !== 'string') {
    return '';
  }

  const lessonId = value.trim();
  return lessonId.length > 0 && lessonId.length <= 180 ? lessonId : '';
}

function normalizeLastOpenedAt(value: unknown) {
  if (typeof value !== 'string') {
    return null;
  }

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

export async function GET(context: APIContext) {
  try {
    const user = await getCurrentUser(context);

    if (!user) {
      return jsonError('Sign in to load learner state.', 401);
    }

    const result = await query<LearnerStateRow>(
      `SELECT active_lesson_id, last_opened_at, updated_at
       FROM learner_state
       WHERE user_id = $1`,
      [user.id],
    );

    return json({ state: toState(result.rows[0]) });
  } catch (error) {
    if (isDatabaseMissingError(error)) {
      return jsonError('Database is not configured.', 503);
    }

    console.error(error);
    return jsonError('Unable to load learner state.', 500);
  }
}

export async function PUT(context: APIContext) {
  const body = await readJson<StateInput>(context.request);
  const activeLessonId = normalizeLessonId(body?.activeLessonId);
  const lastOpenedAt = normalizeLastOpenedAt(body?.lastOpenedAt) ?? new Date().toISOString();

  if (!activeLessonId) {
    return jsonError('activeLessonId is required.');
  }

  try {
    const user = await getCurrentUser(context);

    if (!user) {
      return jsonError('Sign in to save learner state.', 401);
    }

    const result = await query<LearnerStateRow>(
      `INSERT INTO learner_state (
        user_id,
        active_lesson_id,
        last_opened_at,
        updated_at
      )
      VALUES ($1, $2, $3, NOW())
      ON CONFLICT (user_id)
      DO UPDATE SET
        active_lesson_id = EXCLUDED.active_lesson_id,
        last_opened_at = EXCLUDED.last_opened_at,
        updated_at = NOW()
      RETURNING active_lesson_id, last_opened_at, updated_at`,
      [user.id, activeLessonId, lastOpenedAt],
    );

    return json({ state: toState(result.rows[0]) });
  } catch (error) {
    if (isDatabaseMissingError(error)) {
      return jsonError('Database is not configured.', 503);
    }

    console.error(error);
    return jsonError('Unable to save learner state.', 500);
  }
}
