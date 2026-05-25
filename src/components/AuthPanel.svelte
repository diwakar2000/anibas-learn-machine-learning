<script lang="ts">
  import { Check, LogIn, Sparkles, UserPlus } from 'lucide-svelte';
  import { syncLocalProgressToAccount } from '@/lib/local-progress';
  import type { AuthUser } from '@/types/auth';

  export let onAuthenticated: (user: AuthUser) => void = () => {};

  let mode: 'signup' | 'login' = 'signup';
  let name = '';
  let email = '';
  let password = '';
  let activityConsent = false;
  let loading = false;
  let message = '';

  $: isSignup = mode === 'signup';

  async function submit() {
    loading = true;
    message = '';

    const endpoint = isSignup ? '/api/auth/signup' : '/api/auth/login';
    const payload = isSignup
      ? { name, email, password, activityConsent }
      : { email, password };

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await response.json();

      if (!response.ok) {
        message = data.error ?? 'Something went wrong.';
        return;
      }

      const synced = await syncLocalProgressToAccount().catch(() => false);
      onAuthenticated(data.user);
      window.dispatchEvent(new CustomEvent('anibas-consent-updated', {
        detail: { activityConsent: data.user.activityConsent },
      }));
      name = '';
      email = '';
      password = '';
      message = synced
        ? isSignup ? 'Account ready. Progress synced.' : 'Signed in. Progress synced.'
        : isSignup ? 'Account ready. Local progress will sync later.' : 'Signed in. Local progress will sync later.';
    } catch {
      message = 'The server is not reachable yet.';
    } finally {
      loading = false;
    }
  }
</script>

<section class="auth-panel" aria-label="Anibas account">
  <div class="auth-panel__tabs" role="tablist" aria-label="Account mode">
    <button type="button" class:active={isSignup} onclick={() => (mode = 'signup')}>
      <UserPlus size={17} />
      Join
    </button>
    <button type="button" class:active={!isSignup} onclick={() => (mode = 'login')}>
      <LogIn size={17} />
      Sign in
    </button>
  </div>

  <form onsubmit={(event) => { event.preventDefault(); submit(); }}>
    {#if isSignup}
      <label>
        <span>Name</span>
        <input bind:value={name} autocomplete="name" required />
      </label>
    {/if}

    <label>
      <span>Email</span>
      <input bind:value={email} type="email" autocomplete="email" required />
    </label>

    <label>
      <span>Password</span>
      <input
        bind:value={password}
        type="password"
        autocomplete={isSignup ? 'new-password' : 'current-password'}
        minlength="8"
        required
      />
    </label>

    {#if isSignup}
      <label class="consent-row">
        <input bind:checked={activityConsent} type="checkbox" />
        <span>Share activity events to improve Anibas lessons.</span>
      </label>
    {/if}

    <button type="submit" class="primary-action auth-submit" disabled={loading}>
      {#if isSignup}
        <Sparkles size={18} />
        Start learning
      {:else}
        <Check size={18} />
        Continue
      {/if}
    </button>

    {#if message}
      <p class="auth-message">{message}</p>
    {/if}
  </form>
</section>
