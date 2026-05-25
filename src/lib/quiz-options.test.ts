import { describe, expect, it } from 'vitest';
import { buildShuffledOptionSets, getCorrectOption } from './quiz-options';
import type { KnowledgeCheckData } from '@/types/learning';

function makeCheck(answerIndex: number): KnowledgeCheckData {
  return {
    question: 'Question',
    options: ['Correct', 'Distractor A', 'Distractor B'],
    answer: 'Correct',
    answerIndex,
    explanation: 'Explanation',
  };
}

describe('quiz option randomization', () => {
  it('resolves the correct option from answerIndex', () => {
    expect(getCorrectOption(makeCheck(0))).toBe('Correct');
    expect(getCorrectOption({ ...makeCheck(1), answer: 'fallback' })).toBe('Distractor A');
  });

  it('keeps every original option while balancing correct answer positions', () => {
    const checks = [makeCheck(0), makeCheck(0), makeCheck(0)];
    const originalOptions = checks.map((check) => [...check.options]);
    const shuffled = buildShuffledOptionSets(checks, () => 0.42);

    shuffled.forEach((options, index) => {
      expect([...options].sort()).toEqual([...checks[index].options].sort());
    });

    expect(checks.map((check) => check.options)).toEqual(originalOptions);
    expect(shuffled.map((options) => options.indexOf('Correct')).sort()).toEqual([0, 1, 2]);
  });
});
