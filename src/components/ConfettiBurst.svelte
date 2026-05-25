<script lang="ts">
  export let active = false;
  export let pieces = 90;

  $: confettiPieces = Array.from({ length: pieces }, (_, index) => ({
    index,
    left: (index * 37) % 100,
    delay: (index % 16) * 0.045,
    duration: 1.7 + (index % 7) * 0.12,
    size: 7 + (index % 5),
    drift: ((index % 11) - 5) * 12,
    spin: 280 + (index % 9) * 60,
  }));
</script>

{#if active}
  <div class="confetti-burst" aria-hidden="true">
    {#each confettiPieces as piece}
      <i
        style={`--left: ${piece.left}%; --delay: ${piece.delay}s; --duration: ${piece.duration}s; --size: ${piece.size}px; --drift: ${piece.drift}px; --spin: ${piece.spin}deg; --hue: ${(piece.index * 47) % 360};`}
      ></i>
    {/each}
  </div>
{/if}

<style>
  .confetti-burst {
    position: fixed;
    inset: 0;
    z-index: 28;
    overflow: hidden;
    pointer-events: none;
  }

  .confetti-burst i {
    position: absolute;
    top: -18px;
    left: var(--left);
    width: var(--size);
    height: calc(var(--size) * 1.7);
    border-radius: 3px;
    background: hsl(var(--hue) 82% 56%);
    opacity: 0;
    transform: translate3d(0, -24px, 0) rotate(0deg);
    animation: confetti-burst-fall var(--duration) cubic-bezier(0.18, 0.74, 0.34, 1) var(--delay) forwards;
  }

  .confetti-burst i:nth-child(3n) {
    border-radius: 50%;
  }

  .confetti-burst i:nth-child(4n) {
    height: var(--size);
    background: var(--yellow);
  }

  .confetti-burst i:nth-child(5n) {
    background: var(--teal);
  }

  @keyframes confetti-burst-fall {
    0% {
      opacity: 0;
      transform: translate3d(0, -24px, 0) rotate(0deg);
    }

    12% {
      opacity: 1;
    }

    100% {
      opacity: 0;
      transform: translate3d(var(--drift), 105svh, 0) rotate(var(--spin));
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .confetti-burst {
      display: none;
    }
  }
</style>
