<script lang="ts">
  import { Axis3d, Focus, SlidersHorizontal } from 'lucide-svelte';

  let a = 1;
  let b = 0;
  let c = 0;
  let sampleX = 2;

  const graphMin = -6;
  const graphMax = 6;
  const graphSize = 260;
  const scale = graphSize / (graphMax - graphMin);

  function pointX(x: number) {
    return (x - graphMin) * scale;
  }

  function pointY(y: number) {
    return (graphMax - y) * scale;
  }

  function formatNumber(value: number) {
    return Number.isInteger(value) ? String(value) : value.toFixed(2).replace(/0+$/, '').replace(/\.$/, '');
  }

  function quadraticY(x: number) {
    return a * x ** 2 + b * x + c;
  }

  $: sampleY = quadraticY(sampleX);
  $: vertexX = a === 0 ? undefined : -b / (2 * a);
  $: vertexY = typeof vertexX === 'number' ? quadraticY(vertexX) : undefined;
  $: opens = a > 0 ? 'upward' : a < 0 ? 'downward' : 'like a line';
  $: curvePath = Array.from({ length: 97 }, (_, index) => {
    const x = graphMin + (index / 96) * (graphMax - graphMin);
    const y = quadraticY(x);
    return `${pointX(x)},${pointY(y)}`;
  }).join(' ');
  $: equationLabel = `y = ${formatNumber(a)}x squared ${b < 0 ? '-' : '+'} ${formatNumber(Math.abs(b))}x ${c < 0 ? '-' : '+'} ${formatNumber(Math.abs(c))}`;
</script>

<section class="line-explorer quadratic-explorer" aria-labelledby="quadratic-explorer-heading">
  <div class="line-explorer__intro">
    <p class="eyebrow">Interactive quadratic lab</p>
    <h2 id="quadratic-explorer-heading">Bend the curve</h2>
    <p>
      Move <math><mi>a</mi></math>, <math><mi>b</mi></math>, and <math><mi>c</mi></math> to see how a parabola opens,
      shifts, and changes its turning point.
    </p>
  </div>

  <div class="line-explorer__layout">
    <div class="line-controls">
      <div class="equation-card">
        <span><Axis3d size={18} /></span>
        <math display="block" aria-label={equationLabel}>
          <mi>y</mi>
          <mo>=</mo>
          <mn>{formatNumber(a)}</mn>
          <msup><mi>x</mi><mn>2</mn></msup>
          <mo>{b < 0 ? '-' : '+'}</mo>
          <mn>{formatNumber(Math.abs(b))}</mn>
          <mi>x</mi>
          <mo>{c < 0 ? '-' : '+'}</mo>
          <mn>{formatNumber(Math.abs(c))}</mn>
        </math>
        <p>
          At x = {sampleX}, y = {formatNumber(a)} × {sampleX}<sup>2</sup>
          {b < 0 ? ' - ' : ' + '}
          {formatNumber(Math.abs(b))} × {sampleX}
          {c < 0 ? ' - ' : ' + '}
          {formatNumber(Math.abs(c))} = {formatNumber(sampleY)}.
        </p>
      </div>

      <label>
        <span>Curve coefficient a: {formatNumber(a)}</span>
        <input bind:value={a} type="range" min="-2" max="2" step="0.25" />
      </label>
      <label>
        <span>Linear coefficient b: {formatNumber(b)}</span>
        <input bind:value={b} type="range" min="-5" max="5" step="0.5" />
      </label>
      <label>
        <span>Intercept c: {formatNumber(c)}</span>
        <input bind:value={c} type="range" min="-5" max="5" step="0.5" />
      </label>
      <label>
        <span>Test input x: {formatNumber(sampleX)}</span>
        <input bind:value={sampleX} type="range" min="-5" max="5" step="0.5" />
      </label>

      <div class="quadratic-facts" aria-label="Quadratic facts">
        <div>
          <span><SlidersHorizontal size={17} /></span>
          <strong>Opens {opens}</strong>
        </div>
        <div>
          <span><Focus size={17} /></span>
          <strong>
            {#if typeof vertexX === 'number' && typeof vertexY === 'number'}
              Vertex ({formatNumber(vertexX)}, {formatNumber(vertexY)})
            {:else}
              No vertex when a = 0
            {/if}
          </strong>
        </div>
      </div>
    </div>

    <div class="line-chart" aria-label="Quadratic coordinate graph">
      <svg viewBox={`0 0 ${graphSize} ${graphSize}`} role="img" aria-label="Quadratic graph">
        <defs>
          <pattern id="quadratic-grid" width={scale} height={scale} patternUnits="userSpaceOnUse">
            <path d={`M ${scale} 0 L 0 0 0 ${scale}`} fill="none" stroke="#d8e1e5" stroke-width="0.75" />
          </pattern>
          <clipPath id="quadratic-clip">
            <rect x="0" y="0" width={graphSize} height={graphSize} rx="8" />
          </clipPath>
        </defs>
        <rect x="0" y="0" width={graphSize} height={graphSize} fill="url(#quadratic-grid)" rx="8" />
        <line x1={pointX(0)} y1="0" x2={pointX(0)} y2={graphSize} stroke="#17202a" stroke-width="1.5" />
        <line x1="0" y1={pointY(0)} x2={graphSize} y2={pointY(0)} stroke="#17202a" stroke-width="1.5" />
        <polyline
          clip-path="url(#quadratic-clip)"
          points={curvePath}
          fill="none"
          stroke="#f97316"
          stroke-width="4"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        {#if typeof vertexX === 'number' && typeof vertexY === 'number' && vertexX >= graphMin && vertexX <= graphMax && vertexY >= graphMin && vertexY <= graphMax}
          <circle cx={pointX(vertexX)} cy={pointY(vertexY)} r="5" fill="#0f766e" />
        {/if}
        {#if sampleY >= graphMin && sampleY <= graphMax}
          <circle cx={pointX(sampleX)} cy={pointY(sampleY)} r="5" fill="#7c3aed" />
        {/if}
      </svg>
    </div>
  </div>
</section>
