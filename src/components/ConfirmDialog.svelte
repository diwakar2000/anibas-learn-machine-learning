<script lang="ts">
  import { AlertTriangle, X } from 'lucide-svelte';

  export let open = false;
  export let title = 'Confirm action';
  export let message = 'Are you sure you want to continue?';
  export let confirmLabel = 'Confirm';
  export let cancelLabel = 'Cancel';
  export let tone: 'default' | 'danger' = 'default';
  export let onConfirm: () => void | Promise<void> = () => {};
  export let onCancel: () => void = () => {};

  let confirming = false;

  function cancel() {
    if (!confirming) {
      onCancel();
    }
  }

  async function confirm() {
    if (confirming) {
      return;
    }

    confirming = true;
    await onConfirm();
    confirming = false;
  }

  function handleKeydown(event: KeyboardEvent) {
    if (open && event.key === 'Escape') {
      cancel();
    }
  }
</script>

<svelte:window onkeydown={handleKeydown} />

{#if open}
  <div class="confirm-dialog">
    <button type="button" class="confirm-dialog__backdrop" aria-label="Cancel dialog" onclick={cancel}></button>
    <dialog
      open
      class="confirm-dialog__panel"
      class:danger={tone === 'danger'}
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
      aria-describedby="confirm-dialog-message"
      onclick={(event) => event.stopPropagation()}
    >
      <button type="button" class="confirm-dialog__close" aria-label="Close dialog" onclick={cancel}>
        <X size={17} />
      </button>

      <span class="confirm-dialog__icon" aria-hidden="true">
        <AlertTriangle size={21} />
      </span>

      <div>
        <h2 id="confirm-dialog-title">{title}</h2>
        <p id="confirm-dialog-message">{message}</p>
      </div>

      <div class="confirm-dialog__actions">
        <button type="button" class="confirm-dialog__cancel" disabled={confirming} onclick={cancel}>
          {cancelLabel}
        </button>
        <button type="button" class="confirm-dialog__confirm" disabled={confirming} onclick={confirm}>
          {confirming ? 'Working...' : confirmLabel}
        </button>
      </div>
    </dialog>
  </div>
{/if}

<style>
  .confirm-dialog {
    position: fixed;
    inset: 0;
    z-index: 30;
    display: grid;
    place-items: center;
    padding: 20px;
    background: rgba(23, 32, 42, 0.42);
    animation: dialog-backdrop-in 180ms ease both;
  }

  .confirm-dialog__backdrop {
    position: absolute;
    inset: 0;
    border: 0;
    padding: 0;
    background: transparent;
  }

  .confirm-dialog__panel {
    position: relative;
    z-index: 1;
    display: grid;
    gap: 16px;
    width: min(100%, 430px);
    margin: 0;
    border: 1px solid var(--line);
    border-radius: 8px;
    padding: 22px;
    background: var(--paper);
    box-shadow: 0 16px 0 rgba(23, 32, 42, 0.14);
    animation: dialog-panel-in 220ms ease both;
  }

  .confirm-dialog__close {
    position: absolute;
    top: 12px;
    right: 12px;
    display: inline-grid;
    width: 34px;
    height: 34px;
    place-items: center;
    border: 0;
    border-radius: 8px;
    color: var(--muted);
    background: #eef5f5;
  }

  .confirm-dialog__icon {
    display: inline-grid;
    width: 44px;
    height: 44px;
    place-items: center;
    border-radius: 8px;
    color: var(--teal);
    background: var(--mint);
  }

  .confirm-dialog__panel.danger .confirm-dialog__icon {
    color: #9a3412;
    background: #fff7ed;
  }

  h2 {
    margin: 0;
    color: var(--ink);
    font-size: 1.35rem;
    line-height: 1.1;
    letter-spacing: 0;
  }

  p {
    margin: 8px 0 0;
    color: var(--muted);
  }

  .confirm-dialog__actions {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 10px;
  }

  .confirm-dialog__actions button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 42px;
    border: 1px solid transparent;
    border-radius: 8px;
    padding: 9px 13px;
    font-weight: 850;
  }

  .confirm-dialog__actions button:disabled {
    opacity: 0.65;
    cursor: not-allowed;
  }

  .confirm-dialog__cancel {
    color: var(--ink);
    border-color: var(--line);
    background: #fbfdfd;
  }

  .confirm-dialog__confirm {
    color: #ffffff;
    background: var(--teal);
    box-shadow: 0 6px 0 #0b4f49;
  }

  .confirm-dialog__panel.danger .confirm-dialog__confirm {
    background: #c2410c;
    box-shadow: 0 6px 0 #7c2d12;
  }

  @keyframes dialog-backdrop-in {
    from {
      opacity: 0;
    }

    to {
      opacity: 1;
    }
  }

  @keyframes dialog-panel-in {
    from {
      opacity: 0;
      transform: translateY(10px) scale(0.98);
    }

    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }
</style>
