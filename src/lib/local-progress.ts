import {
  progressStorageKey,
  toggleLessonCompletion,
  type LearnerProgress,
} from '@/lib/progress';

const emptyProgress = (): LearnerProgress => ({
  completedLessonIds: [],
});

const lessonTimePrefix = 'anibas:lesson-time:';

export function readLocalProgress(): LearnerProgress {
  if (typeof window === 'undefined') {
    return emptyProgress();
  }

  const rawProgress = window.localStorage.getItem(progressStorageKey);

  if (!rawProgress) {
    return emptyProgress();
  }

  try {
    const progress = JSON.parse(rawProgress) as LearnerProgress;

    return {
      ...emptyProgress(),
      ...progress,
      completedLessonIds: Array.isArray(progress.completedLessonIds)
        ? progress.completedLessonIds
        : [],
    };
  } catch {
    window.localStorage.removeItem(progressStorageKey);
    return emptyProgress();
  }
}

export function writeLocalProgress(progress: LearnerProgress) {
  if (typeof window === 'undefined') {
    return;
  }

  window.localStorage.setItem(progressStorageKey, JSON.stringify(progress));
  window.dispatchEvent(new CustomEvent('anibas-progress-updated', { detail: progress }));
}

export function setLocalLessonCompletion(lessonId: string, completed: boolean) {
  const nextProgress = toggleLessonCompletion(readLocalProgress(), lessonId, completed);
  writeLocalProgress(nextProgress);
  return nextProgress;
}

export function getLocalLessonCompleted(lessonId: string) {
  return readLocalProgress().completedLessonIds.includes(lessonId);
}

export function readLocalLessonTimes() {
  const lessonTimes: Record<string, number> = {};

  if (typeof window === 'undefined') {
    return lessonTimes;
  }

  for (let index = 0; index < window.localStorage.length; index += 1) {
    const key = window.localStorage.key(index);

    if (!key?.startsWith(lessonTimePrefix)) {
      continue;
    }

    const lessonId = key.slice(lessonTimePrefix.length);
    const seconds = Number(window.localStorage.getItem(key) ?? 0);

    if (lessonId && Number.isFinite(seconds) && seconds > 0) {
      lessonTimes[lessonId] = Math.floor(seconds);
    }
  }

  return lessonTimes;
}

export async function syncLocalProgressToAccount(progress = readLocalProgress()) {
  if (typeof window === 'undefined') {
    return false;
  }

  const response = await fetch('/api/progress/sync', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      completedLessonIds: progress.completedLessonIds,
      activeLessonId: progress.activeLessonId,
      lastOpenedAt: progress.lastOpenedAt,
      lessonTimes: readLocalLessonTimes(),
    }),
  });

  return response.ok;
}
