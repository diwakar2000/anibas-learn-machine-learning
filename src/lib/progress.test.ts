import { describe, expect, it } from 'vitest';
import {
  createInitialProgress,
  getCourseProgress,
  toggleLessonCompletion,
  type LearnerProgress,
} from './progress';
import type { CourseView } from '../types/learning';

const course: CourseView = {
  id: 'ml-prerequisites',
  title: 'ML Prerequisites',
  description: 'Test course',
  audience: 'Learners',
  estimatedHours: 1,
  tracks: ['Practice'],
  modules: [
    {
      title: 'Functions and Graphs',
      description: 'Test module',
    },
  ],
  accent: {
    primary: '#0f766e',
    secondary: '#f97316',
  },
  lessons: [
    {
      id: 'ml-prerequisites/y-mx-c',
      courseId: 'ml-prerequisites',
      slug: 'y-mx-c',
      title: 'The Line Equation',
      module: 'Core',
      moduleOrder: 1,
      order: 1,
      durationMinutes: 10,
      level: 'beginner',
      summary: 'Understand y = mx + c.',
      outcomes: ['Calculate y'],
      check: {
        question: 'What is c?',
        options: ['Intercept', 'Slope'],
        answer: 'Intercept',
        explanation: 'c shifts the line.',
      },
    },
    {
      id: 'ml-prerequisites/slope-example',
      courseId: 'ml-prerequisites',
      slug: 'slope-example',
      title: 'Slope Example',
      module: 'Core',
      moduleOrder: 1,
      order: 2,
      durationMinutes: 10,
      level: 'beginner',
      summary: 'Calculate slope.',
      outcomes: ['Find m'],
      check: {
        question: 'What is m?',
        options: ['Slope', 'Intercept'],
        answer: 'Slope',
        explanation: 'm changes steepness.',
      },
    },
  ],
};

describe('progress model', () => {
  it('creates progress with the first lesson active', () => {
    expect(createInitialProgress([course]).activeLessonId).toBe('ml-prerequisites/y-mx-c');
  });

  it('calculates course completion', () => {
    const progress: LearnerProgress = {
      completedLessonIds: ['ml-prerequisites/y-mx-c'],
    };

    expect(getCourseProgress(course, progress)).toEqual({
      completedCount: 1,
      totalCount: 2,
      percent: 50,
    });
  });

  it('toggles completion without duplicating ids', () => {
    const progress = toggleLessonCompletion(
      { completedLessonIds: ['ml-prerequisites/y-mx-c'] },
      'ml-prerequisites/y-mx-c',
      true,
    );

    expect(progress.completedLessonIds).toEqual(['ml-prerequisites/y-mx-c']);
  });

  it('can unmark a completed lesson', () => {
    const progress = toggleLessonCompletion(
      { completedLessonIds: ['ml-prerequisites/y-mx-c'] },
      'ml-prerequisites/y-mx-c',
      false,
    );

    expect(progress.completedLessonIds).toEqual([]);
  });
});
