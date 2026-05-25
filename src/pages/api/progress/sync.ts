import type { APIContext } from 'astro';
import { getCurrentUser } from '@/lib/server/auth';
import { query } from '@/lib/server/db';
import { isDatabaseMissingError, json, jsonError, readJson } from '@/lib/server/http';

interface SyncInput {
  completedLessonIds?: unknown;
  lessonTimes?: unknown;
  activeLessonId?: unknown;
  lastOpenedAt?: unknown;
}

interface ProgressRow {
  lesson_id: string;
  completed: boolean;
  time_elapsed_seconds: number;
  last_position: string | null;
  updated_at: string;
}

interface LearnerStateRow {
  active_lesson_id: string | null;
  last_opened_at: string | null;
  updated_at: string;
}

const maxLessonIdLength = 180;

const toProgress = (row: ProgressRow) => ({
  lessonId: row.lesson_id,
  completed: row.completed,
  timeElapsedSeconds: row.time_elapsed_seconds,
  lastPosition: row.last_position,
  updatedAt: row.updated_at,
});

const toLearnerState = (row: LearnerStateRow | undefined) => row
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
  return lessonId.length > 0 && lessonId.length <= maxLessonIdLength ? lessonId : '';
}

function normalizeLessonTimes(value: unknown) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return new Map<string, number>();
  }

  const entries = Object.entries(value as Record<string, unknown>);
  const lessonTimes = new Map<string, number>();

  entries.forEach(([rawLessonId, rawSeconds]) => {
    const lessonId = normalizeLessonId(rawLessonId);
    const seconds = Math.max(0, Math.floor(Number(rawSeconds)));

    if (lessonId && Number.isFinite(seconds)) {
      lessonTimes.set(lessonId, seconds);
    }
  });

  return lessonTimes;
}

function normalizeCompletedLessonIds(value: unknown) {
  if (!Array.isArray(value)) {
    return new Set<string>();
  }

  return new Set(value.map(normalizeLessonId).filter(Boolean));
}

function normalizeLastOpenedAt(value: unknown) {
  if (typeof value !== 'string') {
    return null;
  }

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

export async function POST(context: APIContext) {
  const body = await readJson<SyncInput>(context.request);
  const completedLessonIds = normalizeCompletedLessonIds(body?.completedLessonIds);
  const lessonTimes = normalizeLessonTimes(body?.lessonTimes);
  const activeLessonId = normalizeLessonId(body?.activeLessonId);
  const lastOpenedAt = normalizeLastOpenedAt(body?.lastOpenedAt);
  const lessonIds = new Set([...completedLessonIds, ...lessonTimes.keys()]);

  try {
    const user = await getCurrentUser(context);

    if (!user) {
      return jsonError('Sign in to sync progress.', 401);
    }

    const progress = [];

    for (const lessonId of lessonIds) {
      const completed = completedLessonIds.has(lessonId);
      const timeElapsedSeconds = lessonTimes.get(lessonId) ?? 0;
      const result = await query<ProgressRow>(
        `INSERT INTO lesson_progress (
          user_id,
          lesson_id,
          completed,
          time_elapsed_seconds,
          updated_at
        )
        VALUES ($1, $2, $3, $4, NOW())
        ON CONFLICT (user_id, lesson_id)
        DO UPDATE SET
          completed = lesson_progress.completed OR EXCLUDED.completed,
          time_elapsed_seconds = GREATEST(
            lesson_progress.time_elapsed_seconds,
            EXCLUDED.time_elapsed_seconds
          ),
          updated_at = NOW()
        RETURNING lesson_id, completed, time_elapsed_seconds, last_position, updated_at`,
        [user.id, lessonId, completed, timeElapsedSeconds],
      );

      progress.push(toProgress(result.rows[0]));
    }

    const stateResult = activeLessonId || lastOpenedAt
      ? await query<LearnerStateRow>(
          `INSERT INTO learner_state (
            user_id,
            active_lesson_id,
            last_opened_at,
            updated_at
          )
          VALUES ($1, $2, $3, NOW())
          ON CONFLICT (user_id)
          DO UPDATE SET
            active_lesson_id = COALESCE(EXCLUDED.active_lesson_id, learner_state.active_lesson_id),
            last_opened_at = COALESCE(EXCLUDED.last_opened_at, learner_state.last_opened_at),
            updated_at = NOW()
          RETURNING active_lesson_id, last_opened_at, updated_at`,
          [user.id, activeLessonId || null, lastOpenedAt],
        )
      : await query<LearnerStateRow>(
          `SELECT active_lesson_id, last_opened_at, updated_at
           FROM learner_state
           WHERE user_id = $1`,
          [user.id],
        );

    return json({
      synced: true,
      progress,
      state: toLearnerState(stateResult.rows[0]),
    });
  } catch (error) {
    if (isDatabaseMissingError(error)) {
      return jsonError('Database is not configured.', 503);
    }

    console.error(error);
    return jsonError('Unable to sync progress.', 500);
  }
}
