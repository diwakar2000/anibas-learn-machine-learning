import { getCollection, type CollectionEntry } from 'astro:content';
import type { CourseView, LessonSummary } from '@/types/learning';

type CourseEntry = CollectionEntry<'courses'>;
type LessonEntry = CollectionEntry<'lessons'>;

const byLearningOrder = (a: LessonEntry, b: LessonEntry) =>
  a.data.moduleOrder - b.data.moduleOrder || a.data.order - b.data.order;

const toLessonSummary = (lesson: LessonEntry): LessonSummary => ({
  id: `${lesson.data.courseId}/${lesson.data.slug}`,
  courseId: lesson.data.courseId,
  slug: lesson.data.slug,
  title: lesson.data.title,
  module: lesson.data.module,
  moduleOrder: lesson.data.moduleOrder,
  order: lesson.data.order,
  durationMinutes: lesson.data.durationMinutes,
  level: lesson.data.level,
  summary: lesson.data.summary,
  outcomes: lesson.data.outcomes,
  check: lesson.data.check,
});

const toCourseView = (course: CourseEntry, lessons: LessonEntry[]): CourseView => ({
  id: course.id,
  title: course.data.title,
  description: course.data.description,
  audience: course.data.audience,
  estimatedHours: course.data.estimatedHours,
  tracks: course.data.tracks,
  modules: course.data.modules,
  accent: course.data.accent,
  lessons: lessons
    .filter((lesson) => lesson.data.courseId === course.id)
    .sort(byLearningOrder)
    .map(toLessonSummary),
});

export async function getCourseCatalog(): Promise<CourseView[]> {
  const [courses, lessons] = await Promise.all([
    getCollection('courses'),
    getCollection('lessons'),
  ]);

  return courses.map((course) => toCourseView(course, lessons));
}

export async function getCourseById(courseId: string): Promise<CourseView | undefined> {
  const catalog = await getCourseCatalog();
  return catalog.find((course) => course.id === courseId);
}
