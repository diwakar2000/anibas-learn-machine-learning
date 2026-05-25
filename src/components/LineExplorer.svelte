<script lang="ts">
  import { Axis3d, MoveHorizontal, MoveVertical, SlidersHorizontal } from 'lucide-svelte';

  let slope = 1;
  let intercept = 1;
  let sampleX = 2;
  let mode: 'normal' | 'horizontal' | 'vertical' = 'normal';

  const graphMin = -5;
  const graphMax = 5;
  const graphSize = 240;
  const scale = graphSize / (graphMax - graphMin);

  $: displaySlope = mode === 'horizontal' ? 0 : slope;
  $: displayIntercept = intercept;
  $: verticalX = 2;
  $: sampleY = displaySlope * sampleX + displayIntercept;
  $: equationText =
    mode === 'vertical' ? `x = ${verticalX}` : `y = ${displaySlope}x ${displayIntercept < 0 ? '-' : '+'} ${Math.abs(displayIntercept)}`;

  function pointX(x: number) {
    return (x - graphMin) * scale;
  }

  function pointY(y: number) {
    return (graphMax - y) * scale;
  }

  $: lineStart = { x: graphMin, y: displaySlope * graphMin + displayIntercept };
  $: lineEnd = { x: graphMax, y: displaySlope * graphMax + displayIntercept };
</script>

<section class="line-explorer" aria-labelledby="line-explorer-heading">
  <div class="line-explorer__intro">
    <p class="eyebrow">Interactive line lab</p>
    <h2 id="line-explorer-heading">Move the model</h2>
    <p>
      Adjust the slope and intercept to watch the line change. This is the same shape a tiny
      one-input model learns from data.
    </p>
  </div>

  <div class="line-explorer__layout">
    <div class="line-controls">
      <div class="mode-tabs" aria-label="Line mode">
        <button type="button" class:active={mode === 'normal'} onclick={() => (mode = 'normal')}>
          <SlidersHorizontal size={17} />
          y = mx + c
        </button>
        <button type="button" class:active={mode === 'horizontal'} onclick={() => (mode = 'horizontal')}>
          <MoveHorizontal size={17} />
          x-axis parallel
        </button>
        <button type="button" class:active={mode === 'vertical'} onclick={() => (mode = 'vertical')}>
          <MoveVertical size={17} />
          y-axis parallel
        </button>
      </div>

      {#if mode !== 'vertical'}
        <label>
          <span>Slope m: {displaySlope}</span>
          <input bind:value={slope} disabled={mode === 'horizontal'} type="range" min="-4" max="4" step="0.5" />
        </label>
        <label>
          <span>Intercept c: {displayIntercept}</span>
          <input bind:value={intercept} type="range" min="-5" max="5" step="0.5" />
        </label>
        <label>
          <span>Test input x: {sampleX}</span>
          <input bind:value={sampleX} type="range" min="-5" max="5" step="0.5" />
        </label>
      {/if}

      <div class="equation-card">
        <span><Axis3d size={18} /></span>
        {#if mode === 'vertical'}
          <math display="block" aria-label="x equals two">
            <mi>x</mi>
            <mo>=</mo>
            <mn>{verticalX}</mn>
          </math>
          <p>This line is vertical, so it does not fit y = mx + c.</p>
        {:else}
          <math display="block" aria-label={equationText}>
            <mi>y</mi>
            <mo>=</mo>
            <mn>{displaySlope}</mn>
            <mi>x</mi>
            <mo>{displayIntercept < 0 ? '-' : '+'}</mo>
            <mn>{Math.abs(displayIntercept)}</mn>
          </math>
          <p>
            At x = {sampleX}, y = {displaySlope} × {sampleX} {displayIntercept < 0 ? '-' : '+'}
            {Math.abs(displayIntercept)} = {sampleY}.
          </p>
        {/if}
      </div>
    </div>

    <div class="line-chart" aria-label="Coordinate graph">
      <svg viewBox={`0 0 ${graphSize} ${graphSize}`} role="img" aria-label="Line graph">
        <defs>
          <pattern id="small-grid" width={scale} height={scale} patternUnits="userSpaceOnUse">
            <path d={`M ${scale} 0 L 0 0 0 ${scale}`} fill="none" stroke="#d8e1e5" stroke-width="0.75" />
          </pattern>
          <clipPath id="graph-clip">
            <rect x="0" y="0" width={graphSize} height={graphSize} rx="8" />
          </clipPath>
        </defs>
        <rect x="0" y="0" width={graphSize} height={graphSize} fill="url(#small-grid)" rx="8" />
        <line x1={pointX(0)} y1="0" x2={pointX(0)} y2={graphSize} stroke="#17202a" stroke-width="1.5" />
        <line x1="0" y1={pointY(0)} x2={graphSize} y2={pointY(0)} stroke="#17202a" stroke-width="1.5" />

        {#if mode === 'vertical'}
          <line
            clip-path="url(#graph-clip)"
            x1={pointX(verticalX)}
            y1="0"
            x2={pointX(verticalX)}
            y2={graphSize}
            stroke="#f97316"
            stroke-width="4"
            stroke-linecap="round"
          />
        {:else}
          <line
            clip-path="url(#graph-clip)"
            x1={pointX(lineStart.x)}
            y1={pointY(lineStart.y)}
            x2={pointX(lineEnd.x)}
            y2={pointY(lineEnd.y)}
            stroke="#f97316"
            stroke-width="4"
            stroke-linecap="round"
          />
          <circle cx={pointX(sampleX)} cy={pointY(sampleY)} r="5" fill="#7c3aed" />
        {/if}
      </svg>
    </div>
  </div>
</section>
