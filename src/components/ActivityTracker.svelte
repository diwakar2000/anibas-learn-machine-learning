<script lang="ts">
  import { onDestroy, onMount } from 'svelte';

  let canTrack = false;
  let pageStartedAt = Date.now();
  let activeStartedAt: number | undefined;
  let activeMs = 0;
  let checkpointId: number | undefined;
  let consentListener: ((event: Event) => void) | undefined;

  function sanitizeText(value: string | null | undefined) {
    return value?.replace(/\s+/g, ' ').trim().slice(0, 120) || undefined;
  }

  function getActiveMs() {
    if (!activeStartedAt) {
      return activeMs;
    }

    return activeMs + Date.now() - activeStartedAt;
  }

  function isPageActive() {
    return document.visibilityState === 'visible' && document.hasFocus();
  }

  function startActiveTimer() {
    if (!activeStartedAt && isPageActive()) {
      activeStartedAt = Date.now();
    }
  }

  function pauseActiveTimer() {
    if (!activeStartedAt) {
      return;
    }

    activeMs += Date.now() - activeStartedAt;
    activeStartedAt = undefined;
  }

  function sendActivity(eventType: string, payload: Record<string, unknown> = {}, keepalive = false) {
    if (!canTrack) {
      return;
    }

    const body = JSON.stringify({
      eventType,
      payload: {
        path: window.location.pathname,
        title: document.title,
        durationMs: Date.now() - pageStartedAt,
        activeMs: getActiveMs(),
        ...payload,
      },
    });

    if (keepalive && 'sendBeacon' in navigator) {
      navigator.sendBeacon('/api/activity', new Blob([body], { type: 'application/json' }));
      return;
    }

    fetch('/api/activity', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body,
      keepalive,
    }).catch(() => {});
  }

  function handleFocusChange() {
    if (isPageActive()) {
      startActiveTimer();
      sendActivity('page_active');
      return;
    }

    pauseActiveTimer();
    sendActivity('page_inactive', {}, true);
  }

  function handleClick(event: MouseEvent) {
    const source = event.target instanceof Element
      ? event.target.closest('button, a, input[type="button"], input[type="submit"]')
      : null;

    if (!(source instanceof HTMLElement)) {
      return;
    }

    const href = source instanceof HTMLAnchorElement ? source.href : undefined;
    const inputValue = source instanceof HTMLInputElement ? source.value : undefined;

    sendActivity('ui_click', {
      tag: source.tagName.toLowerCase(),
      label: sanitizeText(source.getAttribute('aria-label') ?? inputValue ?? source.textContent),
      id: source.id || undefined,
      href,
    });
  }

  function handlePageExit() {
    pauseActiveTimer();
    sendActivity('page_exit', {}, true);
  }

  function startTracking() {
    if (canTrack) {
      return;
    }

    canTrack = true;
    pageStartedAt = Date.now();
    activeMs = 0;
    activeStartedAt = undefined;
    startActiveTimer();
    sendActivity('page_view', {
      referrer: document.referrer || undefined,
    });

    checkpointId = window.setInterval(() => {
      sendActivity('site_time_checkpoint');
    }, 60000);
  }

  function stopTracking() {
    if (!canTrack) {
      return;
    }

    pauseActiveTimer();
    sendActivity('tracking_stopped', {}, true);
    canTrack = false;

    if (checkpointId) {
      window.clearInterval(checkpointId);
      checkpointId = undefined;
    }
  }

  async function loadConsent() {
    try {
      const response = await fetch('/api/auth/me');
      const data = await response.json();

      if (data.user?.activityConsent) {
        startTracking();
      } else {
        stopTracking();
      }
    } catch {
      stopTracking();
    }
  }

  onMount(() => {
    loadConsent();

    consentListener = (event: Event) => {
      const detail = (event as CustomEvent<{ activityConsent?: boolean }>).detail;

      if (detail?.activityConsent) {
        startTracking();
      } else {
        stopTracking();
      }
    };

    window.addEventListener('anibas-consent-updated', consentListener);
    document.addEventListener('click', handleClick, true);
    document.addEventListener('visibilitychange', handleFocusChange);
    window.addEventListener('focus', handleFocusChange);
    window.addEventListener('blur', handleFocusChange);
    window.addEventListener('pagehide', handlePageExit);
  });

  onDestroy(() => {
    if (typeof window === 'undefined') {
      return;
    }

    handlePageExit();

    if (consentListener) {
      window.removeEventListener('anibas-consent-updated', consentListener);
    }

    if (checkpointId) {
      window.clearInterval(checkpointId);
    }

    document.removeEventListener('click', handleClick, true);
    document.removeEventListener('visibilitychange', handleFocusChange);
    window.removeEventListener('focus', handleFocusChange);
    window.removeEventListener('blur', handleFocusChange);
    window.removeEventListener('pagehide', handlePageExit);
  });
</script>
