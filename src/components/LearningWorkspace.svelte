<script lang="ts">
  import {
    BookOpen,
    CheckCircle2,
    ChevronRight,
    Clock3,
    LogOut,
    Network,
    PlayCircle,
    RotateCcw,
    ShieldCheck,
    Sparkles,
    Trophy,
  } from 'lucide-svelte';
  import { onDestroy, onMount } from 'svelte';
  import ConfirmDialog from '@/components/ConfirmDialog.svelte';
  import {
    createInitialProgress,
    getCourseProgress,
    getNextLesson,
    progressStorageKey,
    toggleLessonCompletion,
    type LearnerProgress,
  } from '@/lib/progress';
  import { syncLocalProgressToAccount } from '@/lib/local-progress';
  import type { AuthUser } from '@/types/auth';
  import type { CourseView, LessonSummary } from '@/types/learning';

  export let catalog: CourseView[] = [];
  export let currentCourseId = catalog[0]?.id ?? '';

  let activeCourseId = currentCourseId || catalog[0]?.id || '';
  let activeLessonId = catalog.find((course) => course.id === activeCourseId)?.lessons[0]?.id ?? '';
  let hydrated = false;
  let progress: LearnerProgress = createInitialProgress(catalog);
  let user: AuthUser | null = null;
  let activityConsent = false;
  let syncMessage = 'Local progress';
  let previewLessonId = activeLessonId;
  let resetDialogOpen = false;
  let resetSuccessVisible = false;
  let resetSuccessMessage = 'Progress reset. You are back at lesson one.';
  let resetSuccessTimer: ReturnType<typeof setTimeout> | undefined;
  let activeModuleTitle =
    catalog.find((course) => course.id === activeCourseId)?.lessons[0]?.module ??
    catalog.find((course) => course.id === activeCourseId)?.modules[0]?.title ??
    '';

  $: activeCourse = catalog.find((course) => course.id === activeCourseId) ?? catalog[0];
  $: activeLessons = activeCourse?.lessons ?? [];
  $: if (activeCourse && !activeLessons.some((lesson) => lesson.id === activeLessonId)) {
    activeLessonId = activeLessons[0]?.id ?? '';
  }
  $: activeLesson = activeLessons.find((lesson) => lesson.id === activeLessonId) ?? activeLessons[0];
  $: if (activeCourse && !activeCourse.modules.some((module) => module.title === activeModuleTitle)) {
    activeModuleTitle = activeCourse.lessons[0]?.module ?? activeCourse.modules[0]?.title ?? '';
  }
  $: activeModule = activeCourse?.modules.find((module) => module.title === activeModuleTitle);
  $: activeModuleLessons = activeLessons.filter((lesson) => lesson.module === activeModuleTitle);
  $: if (
    activeModuleLessons.length > 0 &&
    previewLessonId &&
    !activeModuleLessons.some((lesson) => lesson.id === previewLessonId)
  ) {
    previewLessonId = activeLesson?.module === activeModuleTitle
      ? activeLesson.id
      : activeModuleLessons[0]?.id ?? '';
  }
  $: previewLesson = activeModuleLessons.find((lesson) => lesson.id === previewLessonId) ?? activeModuleLessons[0];
  $: courseProgress = activeCourse
    ? getCourseProgress(activeCourse, progress)
    : { completedCount: 0, totalCount: 0, percent: 0 };
  $: nextLesson = activeCourse ? getNextLesson(activeCourse, progress) : undefined;
  $: completedLessonIds = new Set(progress.completedLessonIds);
  $: moduleCompletedCount = activeModuleLessons.filter((lesson) => completedLessonIds.has(lesson.id)).length;
  $: moduleProgressPercent = activeModuleLessons.length > 0
    ? Math.round((moduleCompletedCount / activeModuleLessons.length) * 100)
    : 0;

  onMount(async () => {
    hydrated = true;
    const rawProgress = window.localStorage.getItem(progressStorageKey);

    if (rawProgress) {
      try {
        progress = JSON.parse(rawProgress) as LearnerProgress;
        activeLessonId = progress.activeLessonId ?? activeLessonId;
        activeModuleTitle = getModuleForLesson(activeCourse, activeLessonId);
        previewLessonId = activeLessonId;
      } catch {
        window.localStorage.removeItem(progressStorageKey);
      }
    }

    await loadUser();
    await syncLocalState();
    await loadRemoteProgress();
    await loadRemoteState();
  });

  onDestroy(() => {
    if (resetSuccessTimer) {
      clearTimeout(resetSuccessTimer);
    }
  });

  function persist(nextProgress: LearnerProgress) {
    progress = nextProgress;

    if (hydrated) {
      window.localStorage.setItem(progressStorageKey, JSON.stringify(nextProgress));
    }
  }

  async function loadUser() {
    try {
      const response = await fetch('/api/auth/me');
      const data = await response.json();
      user = data.user;
      activityConsent = user?.activityConsent ?? false;
    } catch {
      user = null;
    }
  }

  async function loadRemoteProgress() {
    if (!user) {
      return;
    }

    try {
      const response = await fetch('/api/progress');

      if (!response.ok) {
        return;
      }

      const data = await response.json();
      const completedLessonIds = data.progress
        .filter((item: { completed: boolean }) => item.completed)
        .map((item: { lessonId: string }) => item.lessonId);

      persist({
        ...progress,
        completedLessonIds: Array.from(new Set([...progress.completedLessonIds, ...completedLessonIds])),
      });
      syncMessage = 'Synced to account';
    } catch {
      syncMessage = 'Local progress';
    }
  }

  async function syncLocalState() {
    if (!user) {
      return;
    }

    try {
      const synced = await syncLocalProgressToAccount(progress);
      syncMessage = synced ? 'Synced to account' : 'Local progress';
    } catch {
      syncMessage = 'Local progress';
    }
  }

  async function loadRemoteState() {
    if (!user) {
      return;
    }

    try {
      const response = await fetch('/api/progress/state');

      if (!response.ok) {
        return;
      }

      const data = await response.json();
      const remoteActiveLessonId = data.state?.activeLessonId;
      const remoteCourse = catalog.find((course) => course.lessons.some((lesson) => lesson.id === remoteActiveLessonId));

      if (typeof remoteActiveLessonId === 'string' && remoteCourse) {
        persist({
          ...progress,
          activeLessonId: remoteActiveLessonId,
          lastOpenedAt: data.state?.lastOpenedAt ?? progress.lastOpenedAt,
        });
        activeCourseId = remoteCourse.id;
        activeLessonId = remoteActiveLessonId;
        activeModuleTitle = getModuleForLesson(remoteCourse, activeLessonId);
        previewLessonId = activeLessonId;
      }
    } catch {
      syncMessage = 'Local progress';
    }
  }

  async function saveRemoteProgress(lessonId: string, completed: boolean) {
    if (!user) {
      return;
    }

    try {
      const response = await fetch('/api/progress', {
        method: 'PUT',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ lessonId, completed }),
      });

      syncMessage = response.ok ? 'Synced to account' : 'Local progress';
    } catch {
      syncMessage = 'Local progress';
    }
  }

  function saveRemoteState(lessonId: string) {
    if (!user || !lessonId) {
      return;
    }

    fetch('/api/progress/state', {
      method: 'PUT',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        activeLessonId: lessonId,
        lastOpenedAt: new Date().toISOString(),
      }),
      keepalive: true,
    }).catch(() => {});
  }

  async function logActivity(eventType: string, lesson?: LessonSummary) {
    await fetch('/api/activity', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        eventType,
        lessonId: lesson?.id,
        payload: {
          courseId: activeCourse?.id,
          lessonTitle: lesson?.title,
        },
      }),
    }).catch(() => {});
  }

  function getModuleForLesson(course: CourseView | undefined, lessonId: string) {
    return (
      course?.lessons.find((lesson) => lesson.id === lessonId)?.module ??
      course?.lessons[0]?.module ??
      course?.modules[0]?.title ??
      ''
    );
  }

  function switchCourse(courseId: string) {
    activeCourseId = courseId;
    const course = catalog.find((item) => item.id === courseId);
    const firstOpenLesson = course ? getNextLesson(course, progress) : undefined;
    activeLessonId = firstOpenLesson?.id ?? course?.lessons[0]?.id ?? '';
    activeModuleTitle = firstOpenLesson?.module ?? getModuleForLesson(course, activeLessonId);
    previewLessonId = activeLessonId;
    saveRemoteState(activeLessonId);
  }

  function switchModule(moduleTitle: string) {
    activeModuleTitle = moduleTitle;
    const firstModuleLesson = activeLessons.find((lesson) => lesson.module === moduleTitle);

    if (firstModuleLesson) {
      activeLessonId = firstModuleLesson.id;
      previewLessonId = firstModuleLesson.id;
      persist({
        ...progress,
        activeLessonId: firstModuleLesson.id,
        lastOpenedAt: new Date().toISOString(),
      });
      saveRemoteState(firstModuleLesson.id);
      logActivity('module_selected', firstModuleLesson);
      return;
    }

    previewLessonId = '';
  }

  function selectLesson(lesson: LessonSummary) {
    activeLessonId = lesson.id;
    activeModuleTitle = lesson.module;
    persist({
      ...progress,
      activeLessonId: lesson.id,
      lastOpenedAt: new Date().toISOString(),
    });
    saveRemoteState(lesson.id);
    logActivity('lesson_selected', lesson);
  }

  function toggleLessonDetails(lesson: LessonSummary) {
    previewLessonId = previewLessonId === lesson.id ? '' : lesson.id;
  }

  async function toggleLessonComplete(lesson: LessonSummary) {
    const nextCompleted = !completedLessonIds.has(lesson.id);
    persist(toggleLessonCompletion(progress, lesson.id, nextCompleted));
    await saveRemoteProgress(lesson.id, nextCompleted);
    await logActivity(
      nextCompleted ? 'lesson_completed_from_workspace' : 'lesson_uncompleted_from_workspace',
      lesson,
    );
  }

  async function resetProgress() {
    resetDialogOpen = false;
    persist(createInitialProgress(catalog));
    activeLessonId = activeLessons[0]?.id ?? '';
    activeModuleTitle = getModuleForLesson(activeCourse, activeLessonId);
    previewLessonId = activeLessonId;
    let remoteResetFailed = false;

    if (user) {
      try {
        const response = await fetch('/api/progress', { method: 'DELETE' });
        remoteResetFailed = !response.ok;
        syncMessage = response.ok ? 'Synced to account' : 'Local progress';
      } catch {
        remoteResetFailed = true;
        syncMessage = 'Local progress';
      }
    }

    showResetSuccess(
      remoteResetFailed
        ? 'Progress reset locally. Account sync can retry later.'
        : 'Progress reset. You are back at lesson one.',
    );
  }

  function showResetSuccess(message: string) {
    resetSuccessMessage = message;
    resetSuccessVisible = true;

    if (resetSuccessTimer) {
      clearTimeout(resetSuccessTimer);
    }

    resetSuccessTimer = setTimeout(() => {
      resetSuccessVisible = false;
    }, 2800);
  }

  async function toggleConsent() {
    if (!user) {
      return;
    }

    try {
      const response = await fetch('/api/preferences/activity-consent', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ activityConsent }),
      });
      const data = await response.json();

      if (response.ok) {
        user = data.user;
        activityConsent = data.user.activityConsent;
        window.dispatchEvent(new CustomEvent('anibas-consent-updated', {
          detail: { activityConsent },
        }));
      }
    } catch {
      activityConsent = user.activityConsent;
    }
  }

  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' }).catch(() => {});
    user = null;
    activityConsent = false;
    syncMessage = 'Local progress';
    window.dispatchEvent(new CustomEvent('anibas-consent-updated', {
      detail: { activityConsent: false },
    }));
  }
</script>

<div class="learning-shell">
  <aside class="course-rail" aria-label="Course navigation">
    <a class="brand-lockup" href="/" aria-label="Anibas home">
      <img src="/anibas-logo.svg" alt="" width="40" height="40" />
      <span>
        <strong>Anibas</strong>
        <small>Machine learning lab</small>
      </span>
    </a>

    <nav class="course-list" aria-label="Courses">
      {#each catalog as course}
        <button
          type="button"
          class:active={course.id === activeCourseId}
          onclick={() => switchCourse(course.id)}
        >
          <span>{course.title}</span>
          <small>{course.lessons.length} lesson{course.lessons.length === 1 ? '' : 's'}</small>
        </button>
      {/each}
    </nav>

    <section class="account-strip" aria-label="Account sync">
      {#if user}
        <div class="account-strip__person">
          <span><ShieldCheck size={18} /></span>
          <div>
            <strong>{user.name}</strong>
            <small>{syncMessage}</small>
          </div>
          <button type="button" aria-label="Sign out" onclick={logout}>
            <LogOut size={17} />
          </button>
        </div>
        <label class="consent-row compact">
          <input bind:checked={activityConsent} type="checkbox" onchange={toggleConsent} />
          <span>Share activity events</span>
        </label>
      {:else}
        <a class="signin-link" href="/">
          <Sparkles size={17} />
          Sign in to sync
        </a>
      {/if}
    </section>
  </aside>

  {#if activeCourse}
    <main class="learning-main">
      <section class="course-hero" style={`--accent: ${activeCourse.accent.primary}; --accent-2: ${activeCourse.accent.secondary};`}>
        <div class="course-hero__copy">
          <p class="eyebrow">{activeCourse.audience}</p>
          <h1>{activeCourse.title}</h1>
          <p>{activeCourse.description}</p>
        </div>
      </section>

      <section class="workspace-grid" aria-label="Learning workspace">
        <div class="course-sequence">
          <div class="section-heading">
            <span><BookOpen size={18} /> Course path</span>
            <a href={`/learn/${activeCourse.id}/`}>
              Course view
              <ChevronRight size={16} />
            </a>
          </div>

          <div class="course-total-count">
            <strong>{courseProgress.totalCount}</strong>
            <span>Total lessons in this course</span>
          </div>

          <div class="course-module-steps" aria-label="Course modules">
            {#each activeCourse.modules as module, index}
              {@const lessonCount = activeLessons.filter((lesson) => lesson.module === module.title).length}
              {@const completedInModule = activeLessons.filter((lesson) => lesson.module === module.title && completedLessonIds.has(lesson.id)).length}
              {@const moduleIsComplete = lessonCount > 0 && completedInModule === lessonCount}
              <button
                type="button"
                class:active={module.title === activeModuleTitle}
                class:ready={lessonCount > 0}
                class:complete={moduleIsComplete}
                onclick={() => switchModule(module.title)}
              >
                <span class="course-module-steps__step">{index + 1}</span>
                <div>
                  <strong>{module.title}</strong>
                  <small>
                    {lessonCount || 'Planned'} lesson{lessonCount === 1 ? '' : 's'}
                  </small>
                </div>
                {#if moduleIsComplete}
                  <span class="course-module-steps__complete" aria-label={`${module.title} complete`}>
                    <CheckCircle2 size={17} />
                  </span>
                {/if}
              </button>
            {/each}
          </div>
        </div>

        <article class="lesson-focus" aria-label={`${activeModuleTitle} lessons`}>
          <header class="lesson-browser__header">
            <div>
              <p class="eyebrow">{activeCourse.title}</p>
              <h2>{activeModuleTitle}</h2>
              <p>{activeModule?.description ?? 'Choose a unit in the course path to see its lessons.'}</p>
            </div>

            <div class="course-sequence__progress" aria-label={`${moduleProgressPercent}% complete`}>
              <strong>{moduleProgressPercent}%</strong>
              <span>{moduleCompletedCount} of {activeModuleLessons.length} complete</span>
            </div>
          </header>

          <div class="lesson-catalog" aria-label={`${activeModuleTitle} lessons`}>
            {#if activeModuleLessons.length === 0}
              <div class="lesson-empty-state">
                <strong>Lessons are planned for this unit.</strong>
                <p>Pick another unit with lessons, or we can fill this section next.</p>
              </div>
            {/if}

            {#each activeModuleLessons as lesson, index}
              <article
                class="lesson-row"
                class:active={lesson.id === activeLesson?.id}
                class:complete={completedLessonIds.has(lesson.id)}
                class:expanded={previewLessonId === lesson.id}
              >
                <div class="lesson-row__topline">
                  <button
                    type="button"
                    class="lesson-row__summary"
                    aria-expanded={previewLessonId === lesson.id}
                    aria-controls={`lesson-details-${lesson.id}`}
                    onclick={() => toggleLessonDetails(lesson)}
                  >
                    <span class="lesson-row__main">
                      <span class="lesson-status">
                        {#if completedLessonIds.has(lesson.id)}
                          <CheckCircle2 size={18} />
                        {:else}
                          <PlayCircle size={18} />
                        {/if}
                      </span>
                      <span>
                        <small>Lesson {index + 1} · {lesson.durationMinutes} min</small>
                        <span class="lesson-row__title">{lesson.title}</span>
                      </span>
                    </span>
                    <ChevronRight size={17} class="lesson-row__chevron" />
                  </button>

                  <div class="lesson-row__actions">
                    <a href={`/learn/${activeCourse.id}/${lesson.slug}/`} onclick={() => selectLesson(lesson)}>
                      <PlayCircle size={17} />
                      Open
                    </a>
                    <button
                      type="button"
                      class:complete={completedLessonIds.has(lesson.id)}
                      onclick={() => toggleLessonComplete(lesson)}
                    >
                      <CheckCircle2 size={17} />
                      {completedLessonIds.has(lesson.id) ? 'Unmark done' : 'Mark done'}
                    </button>
                  </div>
                </div>

                <div
                  id={`lesson-details-${lesson.id}`}
                  class="lesson-row__details"
                  aria-hidden={previewLessonId !== lesson.id}
                >
                  <p>{lesson.summary}</p>
                  <dl class="lesson-detail-meta">
                    <div>
                      <dt>Level</dt>
                      <dd>{lesson.level}</dd>
                    </div>
                    <div>
                      <dt>Time</dt>
                      <dd>{lesson.durationMinutes} min</dd>
                    </div>
                  </dl>

                  <div class="preview-outcomes" aria-label="Lesson outcomes">
                    {#each lesson.outcomes as outcome}
                      <span>{outcome}</span>
                    {/each}
                  </div>
                </div>
              </article>
            {/each}
          </div>
        </article>

        <aside class="study-panel" aria-label="Study status">
          <div
            class="course-score"
            aria-label={`${courseProgress.percent}% complete`}
            style={`--accent: ${activeCourse.accent.primary}; --progress: ${courseProgress.percent * 3.6}deg`}
          >
            <div class="progress-ring">
              <span>{courseProgress.percent}%</span>
            </div>
            <p>{courseProgress.completedCount} of {courseProgress.totalCount} complete</p>
          </div>

          <div>
            <span class="panel-icon"><Trophy size={18} /></span>
            <h2>Up next</h2>
            <p>{nextLesson?.title ?? 'Course complete'}</p>
          </div>

          <div>
            <span class="panel-icon"><Clock3 size={18} /></span>
            <h2>Timebox</h2>
            <p>{activeCourse.estimatedHours} hour{activeCourse.estimatedHours === 1 ? '' : 's'} total</p>
          </div>

          <div>
            <span class="panel-icon"><Network size={18} /></span>
            <h2>Model idea</h2>
            <p>Inputs become predictions</p>
          </div>

          <button type="button" class="reset-button" onclick={() => (resetDialogOpen = true)}>
            <RotateCcw size={16} />
            Reset progress
          </button>
        </aside>
      </section>

      <section class="module-map" aria-label="ML prerequisite map">
        <div class="section-heading">
          <span><Network size={18} /> Prerequisite map</span>
        </div>
        <div class="module-map__grid">
          {#each activeCourse.modules as module, index}
            <article class:ready={activeLessons.some((lesson) => lesson.module === module.title)}>
              <span>{index + 1}</span>
              <h2>{module.title}</h2>
              <p>{module.description}</p>
              <small>
                {activeLessons.filter((lesson) => lesson.module === module.title).length || 'Planned'} lesson{activeLessons.filter((lesson) => lesson.module === module.title).length === 1 ? '' : 's'}
              </small>
            </article>
          {/each}
        </div>
      </section>
    </main>

    <ConfirmDialog
      open={resetDialogOpen}
      tone="danger"
      title="Reset progress?"
      message="This clears completed lessons and returns you to the beginning of the course. Account progress will also be cleared when you are signed in."
      confirmLabel="Reset progress"
      cancelLabel="Keep progress"
      onCancel={() => (resetDialogOpen = false)}
      onConfirm={resetProgress}
    />

    {#if resetSuccessVisible}
      <div class="workspace-toast" role="status" aria-live="polite">
        <CheckCircle2 size={18} />
        <span>{resetSuccessMessage}</span>
      </div>
    {/if}
  {/if}
</div>
