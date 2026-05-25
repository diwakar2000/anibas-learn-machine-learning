import type { CourseView, LessonSummary } from '@/types/learning';

export const progressStorageKey = 'anibas:progress:v1';

export interface LearnerProgress {
  completedLessonIds: string[];
  activeLessonId?: string;
  lastOpenedAt?: string;
}

export interface CourseProgress {
  completedCount: number;
  totalCount: number;
  percent: number;
}

export function createInitialProgress(catalog: CourseView[]): LearnerProgress {
  return {
    completedLessonIds: [],
    activeLessonId: catalog[0]?.lessons[0]?.id,
  };
}

export function getCourseProgress(course: CourseView, progress: LearnerProgress): CourseProgress {
  const completed = new Set(progress.completedLessonIds);
  const completedCount = course.lessons.filter((lesson) => completed.has(lesson.id)).length;
  const totalCount = course.lessons.length;

  return {
    completedCount,
    totalCount,
    percent: totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100),
  };
}

export function getNextLesson(course: CourseView, progress: LearnerProgress): LessonSummary | undefined {
  const completed = new Set(progress.completedLessonIds);
  return course.lessons.find((lesson) => !completed.has(lesson.id));
}

export function toggleLessonCompletion(
  progress: LearnerProgress,
  lessonId: string,
  completed: boolean,
): LearnerProgress {
  const completedIds = new Set(progress.completedLessonIds);

  if (completed) {
    completedIds.add(lessonId);
  } else {
    completedIds.delete(lessonId);
  }

  return {
    ...progress,
    completedLessonIds: Array.from(completedIds),
    activeLessonId: lessonId,
    lastOpenedAt: new Date().toISOString(),
  };
}
