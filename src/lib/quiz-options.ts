import type { KnowledgeCheckData } from '@/types/learning';

type RandomSource = () => number;

export function getCorrectOption(check: KnowledgeCheckData) {
  if (typeof check.answerIndex === 'number') {
    return check.options[check.answerIndex] ?? check.answer;
  }

  return check.answer;
}

export function shuffledCopy<T>(items: readonly T[], random: RandomSource = Math.random) {
  const shuffled = [...items];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.min(index, Math.floor(random() * (index + 1)));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }

  return shuffled;
}

export function buildShuffledOptionSets(checks: readonly KnowledgeCheckData[], random: RandomSource = Math.random) {
  const positionQueues = new Map<number, number[]>();

  function nextCorrectPosition(optionCount: number) {
    if (optionCount <= 1) {
      return 0;
    }

    const queue = positionQueues.get(optionCount);

    if (queue && queue.length > 0) {
      return queue.pop() ?? 0;
    }

    const nextQueue = shuffledCopy(
      Array.from({ length: optionCount }, (_, index) => index),
      random,
    );
    positionQueues.set(optionCount, nextQueue);

    return nextQueue.pop() ?? 0;
  }

  return checks.map((check) => {
    const options = shuffledCopy(check.options, random);
    const correctOption = getCorrectOption(check);
    const correctIndex = options.indexOf(correctOption);

    if (correctIndex < 0 || options.length <= 1) {
      return options;
    }

    const targetIndex = nextCorrectPosition(options.length);
    [options[correctIndex], options[targetIndex]] = [options[targetIndex], options[correctIndex]];

    return options;
  });
}
