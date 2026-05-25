<script lang="ts">
  import { CheckCircle2, Clock3 } from 'lucide-svelte';
  import { onDestroy, onMount } from 'svelte';
  import { getLocalLessonCompleted, setLocalLessonCompletion } from '@/lib/local-progress';

  export let lessonId: string;

  const localKey = `anibas:lesson-time:${lessonId}`;
  let seconds = 0;
  let completed = false;
  let savedState = 'Local timer';
  let intervalId: number | undefined;
  let syncId: number | undefined;
  let activeStartedAt: number | undefined;
  let progressListener: ((event: Event) => void) | undefined;

  $: minutes = Math.floor(seconds / 60);
  $: displaySeconds = String(seconds % 60).padStart(2, '0');

  async function logActivity(eventType: string, payload: Record<string, unknown> = {}) {
    await fetch('/api/activity', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ eventType, lessonId, payload }),
    }).catch(() => {});
  }

  async function saveLearnerState() {
    await fetch('/api/progress/state', {
      method: 'PUT',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        activeLessonId: lessonId,
        lastOpenedAt: new Date().toISOString(),
      }),
      keepalive: true,
    }).catch(() => {});
  }

  async function loadProgress() {
    const localSeconds = Number(window.localStorage.getItem(localKey) ?? 0);
    seconds = Number.isFinite(localSeconds) ? localSeconds : 0;
    completed = getLocalLessonCompleted(lessonId);

    try {
      const response = await fetch(`/api/progress?lessonId=${encodeURIComponent(lessonId)}`);

      if (!response.ok) {
        return;
      }

      const data = await response.json();
      const remoteProgress = data.progress?.[0];

      if (remoteProgress) {
        seconds = Math.max(seconds, remoteProgress.timeElapsedSeconds ?? 0);
        completed = remoteProgress.completed === true;
        savedState = 'Saved to account';
      }
    } catch {
      savedState = 'Local timer';
    }
  }

  async function syncProgress(completedOverride?: boolean) {
    if (typeof window === 'undefined') {
      return;
    }

    window.localStorage.setItem(localKey, String(seconds));

    try {
      const body: {
        lessonId: string;
        completed?: boolean;
        timeElapsedSeconds: number;
      } = {
        lessonId,
        timeElapsedSeconds: seconds,
      };

      if (typeof completedOverride === 'boolean') {
        body.completed = completedOverride;
      }

      const response = await fetch('/api/progress', {
        method: 'PUT',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body),
        keepalive: true,
      });

      if (response.ok) {
        const data = await response.json();
        completed = data.progress.completed;
        savedState = 'Saved to account';
      }
    } catch {
      savedState = 'Local timer';
    }
  }

  async function toggleComplete() {
    const nextCompleted = !completed;
    completed = nextCompleted;
    setLocalLessonCompletion(lessonId, nextCompleted);
    await syncProgress(nextCompleted);
    await logActivity(nextCompleted ? 'lesson_completed' : 'lesson_uncompleted', { seconds });
  }

  function isPageActive() {
    return document.visibilityState === 'visible' && document.hasFocus();
  }

  function startActiveTimer() {
    if (!activeStartedAt && isPageActive()) {
      activeStartedAt = Date.now();
      savedState = savedState === 'Timer paused' ? 'Local timer' : savedState;
    }
  }

  function pauseActiveTimer() {
    if (!activeStartedAt) {
      savedState = 'Timer paused';
      return;
    }

    const elapsedSeconds = Math.floor((Date.now() - activeStartedAt) / 1000);

    if (elapsedSeconds > 0) {
      seconds += elapsedSeconds;
    }

    activeStartedAt = undefined;
    savedState = 'Timer paused';
    syncProgress();
  }

  function tickActiveTimer() {
    if (!activeStartedAt) {
      return;
    }

    const elapsedSeconds = Math.floor((Date.now() - activeStartedAt) / 1000);

    if (elapsedSeconds > 0) {
      seconds += elapsedSeconds;
      activeStartedAt += elapsedSeconds * 1000;
    }
  }

  function handleFocusChange() {
    if (isPageActive()) {
      startActiveTimer();
      return;
    }

    pauseActiveTimer();
  }

  onMount(async () => {
    await loadProgress();
    await saveLearnerState();
    await logActivity('lesson_opened');

    progressListener = () => {
      completed = getLocalLessonCompleted(lessonId);
    };
    window.addEventListener('anibas-progress-updated', progressListener);
    document.addEventListener('visibilitychange', handleFocusChange);
    window.addEventListener('focus', handleFocusChange);
    window.addEventListener('blur', handleFocusChange);

    intervalId = window.setInterval(() => {
      tickActiveTimer();
    }, 1000);

    syncId = window.setInterval(() => {
      syncProgress();
      logActivity('time_checkpoint', { seconds });
    }, 15000);

    startActiveTimer();
  });

  onDestroy(() => {
    if (typeof window === 'undefined') {
      return;
    }

    if (intervalId) {
      window.clearInterval(intervalId);
    }

    if (syncId) {
      window.clearInterval(syncId);
    }

    if (progressListener) {
      window.removeEventListener('anibas-progress-updated', progressListener);
    }

    document.removeEventListener('visibilitychange', handleFocusChange);
    window.removeEventListener('focus', handleFocusChange);
    window.removeEventListener('blur', handleFocusChange);

    tickActiveTimer();
    activeStartedAt = undefined;
    syncProgress();
  });
</script>

<section class="session-tracker" aria-label="Lesson session">
  <div>
    <span><Clock3 size={18} /></span>
    <strong>{minutes}:{displaySeconds}</strong>
    <small>{savedState}</small>
  </div>
  <button type="button" class:complete={completed} onclick={toggleComplete}>
    <CheckCircle2 size={18} />
    {completed ? 'Unmark done' : 'Mark complete'}
  </button>
</section>
