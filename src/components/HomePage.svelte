<script lang="ts">
  import { ArrowRight, LineChart, LogOut, Play } from 'lucide-svelte';
  import { onMount } from 'svelte';
  import AuthPanel from './AuthPanel.svelte';
  import type { AuthUser } from '@/types/auth';

  let user: AuthUser | null = null;
  let loadedUser = false;
  let activityConsent = false;

  onMount(async () => {
    try {
      const response = await fetch('/api/auth/me');
      const data = await response.json();
      user = data.user;
      activityConsent = user?.activityConsent ?? false;
    } catch {
      user = null;
    } finally {
      loadedUser = true;
    }
  });

  function handleAuthenticated(nextUser: AuthUser) {
    user = nextUser;
    activityConsent = nextUser.activityConsent;
  }

  async function toggleConsent() {
    const nextConsent = activityConsent;

    try {
      const response = await fetch('/api/preferences/activity-consent', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ activityConsent: nextConsent }),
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
      activityConsent = user?.activityConsent ?? false;
    }
  }

  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' }).catch(() => {});
    user = null;
    activityConsent = false;
    window.dispatchEvent(new CustomEvent('anibas-consent-updated', {
      detail: { activityConsent: false },
    }));
  }
</script>

<main class="home-shell">
  <header class="home-nav">
    <a href="/" class="anibas-wordmark" aria-label="Anibas home">
      <img src="/anibas-logo.svg" alt="" width="44" height="44" />
      <span>Anibas</span>
    </a>

    {#if user}
      <div class="home-account">
        <span>{user.name}</span>
        <button type="button" aria-label="Sign out" onclick={logout}>
          <LogOut size={18} />
        </button>
      </div>
    {:else if loadedUser}
      <a class="nav-start" href="/learn/ml-prerequisites/">
        <Play size={16} />
        Start
      </a>
    {/if}
  </header>

  <section class="home-hero">
    <div class="home-copy">
      <p class="eyebrow">Machine learning from first principles</p>
      <h1>Anibas</h1>
      <p>
        A playful learning space where small equations become model intuition, one graph at a time.
      </p>

      <div class="home-actions">
        <a class="start-button" href="/learn/ml-prerequisites/">
          <Play size={22} />
          Start prerequisites
          <ArrowRight size={20} />
        </a>
      </div>
    </div>

    <figure class="home-banner">
      <img src="/anibas-banner.svg" alt="A colorful line model diagram for Anibas" />
    </figure>
  </section>

  <section class="home-grid" aria-label="Line model concepts">
    <div>
      <span><LineChart size={20} /></span>
      <h2>Prediction</h2>
      <p>Start with x, apply the line, land on y.</p>
    </div>
    <div>
      <span class="symbol-mark">m</span>
      <h2>Slope</h2>
      <p>Change m and the line tilts into a new direction.</p>
    </div>
    <div>
      <span class="symbol-mark">c</span>
      <h2>Intercept</h2>
      <p>Change c and the line slides up or down.</p>
    </div>
  </section>

  <section class="home-auth-area">
    {#if user}
      <div class="signed-in-panel">
        <p class="eyebrow">Account ready</p>
        <h2>Welcome back, {user.name}</h2>
        <label class="consent-row">
          <input bind:checked={activityConsent} type="checkbox" onchange={toggleConsent} />
          <span>Share activity events to improve Anibas lessons.</span>
        </label>
        <a class="primary-action" href="/learn/ml-prerequisites/">
          <Play size={18} />
          Continue learning
        </a>
      </div>
    {:else}
      <AuthPanel onAuthenticated={handleAuthenticated} />
    {/if}
  </section>
</main>
