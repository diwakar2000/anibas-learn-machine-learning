import type { APIContext } from 'astro';
import { getCurrentUser } from '@/lib/server/auth';
import { query } from '@/lib/server/db';
import { isDatabaseMissingError, json, jsonError, readJson } from '@/lib/server/http';

interface ProgressRow {
  lesson_id: string;
  completed: boolean;
  time_elapsed_seconds: number;
  last_position: string | null;
  updated_at: string;
}

interface ProgressInput {
  lessonId?: string;
  completed?: boolean;
  timeElapsedSeconds?: number;
  lastPosition?: string | null;
}

const toProgress = (row: ProgressRow) => ({
  lessonId: row.lesson_id,
  completed: row.completed,
  timeElapsedSeconds: row.time_elapsed_seconds,
  lastPosition: row.last_position,
  updatedAt: row.updated_at,
});

export async function GET(context: APIContext) {
  try {
    const user = await getCurrentUser(context);

    if (!user) {
      return jsonError('Sign in to load progress.', 401);
    }

    const url = new URL(context.request.url);
    const lessonId = url.searchParams.get('lessonId');
    const result = lessonId
      ? await query<ProgressRow>(
          `SELECT lesson_id, completed, time_elapsed_seconds, last_position, updated_at
           FROM lesson_progress
           WHERE user_id = $1 AND lesson_id = $2`,
          [user.id, lessonId],
        )
      : await query<ProgressRow>(
          `SELECT lesson_id, completed, time_elapsed_seconds, last_position, updated_at
           FROM lesson_progress
           WHERE user_id = $1
           ORDER BY updated_at DESC`,
          [user.id],
        );

    return json({ progress: result.rows.map(toProgress) });
  } catch (error) {
    if (isDatabaseMissingError(error)) {
      return jsonError('Database is not configured.', 503);
    }

    console.error(error);
    return jsonError('Unable to load progress.', 500);
  }
}

export async function PUT(context: APIContext) {
  const body = await readJson<ProgressInput>(context.request);

  if (!body?.lessonId) {
    return jsonError('lessonId is required.');
  }

  const completedProvided = typeof body.completed === 'boolean';
  const completed = completedProvided ? body.completed : false;
  const timeElapsedSeconds = Math.max(0, Math.floor(Number(body.timeElapsedSeconds ?? 0)));
  const lastPosition = body.lastPosition ?? null;

  try {
    const user = await getCurrentUser(context);

    if (!user) {
      return jsonError('Sign in to save progress.', 401);
    }

    const result = await query<ProgressRow>(
      `INSERT INTO lesson_progress (
        user_id,
        lesson_id,
        completed,
        time_elapsed_seconds,
        last_position,
        updated_at
      )
      VALUES ($1, $2, $3, $4, $5, NOW())
      ON CONFLICT (user_id, lesson_id)
      DO UPDATE SET
        completed = CASE
          WHEN $6 THEN EXCLUDED.completed
          ELSE lesson_progress.completed
        END,
        time_elapsed_seconds = GREATEST(
          lesson_progress.time_elapsed_seconds,
          EXCLUDED.time_elapsed_seconds
        ),
        last_position = COALESCE(EXCLUDED.last_position, lesson_progress.last_position),
        updated_at = NOW()
      RETURNING lesson_id, completed, time_elapsed_seconds, last_position, updated_at`,
      [user.id, body.lessonId, completed, timeElapsedSeconds, lastPosition, completedProvided],
    );

    return json({ progress: toProgress(result.rows[0]) });
  } catch (error) {
    if (isDatabaseMissingError(error)) {
      return jsonError('Database is not configured.', 503);
    }

    console.error(error);
    return jsonError('Unable to save progress.', 500);
  }
}

export async function DELETE(context: APIContext) {
  try {
    const user = await getCurrentUser(context);

    if (!user) {
      return jsonError('Sign in to reset progress.', 401);
    }

    await query('DELETE FROM lesson_progress WHERE user_id = $1', [user.id]);
    return json({ ok: true });
  } catch (error) {
    if (isDatabaseMissingError(error)) {
      return jsonError('Database is not configured.', 503);
    }

    console.error(error);
    return jsonError('Unable to reset progress.', 500);
  }
}
