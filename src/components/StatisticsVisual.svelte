<script lang="ts">
  export let type:
    | 'histogram'
    | 'skewness-outliers'
    | 'normal'
    | 'center'
    | 'boxplot'
    | 'correlation'
    | 'random-variables'
    | 'distribution-family'
    | 'venn' = 'histogram';

  const chartWidth = 320;
  const chartHeight = 190;

  const configs = {
    histogram: {
      eyebrow: 'Distribution visual',
      title: 'Histogram example',
      description: 'Exam scores grouped into ranges. The tallest bar shows where values appear most often.',
    },
    'skewness-outliers': {
      eyebrow: 'Distribution visual',
      title: 'Skew and outliers',
      description: 'The main cluster sits on the left, while a few large values stretch the right tail.',
    },
    normal: {
      eyebrow: 'Distribution visual',
      title: 'Normal shape',
      description: 'A bell curve is symmetric around the mean, with fewer values far from the center.',
    },
    center: {
      eyebrow: 'Statistics visual',
      title: 'Mean, median, and mode',
      description: 'A dot plot makes the three center summaries easier to compare.',
    },
    boxplot: {
      eyebrow: 'Statistics visual',
      title: 'Quartiles and IQR',
      description: 'A box plot highlights Q1, the median, Q3, the middle 50%, and outliers.',
    },
    correlation: {
      eyebrow: 'Statistics visual',
      title: 'Correlation patterns',
      description: 'Scatter plots make positive, negative, and near-zero linear relationships visible.',
    },
    'random-variables': {
      eyebrow: 'Probability visual',
      title: 'PMF, PDF, and CDF',
      description: 'Discrete probabilities use bars, continuous densities use area, and CDFs accumulate probability.',
    },
    'distribution-family': {
      eyebrow: 'Probability visual',
      title: 'Distribution shapes',
      description: 'Bernoulli, Binomial, Uniform, and Normal distributions each describe a different kind of randomness.',
    },
    venn: {
      eyebrow: 'Probability visual',
      title: 'Union and intersection',
      description: 'Overlapping circles show how event regions combine inside the sample space.',
    },
  };

  const histogramBars = [
    { label: '0-2', value: 1 },
    { label: '2-4', value: 3 },
    { label: '4-6', value: 6 },
    { label: '6-8', value: 5 },
    { label: '8-10', value: 2 },
    { label: '10-12', value: 1 },
  ];

  const skewBars = [7, 8, 6, 4, 3, 2, 1, 1];
  const correlationSets = {
    positive: [
      [18, 128],
      [44, 118],
      [70, 94],
      [95, 86],
      [122, 62],
      [150, 46],
    ],
    negative: [
      [18, 42],
      [44, 58],
      [72, 74],
      [98, 88],
      [128, 108],
      [154, 124],
    ],
    zero: [
      [20, 90],
      [42, 52],
      [68, 116],
      [96, 72],
      [124, 130],
      [152, 56],
    ],
  };
  const pmfBars = [0.1, 0.24, 0.32, 0.22, 0.09, 0.03];
  const binomialTrials = 6;

  let normalMean = 0;
  let normalSd = 1;
  let centerOutlier = 8;
  let probability = 0.65;
  let vennOverlap = 0.48;

  $: config = configs[type];
  $: normalPath = makeNormalPath(chartWidth, chartHeight, 2.6, normalMean, normalSd);
  $: normalMeanX = rangeX(normalMean, -2.6, 2.6, chartWidth);
  $: normalMinusSigmaX = rangeX(clamp(normalMean - normalSd, -2.6, 2.6), -2.6, 2.6, chartWidth);
  $: normalPlusSigmaX = rangeX(clamp(normalMean + normalSd, -2.6, 2.6), -2.6, 2.6, chartWidth);
  $: cdfPath = makeCdfPath(chartWidth, chartHeight);
  $: centerData = [1, 2, 2, 2, 3, 4, centerOutlier];
  $: centerMean = mean(centerData);
  $: centerMedian = median(centerData);
  $: centerMode = mode(centerData);
  $: bernoulliBars = [1 - probability, probability];
  $: interactiveBinomialBars = Array.from({ length: binomialTrials + 1 }, (_, value) =>
    binomialProbability(value, binomialTrials, probability),
  );
  $: maxInteractiveBinomial = Math.max(...interactiveBinomialBars);
  $: eventACx = 128;
  $: eventBCx = 220 - vennOverlap * 88;
  $: intersectionCx = (eventACx + eventBCx) / 2;
  $: intersectionRx = Math.max(8, 62 - Math.abs(eventBCx - eventACx) * 0.58);

  function formatDotKey(value: number, index: number) {
    return `${value}-${index}`;
  }

  function formatNumber(value: number) {
    return Number.isInteger(value) ? `${value}` : value.toFixed(2).replace(/0+$/, '').replace(/\.$/, '');
  }

  function makeNormalPath(width: number, height: number, range = 3, mean = 0, sd = 1) {
    return Array.from({ length: 90 }, (_, index) => {
      const x = -range + (index / 89) * (range * 2);
      const density = Math.exp(-((x - mean) ** 2) / (2 * sd ** 2));
      const px = (index / 89) * width;
      const py = height - 24 - density * 118;
      return `${px},${py}`;
    }).join(' ');
  }

  function makeCdfPath(width: number, height: number) {
    return Array.from({ length: 80 }, (_, index) => {
      const t = index / 79;
      const y = 1 / (1 + Math.exp(-10 * (t - 0.5)));
      return `${t * width},${height - 22 - y * 126}`;
    }).join(' ');
  }

  function barHeight(value: number, max: number, height = 122) {
    return (value / max) * height;
  }

  function valueX(value: number, min = 0, max = 10) {
    return 24 + ((value - min) / (max - min)) * 254;
  }

  function rangeX(value: number, min: number, max: number, width: number) {
    return ((value - min) / (max - min)) * width;
  }

  function clamp(value: number, min: number, max: number) {
    return Math.min(Math.max(value, min), max);
  }

  function mean(values: number[]) {
    return values.reduce((total, value) => total + value, 0) / values.length;
  }

  function median(values: number[]) {
    const sorted = [...values].sort((left, right) => left - right);
    const middle = Math.floor(sorted.length / 2);
    return sorted.length % 2 === 0 ? (sorted[middle - 1] + sorted[middle]) / 2 : sorted[middle];
  }

  function mode(values: number[]) {
    const counts = new Map<number, number>();
    let bestValue = values[0];
    let bestCount = 0;

    for (const value of values) {
      const count = (counts.get(value) ?? 0) + 1;
      counts.set(value, count);
      if (count > bestCount) {
        bestValue = value;
        bestCount = count;
      }
    }

    return bestValue;
  }

  function combination(total: number, chosen: number) {
    if (chosen < 0 || chosen > total) {
      return 0;
    }

    const smaller = Math.min(chosen, total - chosen);
    let result = 1;

    for (let index = 1; index <= smaller; index += 1) {
      result = (result * (total - smaller + index)) / index;
    }

    return result;
  }

  function binomialProbability(successes: number, trials: number, chance: number) {
    return combination(trials, successes) * chance ** successes * (1 - chance) ** (trials - successes);
  }
</script>

<section class="line-explorer stats-visual" aria-labelledby={`stats-visual-${type}`}>
  <div class="line-explorer__intro">
    <p class="eyebrow">{config.eyebrow}</p>
    <h2 id={`stats-visual-${type}`}>{config.title}</h2>
    <p>{config.description}</p>
  </div>

  {#if type === 'histogram'}
    <div class="stats-visual__layout">
      <figure class="stats-visual__figure" aria-label="Histogram of exam score ranges">
        <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} role="img">
          <line x1="26" y1="150" x2="294" y2="150" />
          <line x1="26" y1="24" x2="26" y2="150" />
          {#each histogramBars as bar, index}
            {@const height = barHeight(bar.value, 6)}
            <rect x={42 + index * 40} y={150 - height} width="28" height={height} rx="5" />
            <text x={56 + index * 40} y="170">{bar.label}</text>
            <text x={56 + index * 40} y={144 - height}>{bar.value}</text>
          {/each}
          <text class="axis-label" x="160" y="188">Score range</text>
          <text class="axis-label vertical" x="-91" y="15">Count</text>
        </svg>
      </figure>
      <div class="stats-visual__notes">
        <strong>Example data</strong>
        <p>Values: 1, 3, 3, 4, 4, 4, 5, 5, 5, 6, 6, 7, 7, 8, 9, 11.</p>
        <p>The 4-6 bin is tallest, so many scores live near the middle.</p>
      </div>
    </div>
  {:else if type === 'skewness-outliers'}
    <div class="stats-visual__layout">
      <figure class="stats-visual__figure" aria-label="Right skew histogram with an outlier">
        <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} role="img">
          <line x1="28" y1="150" x2="292" y2="150" />
          {#each skewBars as value, index}
            {@const height = barHeight(value, 8)}
            <rect x={42 + index * 29} y={150 - height} width="20" height={height} rx="5" />
          {/each}
          <circle cx="282" cy="138" r="8" />
          <path d="M202 143 C225 112, 254 119, 282 138" class="tail-path" />
          <text x="48" y="33">cluster</text>
          <text x="232" y="113">long tail</text>
          <text x="251" y="166">outlier</text>
        </svg>
      </figure>
      <div class="stats-visual__notes">
        <strong>Read it like this</strong>
        <p>A few large values pull the tail to the right.</p>
        <p>That can pull the mean away from the typical value.</p>
      </div>
    </div>
  {:else if type === 'normal'}
    <div class="stats-visual__layout">
      <figure class="stats-visual__figure" aria-label="Normal distribution bell curve">
        <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} role="img">
          <line x1="20" y1="150" x2="300" y2="150" />
          <line x1={normalMeanX} y1="34" x2={normalMeanX} y2="150" class="guide" />
          <polyline points={normalPath} />
          <text x={normalMeanX} y="166">&#x03BC;</text>
          <text x={normalMinusSigmaX} y="166">-&#x03C3;</text>
          <text x={normalPlusSigmaX} y="166">+&#x03C3;</text>
          <text x="118" y="42">symmetric</text>
        </svg>
      </figure>
      <div class="stats-visual__notes">
        <strong>Mean and spread</strong>
        <p>The center is <math><mi>&#x03BC;</mi></math>. Wider curves have larger <math><mi>&#x03C3;</mi></math>.</p>
        <div class="stats-slider-group" aria-label="Normal distribution controls">
          <label>
            <span>Mean <math><mi>&#x03BC;</mi></math>: {formatNumber(normalMean)}</span>
            <input bind:value={normalMean} type="range" min="-1.5" max="1.5" step="0.25" />
          </label>
          <label>
            <span>Spread <math><mi>&#x03C3;</mi></math>: {formatNumber(normalSd)}</span>
            <input bind:value={normalSd} type="range" min="0.5" max="1.8" step="0.1" />
          </label>
        </div>
      </div>
    </div>
  {:else if type === 'center'}
    <div class="stats-visual__layout">
      <figure class="stats-visual__figure" aria-label="Dot plot showing mean median and mode">
        <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} role="img">
          <line x1="28" y1="142" x2="292" y2="142" />
          {#each Array.from({ length: 9 }, (_, i) => i + 1) as tick}
            <line x1={valueX(tick, 1, 9)} y1="138" x2={valueX(tick, 1, 9)} y2="147" />
            <text x={valueX(tick, 1, 9)} y="165">{tick}</text>
          {/each}
          {#each centerData as value, index (formatDotKey(value, index))}
            <circle cx={valueX(value, 1, 9)} cy={126 - centerData.slice(0, index).filter((item) => item === value).length * 17} r="7" />
          {/each}
          <line x1={valueX(centerMode, 1, 9)} y1="44" x2={valueX(centerMode, 1, 9)} y2="142" class="mode-line" />
          <line x1={valueX(centerMedian, 1, 9)} y1="52" x2={valueX(centerMedian, 1, 9)} y2="142" class="median-line" />
          <line x1={valueX(centerMean, 1, 9)} y1="60" x2={valueX(centerMean, 1, 9)} y2="142" class="mean-line" />
          <text x={valueX(centerMode, 1, 9) - 25} y="36">mode</text>
          <text x={valueX(centerMedian, 1, 9) + 7} y="55">median</text>
          <text x={valueX(centerMean, 1, 9) + 7} y="70">mean</text>
        </svg>
      </figure>
      <div class="stats-visual__notes">
        <strong>Example data</strong>
        <p>For 1, 2, 2, 2, 3, 4, {formatNumber(centerOutlier)}, the mode is {formatNumber(centerMode)}, the median is {formatNumber(centerMedian)}, and the mean is {formatNumber(centerMean)}.</p>
        <div class="stats-slider-group" aria-label="Outlier control">
          <label>
            <span>Outlier value: {formatNumber(centerOutlier)}</span>
            <input bind:value={centerOutlier} type="range" min="5" max="9" step="0.5" />
          </label>
        </div>
      </div>
    </div>
  {:else if type === 'boxplot'}
    <div class="stats-visual__layout">
      <figure class="stats-visual__figure" aria-label="Box plot with quartiles">
        <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} role="img">
          <line x1="36" y1="110" x2="284" y2="110" />
          <rect x="92" y="76" width="132" height="68" rx="6" />
          <line x1="154" y1="76" x2="154" y2="144" class="median-line" />
          <line x1="36" y1="92" x2="36" y2="128" />
          <line x1="284" y1="92" x2="284" y2="128" />
          <circle cx="302" cy="110" r="6" />
          <text x="29" y="164">min</text>
          <text x="84" y="164">Q1</text>
          <text x="137" y="164">median</text>
          <text x="213" y="164">Q3</text>
          <text x="268" y="164">max</text>
          <text x="282" y="88">outlier</text>
          <path d="M92 58 H224" class="brace" />
          <text x="130" y="48">IQR</text>
        </svg>
      </figure>
      <div class="stats-visual__notes">
        <strong>Middle 50%</strong>
        <p>The box from Q1 to Q3 is the IQR. It ignores the most extreme tails.</p>
      </div>
    </div>
  {:else if type === 'correlation'}
    <div class="stats-mini-grid">
      {#each Object.entries(correlationSets) as [label, points]}
        <figure class="stats-mini-chart" aria-label={`${label} correlation scatter plot`}>
          <svg viewBox="0 0 176 154" role="img">
            <line x1="16" y1="136" x2="164" y2="136" />
            <line x1="16" y1="16" x2="16" y2="136" />
            {#each points as point}
              <circle cx={point[0]} cy={point[1]} r="5" />
            {/each}
          </svg>
          <figcaption>{label}</figcaption>
        </figure>
      {/each}
    </div>
  {:else if type === 'random-variables'}
    <div class="stats-mini-grid">
      <figure class="stats-mini-chart">
        <svg viewBox="0 0 176 154" role="img" aria-label="PMF bars">
          <line x1="18" y1="132" x2="160" y2="132" />
          {#each pmfBars as value, index}
            {@const height = barHeight(value, 0.32, 92)}
            <rect x={30 + index * 20} y={132 - height} width="14" height={height} rx="4" />
          {/each}
        </svg>
        <figcaption>PMF</figcaption>
      </figure>
      <figure class="stats-mini-chart">
        <svg viewBox="0 0 176 154" role="img" aria-label="PDF density curve">
          <line x1="18" y1="132" x2="160" y2="132" />
          <polyline points={makeNormalPath(140, 140, 2.5, 0, 1)} transform="translate(18 -2)" />
          <path d="M60 132 C76 58, 100 58, 116 132 Z" class="area-fill" />
        </svg>
        <figcaption>PDF</figcaption>
      </figure>
      <figure class="stats-mini-chart">
        <svg viewBox="0 0 176 154" role="img" aria-label="CDF curve">
          <line x1="18" y1="132" x2="160" y2="132" />
          <polyline points={cdfPath} transform="scale(0.44 0.78) translate(40 12)" />
        </svg>
        <figcaption>CDF</figcaption>
      </figure>
    </div>
  {:else if type === 'distribution-family'}
    <div class="stats-visual-stack">
      <div class="stats-mini-grid four">
        <figure class="stats-mini-chart">
          <svg viewBox="0 0 176 154" role="img" aria-label="Bernoulli distribution bars">
            <line x1="28" y1="132" x2="148" y2="132" />
            {#each bernoulliBars as value, index}
              {@const height = barHeight(value, 1, 92)}
              <rect x={50 + index * 50} y={132 - height} width="28" height={height} rx="5" />
              <text x={64 + index * 50} y={126 - height}>{formatNumber(value)}</text>
              <text x={64 + index * 50} y="146">{index}</text>
            {/each}
          </svg>
          <figcaption>Bernoulli</figcaption>
        </figure>
        <figure class="stats-mini-chart">
          <svg viewBox="0 0 176 154" role="img" aria-label="Binomial distribution bars">
            <line x1="18" y1="132" x2="160" y2="132" />
            {#each interactiveBinomialBars as value, index}
              {@const height = barHeight(value, maxInteractiveBinomial, 92)}
              <rect x={26 + index * 18} y={132 - height} width="12" height={height} rx="4" />
              <text x={32 + index * 18} y="146">{index}</text>
            {/each}
          </svg>
          <figcaption>Binomial</figcaption>
        </figure>
        <figure class="stats-mini-chart">
          <svg viewBox="0 0 176 154" role="img" aria-label="Uniform distribution rectangle">
            <line x1="24" y1="132" x2="152" y2="132" />
            <path d="M38 132 V58 H138 V132" class="uniform-shape" />
          </svg>
          <figcaption>Uniform</figcaption>
        </figure>
        <figure class="stats-mini-chart">
          <svg viewBox="0 0 176 154" role="img" aria-label="Normal distribution curve">
            <line x1="18" y1="132" x2="160" y2="132" />
            <polyline points={makeNormalPath(140, 140, 2.5, 0, 1)} transform="translate(18 -2)" />
          </svg>
          <figcaption>Normal</figcaption>
        </figure>
      </div>
      <div class="stats-visual__notes compact">
        <strong>One probability, two shapes</strong>
        <p>Move <math><mi>p</mi></math> to see one Bernoulli trial and a 6-trial Binomial distribution change together.</p>
        <div class="stats-slider-group" aria-label="Distribution probability control">
          <label>
            <span>Success chance <math><mi>p</mi></math>: {formatNumber(probability)}</span>
            <input bind:value={probability} type="range" min="0.05" max="0.95" step="0.05" />
          </label>
        </div>
      </div>
    </div>
  {:else if type === 'venn'}
    <div class="stats-visual__layout">
      <figure class="stats-visual__figure" aria-label="Venn diagram of union and intersection">
        <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} role="img">
          <rect x="24" y="20" width="272" height="142" rx="10" class="sample-space" />
          <circle cx={eventACx} cy="92" r="54" class="event-a" />
          <circle cx={eventBCx} cy="92" r="54" class="event-b" />
          <ellipse cx={intersectionCx} cy="92" rx={intersectionRx} ry="48" class="intersection" />
          <text x={eventACx - 36} y="95">A</text>
          <text x={eventBCx + 36} y="95">B</text>
          <text x={intersectionCx} y="95">A&#x2229;B</text>
          <text x="33" y="40">S</text>
          <text x="95" y="172">A&#x222A;B is everything in either circle</text>
        </svg>
      </figure>
      <div class="stats-visual__notes">
        <strong>Region thinking</strong>
        <p>Union includes both circles. Intersection is only the overlap.</p>
        <div class="stats-slider-group" aria-label="Event overlap control">
          <label>
            <span>Overlap: {Math.round(vennOverlap * 100)}%</span>
            <input bind:value={vennOverlap} type="range" min="0.15" max="0.85" step="0.05" />
          </label>
        </div>
      </div>
    </div>
  {/if}
</section>

<style>
  .stats-visual {
    box-shadow: 0 8px 0 rgba(124, 58, 237, 0.12);
  }

  .stats-visual__layout {
    display: grid;
    grid-template-columns: minmax(290px, 1fr) minmax(220px, 0.72fr);
    gap: 18px;
    align-items: stretch;
  }

  .stats-visual__figure,
  .stats-mini-chart {
    display: grid;
    place-items: center;
    margin: 0;
    border: 1px solid var(--line);
    border-radius: 8px;
    background: var(--cream);
  }

  .stats-visual__figure svg,
  .stats-mini-chart svg {
    width: min(100%, 420px);
    height: auto;
    padding: 14px;
  }

  .stats-visual__notes {
    display: grid;
    align-content: center;
    gap: 10px;
    border: 1px solid var(--line);
    border-radius: 8px;
    padding: 16px;
    background: #fbfdfd;
  }

  .stats-visual__notes.compact {
    align-content: start;
  }

  .stats-visual__notes strong {
    color: var(--ink);
    font-family: var(--font-display);
    font-size: 1.2rem;
  }

  .stats-visual-stack {
    display: grid;
    gap: 14px;
  }

  .stats-slider-group {
    display: grid;
    gap: 12px;
    margin-top: 2px;
  }

  .stats-slider-group label {
    display: grid;
    gap: 7px;
    color: var(--ink);
    font-weight: 850;
  }

  .stats-slider-group span {
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 0.92rem;
  }

  .stats-slider-group input[type='range'] {
    width: 100%;
    accent-color: var(--violet);
    cursor: pointer;
  }

  .stats-mini-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 12px;
  }

  .stats-mini-grid.four {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  .stats-mini-chart {
    gap: 4px;
    padding-bottom: 10px;
  }

  .stats-mini-chart figcaption {
    color: var(--ink);
    font-weight: 850;
  }

  svg line,
  svg rect,
  svg circle,
  svg ellipse,
  svg polyline,
  svg path {
    vector-effect: non-scaling-stroke;
  }

  svg line {
    stroke: #17202a;
    stroke-width: 1.4;
  }

  svg rect {
    fill: var(--teal);
  }

  svg circle {
    fill: var(--violet);
  }

  svg polyline {
    fill: none;
    stroke: var(--orange);
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-width: 4;
  }

  svg text {
    fill: var(--ink);
    font-size: 11px;
    font-weight: 800;
    text-anchor: middle;
  }

  .axis-label {
    fill: var(--muted);
  }

  .vertical {
    transform: rotate(-90deg);
  }

  .guide,
  .median-line {
    stroke: var(--violet);
    stroke-dasharray: 4 4;
  }

  .mean-line {
    stroke: var(--orange);
    stroke-dasharray: 4 4;
  }

  .mode-line {
    stroke: var(--teal);
    stroke-dasharray: 4 4;
  }

  .tail-path,
  .brace {
    fill: none;
    stroke: var(--orange);
    stroke-dasharray: 5 5;
    stroke-width: 2;
  }

  .area-fill {
    fill: rgba(15, 118, 110, 0.2);
    stroke: none;
  }

  .uniform-shape {
    fill: rgba(15, 118, 110, 0.16);
    stroke: var(--teal);
    stroke-width: 4;
  }

  .sample-space {
    fill: #ffffff;
    stroke: #a7b4bd;
    stroke-width: 1.5;
  }

  .event-a {
    fill: rgba(15, 118, 110, 0.28);
    stroke: var(--teal);
    stroke-width: 2;
  }

  .event-b {
    fill: rgba(249, 115, 22, 0.26);
    stroke: var(--orange);
    stroke-width: 2;
  }

  .intersection {
    fill: rgba(124, 58, 237, 0.34);
    stroke: var(--violet);
    stroke-width: 2;
  }

  @media (max-width: 860px) {
    .stats-visual__layout,
    .stats-mini-grid,
    .stats-mini-grid.four {
      grid-template-columns: 1fr;
    }
  }
</style>
