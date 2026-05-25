---
title: Variance and Important Distributions
courseId: ml-prerequisites
slug: variance-and-distributions
module: Probability Basics
moduleOrder: 8
order: 5
durationMinutes: 34
level: beginner
summary: Learn variance, standard deviation, and the distributions most useful at the beginning of machine learning.
outcomes:
  - Explain variance and standard deviation
  - Recognize uniform, Bernoulli, Binomial, Normal, standard Normal, and Multinomial distributions
  - Identify Bernoulli, Binomial, and Normal as early ML priorities
  - Connect distributions to modeling assumptions
check:
  question: >-
    What does variance measure?
  options:
    - >-
      Spread around the expected value.
    - >-
      Only the largest value.
    - >-
      The probability of the complement.
  answer: spread
  answerIndex: 0
  explanation: >-
    Variance measures how much a random variable tends to vary around its expected value.
checks:
  - question: >-
      Which formula gives standard deviation?
    options:
      - >-
        <math aria-label="sigma equals square root of variance of X"><mi>&#x03C3;</mi><mo>=</mo><msqrt><mrow><mi>Var</mi><mo>(</mo><mi>X</mi><mo>)</mo></mrow></msqrt></math>
      - >-
        <math aria-label="sigma equals variance squared"><mi>&#x03C3;</mi><mo>=</mo><msup><mrow><mi>Var</mi><mo>(</mo><mi>X</mi><mo>)</mo></mrow><mn>2</mn></msup></math>
      - >-
        <math aria-label="sigma equals one minus P A"><mi>&#x03C3;</mi><mo>=</mo><mn>1</mn><mo>-</mo><mi>P</mi><mo>(</mo><mi>A</mi><mo>)</mo></math>
    answer: standard deviation formula
    answerIndex: 0
    explanation: >-
      Standard deviation is the square root of variance, which brings spread back to the original unit scale.
    chapterOrder: 1
  - question: >-
      Which distribution models one yes/no trial?
    options:
      - >-
        Bernoulli distribution
      - >-
        Normal distribution
      - >-
        Multinomial distribution
    answer: Bernoulli
    answerIndex: 0
    explanation: >-
      Bernoulli is for one binary outcome, such as click/no click or true/false.
    chapterOrder: 3
  - question: >-
      Which distribution is most associated with bell-shaped continuous data?
    options:
      - >-
        Normal distribution
      - >-
        Bernoulli distribution
      - >-
        Binomial distribution
    answer: Normal
    answerIndex: 0
    explanation: >-
      The Normal distribution is the familiar bell-shaped distribution used throughout statistics and ML.
    chapterOrder: 5
  - question: >-
      Which three distributions are especially important at the beginning of ML?
    options:
      - >-
        Bernoulli, Binomial, and Normal
      - >-
        Uniform, Multinomial, and only CDF
      - >-
        Complement, Union, and Intersection
    answer: key beginner distributions
    answerIndex: 0
    explanation: >-
      Bernoulli, Binomial, and Normal appear early and often in classification, counting, noise, and modeling assumptions.
    chapterOrder: 6
---

<anibas-page title="Variance" kind="definition"></anibas-page>

Expected value tells the center. Variance tells the spread.

<math display="block" aria-label="variance of X">
  <mi>Var</mi>
  <mo>(</mo>
  <mi>X</mi>
  <mo>)</mo>
</math>

If values stay close to the expected value, variance is small. If values are widely spread, variance is large.

One common formula is:

<math display="block" aria-label="variance equals expected value of X minus expected X squared">
  <mi>Var</mi><mo>(</mo><mi>X</mi><mo>)</mo>
  <mo>=</mo>
  <mi>E</mi>
  <mo>[</mo>
  <msup>
    <mrow><mo>(</mo><mi>X</mi><mo>-</mo><mi>E</mi><mo>[</mo><mi>X</mi><mo>]</mo><mo>)</mo></mrow>
    <mn>2</mn>
  </msup>
  <mo>]</mo>
</math>

<anibas-page title="Standard deviation" kind="definition"></anibas-page>

Standard deviation is the square root of variance:

<math display="block" aria-label="sigma equals square root of variance X">
  <mi>&#x03C3;</mi>
  <mo>=</mo>
  <msqrt>
    <mrow>
      <mi>Var</mi>
      <mo>(</mo>
      <mi>X</mi>
      <mo>)</mo>
    </mrow>
  </msqrt>
</math>

Standard deviation is easier to interpret because it uses the same units as the original variable.

<anibas-page title="Discrete distributions" kind="info"></anibas-page>

Bernoulli distribution models one yes/no event:

<math display="block" aria-label="X follows Bernoulli p">
  <mi>X</mi>
  <mo>&#x223C;</mo>
  <mi>Bernoulli</mi>
  <mo>(</mo>
  <mi>p</mi>
  <mo>)</mo>
</math>

Binomial distribution counts successes across repeated Bernoulli trials:

<math display="block" aria-label="X follows Binomial n p">
  <mi>X</mi>
  <mo>&#x223C;</mo>
  <mi>Binomial</mi>
  <mo>(</mo>
  <mi>n</mi>
  <mo>,</mo>
  <mi>p</mi>
  <mo>)</mo>
</math>

Multinomial distribution generalizes counts to more than two categories.

<anibas-page title="Distribution family picture" kind="visual-distribution-family"></anibas-page>

The diagrams below give each distribution a shape: binary bars for Bernoulli, a count mound for Binomial, a flat block for Uniform, and a bell curve for Normal.

<anibas-page title="Continuous distributions" kind="info"></anibas-page>

Uniform distribution gives equal probability density across an interval.

Normal distribution is the bell-shaped distribution:

<math display="block" aria-label="X follows Normal mu sigma squared">
  <mi>X</mi>
  <mo>&#x223C;</mo>
  <mi>Normal</mi>
  <mo>(</mo>
  <mi>&#x03BC;</mi>
  <mo>,</mo>
  <msup><mi>&#x03C3;</mi><mn>2</mn></msup>
  <mo>)</mo>
</math>

The standard Normal distribution has mean 0 and standard deviation 1:

<math display="block" aria-label="Z follows Normal zero one">
  <mi>Z</mi>
  <mo>&#x223C;</mo>
  <mi>Normal</mi>
  <mo>(</mo>
  <mn>0</mn>
  <mo>,</mo>
  <mn>1</mn>
  <mo>)</mo>
</math>

<anibas-page title="Most important early ML distributions" kind="example"></anibas-page>

At the beginning, prioritize these:

1. Bernoulli: one binary outcome.
2. Binomial: count of binary successes.
3. Normal: continuous bell-shaped variation and noise.

Examples:

- Click or no click can be Bernoulli.
- Number of clicks in 100 impressions can be Binomial.
- Measurement noise is often approximated with a Normal distribution.

Distributions are modeling assumptions. They say what kind of randomness you believe generated the data.
