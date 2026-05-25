export type LessonLevel = 'beginner' | 'intermediate' | 'advanced';

export interface KnowledgeCheckData {
  question: string;
  options: string[];
  answer: string;
  answerIndex?: number;
  explanation: string;
  chapterOrder?: number;
}

export interface LessonSummary {
  id: string;
  courseId: string;
  slug: string;
  title: string;
  module: string;
  moduleOrder: number;
  order: number;
  durationMinutes: number;
  level: LessonLevel;
  summary: string;
  outcomes: string[];
  check: KnowledgeCheckData;
  checks?: KnowledgeCheckData[];
}

export interface CourseView {
  id: string;
  title: string;
  description: string;
  audience: string;
  estimatedHours: number;
  tracks: string[];
  modules: Array<{
    title: string;
    description: string;
  }>;
  accent: {
    primary: string;
    secondary: string;
  };
  lessons: LessonSummary[];
}
