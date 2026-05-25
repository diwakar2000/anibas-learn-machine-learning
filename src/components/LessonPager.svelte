<script lang="ts">
  import {
    ArrowLeft,
    ArrowRight,
    BookOpen,
    CheckCircle2,
    HelpCircle,
    Image,
    Info,
    Lightbulb,
    PauseCircle,
    PlayCircle,
    RotateCcw,
    XCircle,
  } from 'lucide-svelte';
  import { onDestroy, onMount } from 'svelte';
  import ConfettiBurst from './ConfettiBurst.svelte';
  import FunctionExplorer from './FunctionExplorer.svelte';
  import LineExplorer from './LineExplorer.svelte';
  import QuadraticExplorer from './QuadraticExplorer.svelte';
  import StatisticsVisual from './StatisticsVisual.svelte';
  import { setLocalLessonCompletion } from '@/lib/local-progress';
  import { buildShuffledOptionSets, getCorrectOption } from '@/lib/quiz-options';
  import type { KnowledgeCheckData } from '@/types/learning';

  export let lessonId = '';
  export let lessonTitle = '';
  export let nextLessonUrl = '';
  export let nextLessonTitle = '';
  export let checks: KnowledgeCheckData[] = [];

  interface PageMeta {
    title: string;
    kind: string;
  }

  type FunctionLabType = 'sigmoid' | 'relu' | 'exponential' | 'logarithmic';
  type StatisticsVisualType =
    | 'histogram'
    | 'skewness-outliers'
    | 'normal'
    | 'center'
    | 'boxplot'
    | 'correlation'
    | 'random-variables'
    | 'distribution-family'
    | 'venn';

  let contentElement: HTMLElement;
  let pageElements: HTMLElement[] = [];
  let pages: PageMeta[] = [];
  let activeIndex = 0;
  let answers: Record<number, string> = {};
  let shuffledOptionsByQuestion: string[][] = [];
  let quizIndex = 0;
  let quizComplete = false;
  let questionStartedAt = Date.now();
  let chapterStartedAt = Date.now();
  let saving = false;
  let savedResult = '';
  let guidedReadingEnabled = false;
  let guidedReadingPlaying = false;
  let guidedReadingTokenIndex = 0;
  let guidedReadingTokenCount = 0;
  let guidedReadingTimerId: number | undefined;
  let autoQuestionTimeoutId: number | undefined;
  let autoQuestionIntervalId: number | undefined;
  let autoQuestionRemainingMs = 3000;
  let contentTransitioning = false;
  let contentTransitionTimeoutId: number | undefined;
  let nextLessonCountdownActive = false;
  let nextLessonRemainingMs = 10000;
  let nextLessonIntervalId: number | undefined;
  let nextLessonTimeoutId: number | undefined;
  let confettiRunId = 0;
  let showConfetti = false;
  let confettiTimeoutId: number | undefined;
  const autoQuestionDelayMs = 3000;
  const nextLessonDelayMs = 10000;
  const confettiVisibleMs = 3600;

  $: isQuiz = pages.length > 0 && activeIndex === pages.length;
  $: activePage = pages[activeIndex];
  $: currentCheck = checks[quizIndex];
  $: functionLabType = getFunctionLabType(activePage?.kind);
  $: statisticsVisualType = getStatisticsVisualType(activePage?.kind);
  $: currentOptions = currentCheck ? (shuffledOptionsByQuestion[quizIndex] ?? currentCheck.options) : [];
  $: currentAnswer = answers[quizIndex];
  $: currentAnswered = typeof currentAnswer === 'string';
  $: score = checks.filter((check, index) => isCorrectAnswer(check, answers[index])).length;
  $: progressLabel = isQuiz
    ? quizComplete
      ? 'Score'
      : `Question ${quizIndex + 1} of ${checks.length}`
    : pages.length > 0
      ? `${activeIndex + 1} of ${pages.length}`
      : 'Lesson';
  $: wrongChecks = checks.filter((check, index) => !isCorrectAnswer(check, answers[index]));
  $: passed = quizComplete && wrongChecks.length === 0;
  $: totalSteps = Math.max(1, pages.length + checks.length);
  $: completedSteps = isQuiz
    ? pages.length + (quizComplete ? checks.length : quizIndex + (currentAnswered ? 1 : 0))
    : Math.min(activeIndex + 1, pages.length);
  $: progressPercent = Math.min(100, Math.round((completedSteps / totalSteps) * 100));
  $: nextLessonCountdownSeconds = Math.max(0, Math.ceil(nextLessonRemainingMs / 1000));
  $: nextLessonProgressPercent = Math.max(0, Math.round((nextLessonRemainingMs / nextLessonDelayMs) * 100));
  $: autoQuestionAdvanceActive = typeof autoQuestionTimeoutId === 'number';
  $: autoQuestionCountdownSeconds = Math.max(1, Math.ceil(autoQuestionRemainingMs / 1000));
  $: autoQuestionProgressPercent = Math.max(0, Math.round((autoQuestionRemainingMs / autoQuestionDelayMs) * 100));

  function getIconName(kind: string) {
    if (kind.includes('interactive')) {
      return 'interactive';
    }

    if (kind.includes('visual')) {
      return 'image';
    }

    if (kind === 'definition') {
      return 'definition';
    }

    if (kind === 'example') {
      return 'example';
    }

    if (kind === 'image') {
      return 'image';
    }

    return 'info';
  }

  function getFunctionLabType(kind: string | undefined): FunctionLabType | undefined {
    if (kind === 'interactive-sigmoid-lab') {
      return 'sigmoid';
    }

    if (kind === 'interactive-relu-lab') {
      return 'relu';
    }

    if (kind === 'interactive-exponential-lab') {
      return 'exponential';
    }

    if (kind === 'interactive-logarithmic-lab') {
      return 'logarithmic';
    }

    return undefined;
  }

  function getStatisticsVisualType(kind: string | undefined): StatisticsVisualType | undefined {
    if (kind === 'visual-histogram') {
      return 'histogram';
    }

    if (kind === 'visual-skewness-outliers') {
      return 'skewness-outliers';
    }

    if (kind === 'visual-normal-distribution') {
      return 'normal';
    }

    if (kind === 'visual-center-summary') {
      return 'center';
    }

    if (kind === 'visual-boxplot') {
      return 'boxplot';
    }

    if (kind === 'visual-correlation-patterns') {
      return 'correlation';
    }

    if (kind === 'visual-random-variables') {
      return 'random-variables';
    }

    if (kind === 'visual-distribution-family') {
      return 'distribution-family';
    }

    if (kind === 'visual-venn') {
      return 'venn';
    }

    return undefined;
  }

  function isCorrectAnswer(check: KnowledgeCheckData | undefined, answer: string | undefined) {
    return Boolean(check && typeof answer === 'string' && answer === getCorrectOption(check));
  }

  function randomizeQuizOptions() {
    shuffledOptionsByQuestion = buildShuffledOptionSets(checks);
  }

  function resetQuestionTimer() {
    questionStartedAt = Date.now();

    if (currentCheck && !quizComplete) {
      logActivity('lesson_quiz_question_viewed', {
        question: quizIndex + 1,
      });
    }
  }

  function setActive(index: number, shouldScroll = true) {
    clearAutoQuestionAdvance();
    const nextIndex = Math.max(0, Math.min(index, pages.length));
    const previousIndex = activeIndex;
    const previousPage = activePage;

    if (previousPage && nextIndex !== previousIndex && !isQuiz) {
      logActivity('lesson_chapter_left', {
        chapter: previousIndex + 1,
        title: previousPage.title,
        kind: previousPage.kind,
        timeSpentMs: Date.now() - chapterStartedAt,
        nextChapter: nextIndex < pages.length ? nextIndex + 1 : 'quiz',
        skippedForward: nextIndex > previousIndex + 1,
      });
    }

    runContentTransition(() => {
      activeIndex = nextIndex;
      chapterStartedAt = Date.now();
      pageElements.forEach((element, pageIndex) => {
        element.hidden = activeIndex !== pageIndex;
        element.dataset.active = activeIndex === pageIndex ? 'true' : 'false';
      });

      if (activeIndex === pages.length) {
        resetQuestionTimer();
      } else if (activePage && nextIndex !== previousIndex) {
        logActivity('lesson_chapter_opened', {
          chapter: activeIndex + 1,
          title: activePage.title,
          kind: activePage.kind,
        });
      }

      refreshGuidedReading();

      if (shouldScroll) {
        contentElement?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, nextIndex !== activeIndex);
  }

  function isMarkerContainer(node: ChildNode | null) {
    if (!(node instanceof HTMLElement)) {
      return false;
    }

    if (node.tagName.toLowerCase() === 'anibas-page') {
      return true;
    }

    return (
      node.tagName.toLowerCase() === 'p' &&
      node.querySelector('anibas-page') !== null &&
      node.textContent?.trim() === ''
    );
  }

  function getMarkerContainer(marker: HTMLElement) {
    const parent = marker.parentElement;

    if (
      parent?.tagName.toLowerCase() === 'p' &&
      parent.querySelector('anibas-page') === marker &&
      parent.textContent?.trim() === ''
    ) {
      return parent;
    }

    return marker;
  }

  function normalizeContentText(value: string | null | undefined) {
    return (value ?? '').replace(/\s+/g, ' ').trim().toLowerCase();
  }

  function normalizeMathText(value: string | null | undefined) {
    return (value ?? '').replace(/\s+/g, ' ').trim();
  }

  function getTextBlocks(page: HTMLElement) {
    return Array.from(page.querySelectorAll<HTMLElement>('p, li')).filter((block) => {
      if (block.classList.contains('relation-row')) {
        return false;
      }

      return Boolean(block.textContent?.trim());
    });
  }

  function matchesExampleCue(text: string) {
    return /(^|[.!?]\s+)(for example|example|examples)\b/i.test(text.trim());
  }

  function matchesTitleDefinitionCue(text: string, title: string) {
    const normalizedText = normalizeContentText(text);
    const normalizedTitle = normalizeContentText(title).replace(/[:?.!]+$/, '');
    const definitionWords = [
      ' is ',
      ' are ',
      ' means ',
      ' measures ',
      ' describes ',
      ' tells ',
      ' represents ',
      ' converts ',
      ' gives ',
      ' uses ',
    ];

    if (!normalizedText) {
      return false;
    }

    return Boolean(
      normalizedTitle &&
        definitionWords.some((word) => normalizedText.startsWith(`${normalizedTitle}${word}`)),
    );
  }

  function matchesGeneralDefinitionCue(text: string) {
    const normalizedText = normalizeContentText(text);
    const definitionWords = [
      ' is ',
      ' are ',
      ' means ',
      ' measures ',
      ' describes ',
      ' tells ',
      ' represents ',
      ' converts ',
      ' gives ',
      ' uses ',
    ];

    if (!normalizedText) {
      return false;
    }

    return definitionWords.some((word) => normalizedText.includes(word));
  }

  function annotateExamples(page: HTMLElement) {
    getTextBlocks(page).forEach((block) => {
      if (matchesExampleCue(block.textContent ?? '')) {
        block.classList.add('example-highlight');
      }
    });
  }

  function annotateDefinition(page: HTMLElement, title: string) {
    if (page.dataset.kind !== 'definition') {
      return;
    }

    const blocks = getTextBlocks(page);
    const definitionBlock =
      blocks.find((block) => matchesTitleDefinitionCue(block.textContent ?? '', title)) ??
      blocks.find((block) => matchesGeneralDefinitionCue(block.textContent ?? '')) ??
      blocks[0];

    definitionBlock?.classList.add('definition-highlight');
  }

  function annotateLessonPages(elements: HTMLElement[], pageInfo: PageMeta[]) {
    elements.forEach((page, index) => {
      annotateExamples(page);
      annotateDefinition(page, pageInfo[index]?.title ?? lessonTitle);
    });
  }

  function appendMathChildren(source: Element, target: HTMLElement) {
    source.childNodes.forEach((child) => {
      const rendered = renderMathNode(child);
      if (rendered) {
        target.append(rendered);
      }
    });
  }

  function createMathContainer(className: string, source: Element) {
    const container = document.createElement('span');
    container.className = className;
    appendMathChildren(source, container);
    return container;
  }

  function createToken(source: Element, tagName: string) {
    const token = document.createElement('span');
    token.className = `math-token math-token--${tagName}`;
    token.textContent = normalizeMathText(source.textContent);
    return token;
  }

  function createScript(source: Element, kind: 'sub' | 'sup' | 'subsup') {
    const container = document.createElement('span');
    container.className = `math-script math-script--${kind}`;
    const parts = Array.from(source.children);
    const labels = kind === 'subsup' ? ['base', 'sub', 'sup'] : ['base', kind];

    parts.forEach((part, index) => {
      const slot = document.createElement('span');
      slot.className = `math-script__${labels[index] ?? 'extra'}`;
      appendMathChildren(part, slot);
      container.append(slot);
    });

    return container;
  }

  function createFraction(source: Element) {
    const fraction = document.createElement('span');
    fraction.className = 'math-frac';
    const [numeratorSource, denominatorSource] = Array.from(source.children);
    const numerator = document.createElement('span');
    const denominator = document.createElement('span');
    numerator.className = 'math-frac__top';
    denominator.className = 'math-frac__bottom';

    if (numeratorSource) {
      appendMathChildren(numeratorSource, numerator);
    }

    if (denominatorSource) {
      appendMathChildren(denominatorSource, denominator);
    }

    fraction.append(numerator, denominator);
    return fraction;
  }

  function createOverUnder(source: Element, kind: 'over' | 'under' | 'underover') {
    const container = document.createElement('span');
    container.className = `math-over-under math-over-under--${kind}`;
    const parts = Array.from(source.children);
    const base = document.createElement('span');
    const under = document.createElement('span');
    const over = document.createElement('span');
    base.className = 'math-over-under__base';
    under.className = 'math-over-under__under';
    over.className = 'math-over-under__over';

    if (parts[0]) {
      appendMathChildren(parts[0], base);
    }

    if (kind === 'over' && parts[1]) {
      appendMathChildren(parts[1], over);
    } else if (kind === 'under' && parts[1]) {
      appendMathChildren(parts[1], under);
    } else if (kind === 'underover') {
      if (parts[1]) {
        appendMathChildren(parts[1], under);
      }
      if (parts[2]) {
        appendMathChildren(parts[2], over);
      }
    }

    container.append(over, base, under);
    return container;
  }

  function createSqrt(source: Element) {
    const container = document.createElement('span');
    container.className = 'math-sqrt';
    appendMathChildren(source, container);
    return container;
  }

  function createTable(source: Element) {
    const table = document.createElement('span');
    table.className = 'math-table';
    appendMathChildren(source, table);
    return table;
  }

  function renderMathNode(node: Node): Node | undefined {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.textContent?.replace(/\s+/g, ' ').trim();
      return text ? document.createTextNode(text) : undefined;
    }

    if (!(node instanceof Element)) {
      return undefined;
    }

    const tagName = node.localName.toLowerCase();

    if (['mi', 'mn', 'mo', 'mtext'].includes(tagName)) {
      return createToken(node, tagName);
    }

    if (tagName === 'mrow') {
      return createMathContainer('math-row', node);
    }

    if (tagName === 'msub') {
      return createScript(node, 'sub');
    }

    if (tagName === 'msup') {
      return createScript(node, 'sup');
    }

    if (tagName === 'msubsup') {
      return createScript(node, 'subsup');
    }

    if (tagName === 'mfrac') {
      return createFraction(node);
    }

    if (tagName === 'mover') {
      return createOverUnder(node, 'over');
    }

    if (tagName === 'munder') {
      return createOverUnder(node, 'under');
    }

    if (tagName === 'munderover') {
      return createOverUnder(node, 'underover');
    }

    if (tagName === 'msqrt') {
      return createSqrt(node);
    }

    if (tagName === 'mtable') {
      return createTable(node);
    }

    if (tagName === 'mtr') {
      return createMathContainer('math-table__row', node);
    }

    if (tagName === 'mtd') {
      return createMathContainer('math-table__cell', node);
    }

    if (tagName === 'mspace') {
      const space = document.createElement('span');
      space.className = 'math-space';
      return space;
    }

    return createMathContainer('math-row', node);
  }

  function createMathFallback(math: Element) {
    const isBlock = math.getAttribute('display') === 'block';
    const fallback = document.createElement(isBlock ? 'div' : 'span');
    fallback.className = isBlock ? 'math-fallback math-fallback--block' : 'math-fallback';
    fallback.setAttribute('role', 'math');

    const label = math.getAttribute('aria-label');
    if (label) {
      fallback.setAttribute('aria-label', label);
    }

    appendMathChildren(math, fallback);
    return fallback;
  }

  function enhanceMathFallback(root: HTMLElement) {
    root.querySelectorAll('math').forEach((math) => {
      math.replaceWith(createMathFallback(math));
    });
  }

  function buildPages() {
    const markers = Array.from(contentElement.querySelectorAll('anibas-page')) as HTMLElement[];

    if (markers.length === 0) {
      const fallbackPage = document.createElement('section');
      fallbackPage.className = 'lesson-chapter-page';
      fallbackPage.dataset.kind = 'info';
      while (contentElement.firstChild) {
        fallbackPage.appendChild(contentElement.firstChild);
      }
      contentElement.appendChild(fallbackPage);
      annotateLessonPages([fallbackPage], [{ title: lessonTitle, kind: 'info' }]);
      enhanceMathFallback(fallbackPage);
      pageElements = [fallbackPage];
      pages = [{ title: lessonTitle, kind: 'info' }];
      setActive(0, false);
      return;
    }

    const nextPages: PageMeta[] = [];
    const nextPageElements: HTMLElement[] = [];

    markers.forEach((marker, index) => {
      const page = document.createElement('section');
      const kind = marker.getAttribute('kind') ?? 'info';
      page.className = 'lesson-chapter-page';
      page.dataset.pageIndex = String(index);
      page.dataset.kind = kind;
      const markerContainer = getMarkerContainer(marker);

      let currentNode = markerContainer.nextSibling;
      while (currentNode && !isMarkerContainer(currentNode)) {
        const nodeToMove = currentNode;
        currentNode = currentNode.nextSibling;
        page.appendChild(nodeToMove);
      }

      markerContainer.replaceWith(page);
      nextPageElements.push(page);
      nextPages.push({
        title: marker.getAttribute('title') ?? `Chapter ${index + 1}`,
        kind,
      });
    });

    annotateLessonPages(nextPageElements, nextPages);
    nextPageElements.forEach(enhanceMathFallback);
    pageElements = nextPageElements;
    pages = nextPages;
    setActive(0, false);
  }

  async function logActivity(eventType: string, payload: Record<string, unknown> = {}) {
    await fetch('/api/activity', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ eventType, lessonId, payload }),
    }).catch(() => {});
  }

  async function saveCompletion() {
    saving = true;
    savedResult = 'Progress saved locally.';
    setLocalLessonCompletion(lessonId, true);

    try {
      const response = await fetch('/api/progress', {
        method: 'PUT',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          lessonId,
          completed: true,
        }),
      });
      savedResult = response.ok ? 'Progress saved to your account.' : 'Progress saved locally.';
    } catch {
      savedResult = 'Progress saved locally.';
    } finally {
      saving = false;
    }
  }

  async function chooseAnswer(option: string) {
    if (!currentCheck || currentAnswered || quizComplete) {
      return;
    }

    answers = { ...answers, [quizIndex]: option };

    await logActivity('lesson_quiz_answered', {
      question: quizIndex + 1,
      correct: isCorrectAnswer(currentCheck, option),
      timeSpentMs: Date.now() - questionStartedAt,
    });

    scheduleAutoQuestionAdvance();
  }

  async function finishQuiz() {
    const allCorrect = checks.length > 0 && checks.every((check, index) => isCorrectAnswer(check, answers[index]));
    quizComplete = true;

    await logActivity('lesson_quiz_submitted', {
      passed: allCorrect,
      score,
      total: checks.length,
    });

    if (allCorrect) {
      triggerConfetti();
      await saveCompletion();
      startNextLessonCountdown();
    }
  }

  async function nextQuizStep() {
    clearAutoQuestionAdvance();

    if (!currentAnswered) {
      return;
    }

    if (quizIndex < checks.length - 1) {
      runContentTransition(() => {
        quizIndex += 1;
        resetQuestionTimer();
      });
      return;
    }

    runContentTransition(() => {
      finishQuiz();
    });
  }

  function goBack() {
    clearAutoQuestionAdvance();

    if (isQuiz && !quizComplete && quizIndex > 0) {
      runContentTransition(() => {
        quizIndex -= 1;
        resetQuestionTimer();
      });
      return;
    }

    if (isQuiz) {
      setActive(pages.length - 1);
      return;
    }

    setActive(activeIndex - 1);
  }

  function restartChapter() {
    clearNextLessonCountdown();
    clearAutoQuestionAdvance();
    clearConfetti();
    const firstWrong = wrongChecks[0];
    const chapterIndex = Math.max(0, (firstWrong?.chapterOrder ?? 1) - 1);
    randomizeQuizOptions();
    answers = {};
    quizIndex = 0;
    questionStartedAt = Date.now();
    quizComplete = false;
    savedResult = '';
    setActive(chapterIndex);
  }

  function restartQuiz() {
    clearNextLessonCountdown();
    clearAutoQuestionAdvance();
    clearConfetti();
    randomizeQuizOptions();
    answers = {};
    quizIndex = 0;
    questionStartedAt = Date.now();
    quizComplete = false;
    savedResult = '';
    setActive(pages.length);
  }

  function restartLesson() {
    clearNextLessonCountdown();
    clearAutoQuestionAdvance();
    clearConfetti();
    randomizeQuizOptions();
    answers = {};
    quizIndex = 0;
    questionStartedAt = Date.now();
    quizComplete = false;
    savedResult = '';
    setActive(0);
  }

  onMount(() => {
    randomizeQuizOptions();
    buildPages();
  });

  onDestroy(() => {
    stopGuidedReading();
    clearAutoQuestionAdvance();
    clearContentTransition();
    clearNextLessonCountdown();
    clearConfetti();
  });

  function clearContentTransition() {
    if (contentTransitionTimeoutId) {
      window.clearTimeout(contentTransitionTimeoutId);
      contentTransitionTimeoutId = undefined;
    }

    contentTransitioning = false;
  }

  function runContentTransition(action: () => void, shouldAnimate = true) {
    clearContentTransition();

    if (!shouldAnimate || prefersReducedMotion()) {
      action();
      return;
    }

    contentTransitioning = true;
    contentTransitionTimeoutId = window.setTimeout(() => {
      action();
      contentTransitioning = false;
      contentTransitionTimeoutId = undefined;
    }, 170);
  }

  function prefersReducedMotion() {
    return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function getActivePageElement() {
    return pageElements[activeIndex];
  }

  function prepareGuidedReadingPage(page: HTMLElement) {
    if (page.dataset.flowPrepared === 'true') {
      return;
    }

    const walker = document.createTreeWalker(page, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentNode instanceof HTMLElement ? node.parentNode : null;

        if (!parent || !node.textContent?.trim()) {
          return NodeFilter.FILTER_REJECT;
        }

        if (parent.closest('math, .math-fallback, svg, code, pre, script, style, button')) {
          return NodeFilter.FILTER_REJECT;
        }

        return NodeFilter.FILTER_ACCEPT;
      },
    });
    const textNodes: Text[] = [];

    while (walker.nextNode()) {
      textNodes.push(walker.currentNode as Text);
    }

    textNodes.forEach((textNode) => {
      const fragment = document.createDocumentFragment();
      const parts = textNode.textContent?.match(/\s+|\S+/g) ?? [];

      parts.forEach((part) => {
        if (/^\s+$/.test(part)) {
          fragment.append(document.createTextNode(part));
          return;
        }

        const word = document.createElement('span');
        word.className = 'flow-word';
        word.dataset.flowWord = 'true';
        word.textContent = part;
        fragment.append(word);
      });

      textNode.replaceWith(fragment);
    });

    page.dataset.flowPrepared = 'true';
  }

  function getGuidedReadingTokens() {
    const page = getActivePageElement();

    if (!page) {
      return [];
    }

    prepareGuidedReadingPage(page);
    return Array.from(page.querySelectorAll<HTMLElement>('[data-flow-word="true"]'));
  }

  function revealAllGuidedWords() {
    getGuidedReadingTokens().forEach((token) => token.classList.add('is-visible'));
  }

  function resetGuidedReadingWords() {
    const tokens = getGuidedReadingTokens();
    guidedReadingTokenIndex = 0;
    guidedReadingTokenCount = tokens.length;
    tokens.forEach((token) => token.classList.remove('is-visible'));
  }

  function stopGuidedReading() {
    if (guidedReadingTimerId) {
      window.clearInterval(guidedReadingTimerId);
      guidedReadingTimerId = undefined;
    }

    guidedReadingPlaying = false;
  }

  function playGuidedReading() {
    if (!guidedReadingEnabled || prefersReducedMotion()) {
      revealAllGuidedWords();
      guidedReadingPlaying = false;
      return;
    }

    stopGuidedReading();
    guidedReadingPlaying = true;
    guidedReadingTimerId = window.setInterval(() => {
      const tokens = getGuidedReadingTokens();

      if (guidedReadingTokenIndex >= tokens.length) {
        stopGuidedReading();
        return;
      }

      tokens[guidedReadingTokenIndex]?.classList.add('is-visible');
      guidedReadingTokenIndex += 1;
    }, 250);
  }

  function refreshGuidedReading() {
    if (!guidedReadingEnabled) {
      revealAllGuidedWords();
      return;
    }

    stopGuidedReading();
    resetGuidedReadingWords();
    playGuidedReading();
  }

  function toggleGuidedReading() {
    guidedReadingEnabled = !guidedReadingEnabled;

    if (guidedReadingEnabled) {
      refreshGuidedReading();
      logActivity('guided_reading_enabled', { wordsPerSecond: 4 });
      return;
    }

    stopGuidedReading();
    revealAllGuidedWords();
    logActivity('guided_reading_disabled');
  }

  function toggleGuidedPlayback() {
    if (!guidedReadingEnabled) {
      return;
    }

    if (guidedReadingPlaying) {
      stopGuidedReading();
      return;
    }

    playGuidedReading();
  }

  function showFullGuidedText() {
    stopGuidedReading();
    revealAllGuidedWords();
    guidedReadingTokenIndex = guidedReadingTokenCount;
  }

  function clearAutoQuestionAdvance() {
    if (autoQuestionTimeoutId) {
      window.clearTimeout(autoQuestionTimeoutId);
      autoQuestionTimeoutId = undefined;
    }

    if (autoQuestionIntervalId) {
      window.clearInterval(autoQuestionIntervalId);
      autoQuestionIntervalId = undefined;
    }

    autoQuestionRemainingMs = autoQuestionDelayMs;
  }

  function scheduleAutoQuestionAdvance() {
    if (typeof window === 'undefined') {
      return;
    }

    clearAutoQuestionAdvance();
    autoQuestionRemainingMs = autoQuestionDelayMs;
    const startedAt = Date.now();

    autoQuestionIntervalId = window.setInterval(() => {
      autoQuestionRemainingMs = Math.max(0, autoQuestionDelayMs - (Date.now() - startedAt));
    }, 100);

    autoQuestionTimeoutId = window.setTimeout(() => {
      autoQuestionTimeoutId = undefined;
      if (autoQuestionIntervalId) {
        window.clearInterval(autoQuestionIntervalId);
        autoQuestionIntervalId = undefined;
      }
      autoQuestionRemainingMs = 0;
      nextQuizStep();
    }, autoQuestionDelayMs);
  }

  function cancelAutoQuestionAdvance() {
    clearAutoQuestionAdvance();
    logActivity('lesson_quiz_auto_next_cancelled', {
      question: quizIndex + 1,
    });
  }

  function clearNextLessonCountdown() {
    if (nextLessonIntervalId) {
      window.clearInterval(nextLessonIntervalId);
      nextLessonIntervalId = undefined;
    }

    if (nextLessonTimeoutId) {
      window.clearTimeout(nextLessonTimeoutId);
      nextLessonTimeoutId = undefined;
    }

    nextLessonCountdownActive = false;
  }

  function clearConfetti() {
    if (confettiTimeoutId) {
      window.clearTimeout(confettiTimeoutId);
      confettiTimeoutId = undefined;
    }

    showConfetti = false;
  }

  function triggerConfetti() {
    if (typeof window === 'undefined') {
      return;
    }

    clearConfetti();
    confettiRunId += 1;
    showConfetti = true;
    confettiTimeoutId = window.setTimeout(() => {
      showConfetti = false;
      confettiTimeoutId = undefined;
    }, confettiVisibleMs);
  }

  function startNextLessonCountdown() {
    if (!nextLessonUrl || typeof window === 'undefined') {
      return;
    }

    clearNextLessonCountdown();
    nextLessonCountdownActive = true;
    nextLessonRemainingMs = nextLessonDelayMs;
    const startedAt = Date.now();

    nextLessonIntervalId = window.setInterval(() => {
      nextLessonRemainingMs = Math.max(0, nextLessonDelayMs - (Date.now() - startedAt));
    }, 100);

    nextLessonTimeoutId = window.setTimeout(() => {
      clearNextLessonCountdown();
      logActivity('next_lesson_auto_started', { nextLessonUrl, nextLessonTitle });
      window.location.assign(nextLessonUrl);
    }, nextLessonDelayMs);
  }

  function cancelNextLessonCountdown() {
    clearNextLessonCountdown();
    logActivity('next_lesson_auto_start_cancelled', { nextLessonUrl, nextLessonTitle });
  }
</script>

<section
  class:guided-reading-active={guidedReadingEnabled}
  class:is-transitioning={contentTransitioning}
  class="lesson-pager"
  aria-label={`${lessonTitle} lesson chapters`}
>
  <header class="lesson-pager__header">
    <div>
      <p class="eyebrow">{progressLabel}</p>
      <h2>
        {isQuiz
          ? quizComplete
            ? 'Your result'
            : ''
          : activePage?.title ?? lessonTitle}
        {#if isQuiz && !quizComplete}
          {@html currentCheck?.question ?? 'Final check'}
        {/if}
      </h2>
    </div>
    <div class="chapter-dots" aria-label="Chapter progress">
      {#each pages as page, index}
        <button
          type="button"
          class:active={activeIndex === index}
          aria-label={`Open ${page.title}`}
          onclick={() => setActive(index)}
        ></button>
      {/each}
      {#if checks.length > 0}
        <button
          type="button"
          class:active={isQuiz}
          aria-label="Open final check"
          onclick={() => setActive(pages.length)}
        ></button>
      {/if}
    </div>
  </header>

  <div class="lesson-progress" aria-label={`${progressPercent}% complete`}>
    <span style={`width: ${progressPercent}%`}></span>
  </div>

  {#if !isQuiz && activePage}
    <div class="chapter-kind">
      {#if getIconName(activePage.kind) === 'interactive'}
        <Lightbulb size={18} />
        <span>Interactive</span>
      {:else if getIconName(activePage.kind) === 'definition'}
        <BookOpen size={18} />
        <span>Definition</span>
      {:else if getIconName(activePage.kind) === 'example'}
        <HelpCircle size={18} />
        <span>Example</span>
      {:else if getIconName(activePage.kind) === 'image'}
        <Image size={18} />
        <span>Visual</span>
      {:else}
        <Info size={18} />
        <span>Info</span>
      {/if}
    </div>

    <div class:enabled={guidedReadingEnabled} class="guided-reading-controls" aria-label="Guided reading controls">
      <button type="button" onclick={toggleGuidedReading}>
        {#if guidedReadingEnabled}
          <CheckCircle2 size={17} />
          Flow reading on
        {:else}
          <PlayCircle size={17} />
          Flow reading
        {/if}
      </button>
      {#if guidedReadingEnabled}
        <button type="button" onclick={toggleGuidedPlayback}>
          {#if guidedReadingPlaying}
            <PauseCircle size={17} />
            Pause
          {:else}
            <PlayCircle size={17} />
            Play
          {/if}
        </button>
        <button type="button" onclick={showFullGuidedText}>Show full text</button>
        <span>4 words/sec</span>
      {/if}
    </div>
  {/if}

  <div bind:this={contentElement} class:hidden={isQuiz} class="lesson-pager__body">
    <slot />
  </div>

  {#if !isQuiz && activePage?.kind === 'interactive-line-lab'}
    <LineExplorer />
  {/if}

  {#if !isQuiz && activePage?.kind === 'interactive-quadratic-lab'}
    <QuadraticExplorer />
  {/if}

  {#if !isQuiz && functionLabType}
    <FunctionExplorer type={functionLabType} />
  {/if}

  {#if !isQuiz && statisticsVisualType}
    <StatisticsVisual type={statisticsVisualType} />
  {/if}

  {#if isQuiz && !quizComplete && currentCheck}
    {#key quizIndex}
      <section class="lesson-quiz" aria-labelledby="lesson-quiz-heading">
        <div>
          <p class="eyebrow">{lessonTitle}</p>
          <h2 id="lesson-quiz-heading">Question {quizIndex + 1}</h2>
          <p>Pick an answer to reveal feedback instantly. Next question starts automatically.</p>
        </div>

        <fieldset class="quiz-question single">
          <legend>{@html currentCheck.question}</legend>
          {#each currentOptions as option}
            <button
              type="button"
              class:chosen={currentAnswer === option}
              class:correct={currentAnswered && isCorrectAnswer(currentCheck, option)}
              class:incorrect={currentAnswered && currentAnswer === option && !isCorrectAnswer(currentCheck, option)}
              disabled={currentAnswered}
              onclick={() => chooseAnswer(option)}
            >
              <span>{@html option}</span>
            </button>
          {/each}
          {#if currentAnswered}
            <p class:correct-feedback={isCorrectAnswer(currentCheck, currentAnswer)} class="check-feedback">
              {@html currentCheck.explanation}
            </p>
          {/if}
        </fieldset>
      </section>
    {/key}
  {/if}

  {#if isQuiz && quizComplete}
    <section class="lesson-quiz result-screen" aria-labelledby="lesson-score-heading">
      {#if showConfetti}
        {#key confettiRunId}
          <ConfettiBurst active={true} />
        {/key}
      {/if}

      <div class:pass={passed} class:retry={!passed} class="score-card">
        <p class="eyebrow">{passed ? 'Mastered' : 'Keep going'}</p>
        <h2 id="lesson-score-heading">{score}/{checks.length} correct</h2>
        <div class="score-meter" aria-label={`${score} out of ${checks.length} correct`}>
          <span style={`width: ${(score / checks.length) * 100}%`}></span>
        </div>

        {#if passed}
          <div class="quiz-result pass">
            <CheckCircle2 size={24} />
            <div>
              <strong>Perfect run. Lesson complete.</strong>
              <p>{savedResult || 'The line model is now in your toolkit.'}</p>
            </div>
          </div>
        {:else}
          <div class="quiz-result retry">
            <XCircle size={24} />
            <div>
              <strong>You are close. Review the chapter that tripped you up.</strong>
              <p>{wrongChecks.length} answer{wrongChecks.length === 1 ? '' : 's'} need another look.</p>
            </div>
          </div>
        {/if}
      </div>
    </section>
  {/if}

  {#if saving}
    <p class="saving-note">Saving your win...</p>
  {/if}

  {#if isQuiz && !quizComplete && currentAnswered}
    <p class="score-preview">
      Current score: {score}/{Object.keys(answers).length}
    </p>
  {/if}

  {#if isQuiz && !quizComplete && !currentAnswered}
    <p class="score-preview">Choose an answer to keep your streak moving.</p>
  {/if}

  {#if isQuiz && checks.length === 0}
    <section class="lesson-quiz">
      <p>No questions are configured for this lesson yet.</p>
    </section>
  {/if}

  {#if isQuiz && quizComplete && passed}
    <div class="achievement-ribbon">
      <CheckCircle2 size={18} />
      <span>Chapter badge earned</span>
    </div>
  {/if}

  {#if nextLessonCountdownActive}
    <aside
      class="next-lesson-toast"
      role="status"
      aria-live="polite"
      style={`--next-progress: ${nextLessonProgressPercent}%; --next-progress-deg: ${nextLessonProgressPercent * 3.6}deg;`}
    >
      <div class="next-lesson-toast__copy">
        <p class="eyebrow">Starting next</p>
        <strong>{nextLessonTitle || 'Next lesson'}</strong>
      </div>
      <div class="next-lesson-toast__timer" aria-label={`${nextLessonCountdownSeconds} seconds remaining`}>
        <span>{nextLessonCountdownSeconds}</span>
      </div>
      <button type="button" onclick={cancelNextLessonCountdown}>Stay here</button>
      <div class="next-lesson-toast__progress" aria-hidden="true">
        <span></span>
      </div>
    </aside>
  {/if}

  {#if isQuiz && quizComplete && !passed}
    <div class="achievement-ribbon retry">
      <RotateCcw size={18} />
      <span>Review loop unlocked</span>
    </div>
  {/if}

  {#if isQuiz && !quizComplete && currentAnswered}
    <div class:good={isCorrectAnswer(currentCheck, currentAnswer)} class="answer-toast">
      {#if isCorrectAnswer(currentCheck, currentAnswer)}
        <CheckCircle2 size={18} />
        Correct. Nice move.
      {:else}
        <XCircle size={18} />
        Not quite. The explanation above has the fix.
      {/if}
    </div>
  {/if}

  <footer class="lesson-pager__footer">
    <button type="button" disabled={!isQuiz && activeIndex === 0} onclick={goBack}>
      <ArrowLeft size={18} />
      Back
    </button>

    {#if isQuiz}
      {#if quizComplete && !passed}
        <button type="button" onclick={restartChapter}>
          <RotateCcw size={18} />
          Restart current chapter
        </button>
        <button type="button" onclick={restartQuiz}>
          Try questions again
          <ArrowRight size={18} />
        </button>
      {:else if quizComplete && passed}
        <button type="button" onclick={restartLesson}>
          <RotateCcw size={18} />
          Restart lesson
        </button>
      {:else if autoQuestionAdvanceActive}
        <button
          type="button"
          class="auto-next-cancel"
          style={`--auto-progress: ${autoQuestionProgressPercent}%`}
          aria-label={`Cancel automatic next question. ${autoQuestionCountdownSeconds} seconds remaining.`}
          onclick={cancelAutoQuestionAdvance}
        >
          <span class="auto-next-cancel__label">Auto start next</span>
          <span class="auto-next-cancel__cancel">Cancel ({autoQuestionCountdownSeconds})</span>
        </button>
      {:else}
        <button
          type="button"
          class="primary-action"
          disabled={!currentAnswered || saving || contentTransitioning}
          onclick={nextQuizStep}
        >
          {quizIndex === checks.length - 1 ? 'Show score' : 'Next question'}
          <ArrowRight size={18} />
        </button>
      {/if}
    {:else}
      <button type="button" class="primary-action" onclick={() => setActive(activeIndex + 1)}>
        {activeIndex === pages.length - 1 ? 'Final check' : 'Next'}
        <ArrowRight size={18} />
      </button>
    {/if}
  </footer>
</section>
