<script lang="ts">
  import { Activity, Axis3d, Gauge, SlidersHorizontal } from 'lucide-svelte';

  export let type: 'sigmoid' | 'relu' | 'exponential' | 'logarithmic' = 'sigmoid';

  let sampleX = 0;
  let base = 2;

  const graphSize = 260;

  const configs = {
    sigmoid: {
      eyebrow: 'Interactive sigmoid lab',
      title: 'Slide the score',
      description: 'Move the input and watch sigmoid squeeze every score into a probability-like value.',
      xMin: -8,
      xMax: 8,
      yMin: -0.1,
      yMax: 1.1,
      sliderMin: -8,
      sliderMax: 8,
      sliderStep: 0.25,
      defaultX: 0,
      stroke: '#7c3aed',
      guideY: 0.5,
    },
    relu: {
      eyebrow: 'Interactive ReLU lab',
      title: 'Find the kink',
      description: 'Move the input across zero to see where ReLU clips negatives and passes positives through.',
      xMin: -6,
      xMax: 6,
      yMin: -1,
      yMax: 6,
      sliderMin: -6,
      sliderMax: 6,
      sliderStep: 0.25,
      defaultX: 0,
      stroke: '#f97316',
    },
    exponential: {
      eyebrow: 'Interactive exponential lab',
      title: 'Grow by multiplying',
      description: 'Move the input and base to see how exponentials grow, decay, and stay positive.',
      xMin: -4,
      xMax: 4,
      yMin: -0.5,
      yMax: 8,
      sliderMin: -4,
      sliderMax: 4,
      sliderStep: 0.25,
      defaultX: 2,
      stroke: '#0f766e',
      hasBase: true,
    },
    logarithmic: {
      eyebrow: 'Interactive logarithm lab',
      title: 'Compress the scale',
      description: 'Move the positive input to see how logs rise quickly at first and then slow down.',
      xMin: 0,
      xMax: 10,
      yMin: -2.5,
      yMax: 2.5,
      sliderMin: 0.1,
      sliderMax: 10,
      sliderStep: 0.1,
      defaultX: 1,
      stroke: '#d97706',
    },
  };

  function formatNumber(value: number) {
    return Number.isInteger(value) ? String(value) : value.toFixed(3).replace(/0+$/, '').replace(/\.$/, '');
  }

  function evaluate(x: number) {
    if (type === 'sigmoid') {
      return 1 / (1 + Math.exp(-x));
    }

    if (type === 'relu') {
      return Math.max(0, x);
    }

    if (type === 'exponential') {
      return base ** x;
    }

    return Math.log(x);
  }

  function getFormulaLabel() {
    if (type === 'sigmoid') {
      return 'sigma of x equals one over one plus e to the negative x';
    }

    if (type === 'relu') {
      return 'ReLU of x equals max of zero and x';
    }

    if (type === 'exponential') {
      return `y equals ${formatNumber(base)} to the x`;
    }

    return 'y equals natural log of x';
  }

  function getBehaviorHint(x: number, y: number) {
    if (type === 'sigmoid') {
      if (x <= -4) return 'Saturated near 0: the curve changes slowly here.';
      if (x >= 4) return 'Saturated near 1: the curve changes slowly here.';
      return 'Steep zone: small input changes noticeably move the output.';
    }

    if (type === 'relu') {
      if (x < 0) return 'Clipped zone: negative inputs become 0.';
      if (x === 0) return 'Kink point: the graph changes from flat to rising.';
      return 'Linear zone: positive inputs pass through unchanged.';
    }

    if (type === 'exponential') {
      if (base < 1) return 'Decay: each step multiplies by a fraction.';
      if (y > 4) return 'Fast growth: each step multiplies the value again.';
      return 'Positive curve: outputs stay above zero.';
    }

    if (x < 1) return 'Negative log value: inputs between 0 and 1 map below zero.';
    if (x === 1) return 'Anchor point: log(1) = 0.';
    return 'Compression: larger inputs still grow, but more slowly.';
  }

  function pointX(x: number) {
    return ((x - config.xMin) / (config.xMax - config.xMin)) * graphSize;
  }

  function pointY(y: number) {
    return ((config.yMax - y) / (config.yMax - config.yMin)) * graphSize;
  }

  function clampY(y: number) {
    return Math.max(config.yMin, Math.min(config.yMax, y));
  }

  $: config = configs[type];
  $: if (sampleX < config.sliderMin || sampleX > config.sliderMax) {
    sampleX = config.defaultX;
  }
  $: sampleY = evaluate(sampleX);
  $: behaviorHint = getBehaviorHint(sampleX, sampleY);
  $: xAxisVisible = config.yMin <= 0 && config.yMax >= 0;
  $: yAxisVisible = config.xMin <= 0 && config.xMax >= 0;
  $: curvePath = Array.from({ length: 121 }, (_, index) => {
    const startX = type === 'logarithmic' ? 0.08 : config.xMin;
    const x = startX + (index / 120) * (config.xMax - startX);
    return `${pointX(x)},${pointY(clampY(evaluate(x)))}`;
  }).join(' ');
</script>

<section class="line-explorer function-explorer" aria-labelledby={`function-explorer-${type}`}>
  <div class="line-explorer__intro">
    <p class="eyebrow">{config.eyebrow}</p>
    <h2 id={`function-explorer-${type}`}>{config.title}</h2>
    <p>{config.description}</p>
  </div>

  <div class="line-explorer__layout">
    <div class="line-controls">
      <div class="equation-card">
        <span><Axis3d size={18} /></span>
        {#if type === 'sigmoid'}
          <math display="block" aria-label={getFormulaLabel()}>
            <mi>&#x03C3;</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo>
            <mfrac>
              <mn>1</mn>
              <mrow><mn>1</mn><mo>+</mo><msup><mi>e</mi><mrow><mo>-</mo><mi>x</mi></mrow></msup></mrow>
            </mfrac>
          </math>
        {:else if type === 'relu'}
          <math display="block" aria-label={getFormulaLabel()}>
            <mi>ReLU</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mi>max</mi><mo>(</mo><mn>0</mn><mo>,</mo><mi>x</mi><mo>)</mo>
          </math>
        {:else if type === 'exponential'}
          <math display="block" aria-label={getFormulaLabel()}>
            <mi>y</mi><mo>=</mo><msup><mn>{formatNumber(base)}</mn><mi>x</mi></msup>
          </math>
        {:else}
          <math display="block" aria-label={getFormulaLabel()}>
            <mi>y</mi><mo>=</mo><mi>ln</mi><mo>(</mo><mi>x</mi><mo>)</mo>
          </math>
        {/if}
        <p>
          At x = {formatNumber(sampleX)}, y = {formatNumber(sampleY)}.
        </p>
      </div>

      {#if config.hasBase}
        <label>
          <span>Base a: {formatNumber(base)}</span>
          <input bind:value={base} type="range" min="0.5" max="3" step="0.1" />
        </label>
      {/if}

      <label>
        <span>Test input x: {formatNumber(sampleX)}</span>
        <input
          bind:value={sampleX}
          type="range"
          min={config.sliderMin}
          max={config.sliderMax}
          step={config.sliderStep}
        />
      </label>

      <div class="function-facts" aria-label="Function facts">
        <div>
          <span><Activity size={17} /></span>
          <strong>{behaviorHint}</strong>
        </div>
        <div>
          <span><Gauge size={17} /></span>
          <strong>Output y = {formatNumber(sampleY)}</strong>
        </div>
      </div>
    </div>

    <div class="line-chart" aria-label={`${type} function graph`}>
      <svg viewBox={`0 0 ${graphSize} ${graphSize}`} role="img" aria-label={`${type} graph`}>
        <defs>
          <pattern id={`function-grid-${type}`} width="26" height="26" patternUnits="userSpaceOnUse">
            <path d="M 26 0 L 0 0 0 26" fill="none" stroke="#d8e1e5" stroke-width="0.75" />
          </pattern>
          <clipPath id={`function-clip-${type}`}>
            <rect x="0" y="0" width={graphSize} height={graphSize} rx="8" />
          </clipPath>
        </defs>
        <rect x="0" y="0" width={graphSize} height={graphSize} fill={`url(#function-grid-${type})`} rx="8" />
        {#if yAxisVisible}
          <line x1={pointX(0)} y1="0" x2={pointX(0)} y2={graphSize} stroke="#17202a" stroke-width="1.5" />
        {/if}
        {#if xAxisVisible}
          <line x1="0" y1={pointY(0)} x2={graphSize} y2={pointY(0)} stroke="#17202a" stroke-width="1.5" />
        {/if}
        {#if typeof config.guideY === 'number'}
          <line
            x1="0"
            y1={pointY(config.guideY)}
            x2={graphSize}
            y2={pointY(config.guideY)}
            stroke="#a7b4bd"
            stroke-dasharray="5 5"
            stroke-width="1.2"
          />
        {/if}
        <polyline
          clip-path={`url(#function-clip-${type})`}
          points={curvePath}
          fill="none"
          stroke={config.stroke}
          stroke-width="4"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <line
          x1={pointX(sampleX)}
          y1={pointY(clampY(sampleY))}
          x2={pointX(sampleX)}
          y2={xAxisVisible ? pointY(0) : graphSize}
          stroke="#7c3aed"
          stroke-dasharray="4 4"
          stroke-width="1.4"
        />
        <circle cx={pointX(sampleX)} cy={pointY(clampY(sampleY))} r="5.5" fill="#7c3aed" />
      </svg>
    </div>
  </div>
</section>
