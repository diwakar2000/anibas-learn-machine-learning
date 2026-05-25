---
title: Integrals
courseId: ml-prerequisites
slug: integrals
module: Calculus
moduleOrder: 5
order: 6
durationMinutes: 26
level: advanced
summary: Learn integrals lightly as area under a curve, definite integrals, and the intuition behind probability density.
outcomes:
  - Explain integrals as accumulated area
  - Read definite integral notation
  - Connect area under a curve to probability
  - Understand why integrals matter later in ML
check:
  question: >-
    What does a definite integral such as <math aria-label="integral from a to b f x d x"><msubsup><mo>&#x222B;</mo><mi>a</mi><mi>b</mi></msubsup><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mi>d</mi><mi>x</mi></math> represent?
  options:
    - >-
      Accumulated area under the curve from <math aria-label="a"><mi>a</mi></math> to <math aria-label="b"><mi>b</mi></math>.
    - >-
      The slope at exactly one point.
    - >-
      The number of parameters in a model.
  answer: accumulated area
  answerIndex: 0
  explanation: >-
    A definite integral adds up tiny slices of area under a function over an interval.
checks:
  - question: >-
      Which symbol is used for an integral?
    options:
      - >-
        <math aria-label="integral symbol"><mo>&#x222B;</mo></math>
      - >-
        <math aria-label="nabla"><mo>&#x2207;</mo></math>
      - >-
        <math aria-label="partial"><mo>&#x2202;</mo></math>
    answer: integral
    answerIndex: 0
    explanation: >-
      The long S-shaped symbol <math aria-label="integral"><mo>&#x222B;</mo></math> means integral, which you can think of as summing tiny pieces.
    chapterOrder: 1
  - question: >-
      For a probability density <math aria-label="p of x"><mi>p</mi><mo>(</mo><mi>x</mi><mo>)</mo></math>, what should the total area <math aria-label="integral p of x d x"><mo>&#x222B;</mo><mi>p</mi><mo>(</mo><mi>x</mi><mo>)</mo><mi>d</mi><mi>x</mi></math> be?
    options:
      - >-
        <math aria-label="one"><mn>1</mn></math>
      - >-
        <math aria-label="zero"><mn>0</mn></math>
      - >-
        <math aria-label="negative one"><mo>-</mo><mn>1</mn></math>
    answer: "1"
    answerIndex: 0
    explanation: >-
      Total probability is <math aria-label="one"><mn>1</mn></math>, so the total area under a probability density curve is <math aria-label="one"><mn>1</mn></math>.
    chapterOrder: 3
  - question: >-
      At the beginning of ML, why do we revise integrals lightly?
    options:
      - >-
        They are most useful later for probability and density.
      - >-
        They replace derivatives in gradient descent.
      - >-
        They make all matrices invertible.
    answer: probability later
    answerIndex: 0
    explanation: >-
      Integrals become important when probability is represented as area under density curves.
    chapterOrder: 4
---

<anibas-page title="Area under a curve" kind="definition"></anibas-page>

An integral measures accumulation. The simplest intuition is area under a curve.

<math display="block" aria-label="integral from a to b f x d x">
  <msubsup><mo>&#x222B;</mo><mi>a</mi><mi>b</mi></msubsup>
  <mi>f</mi>
  <mo>(</mo>
  <mi>x</mi>
  <mo>)</mo>
  <mi>d</mi>
  <mi>x</mi>
</math>

Read this as: add up the area under <math><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo></math> from <math><mi>a</mi></math> to <math><mi>b</mi></math>.

The <math><mi>d</mi><mi>x</mi></math> means tiny slices in the <math><mi>x</mi></math> direction.

<anibas-page title="Tiny slices" kind="info"></anibas-page>

Imagine cutting the area under a curve into very thin rectangles. Each rectangle has:

- height from the function value
- tiny width <math><mi>d</mi><mi>x</mi></math>

The integral adds all those tiny rectangles.

<math display="block" aria-label="area approximately sum of heights times widths">
  <mtext>area</mtext>
  <mo>&#x2248;</mo>
  <munderover><mo>&#x2211;</mo><mi>i</mi><mi>n</mi></munderover>
  <mi>f</mi>
  <mo>(</mo>
  <msub><mi>x</mi><mi>i</mi></msub>
  <mo>)</mo>
  <mo>&#x0394;</mo>
  <mi>x</mi>
</math>

As the rectangles get thinner, the approximation becomes the integral.

<anibas-page title="Basic definite integral" kind="example"></anibas-page>

For a constant function <math><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mn>2</mn></math> from <math><mn>0</mn></math> to <math><mn>3</mn></math>, the area is a rectangle.

<math display="block" aria-label="integral from zero to three of two d x equals six">
  <msubsup><mo>&#x222B;</mo><mn>0</mn><mn>3</mn></msubsup>
  <mn>2</mn>
  <mi>d</mi>
  <mi>x</mi>
  <mo>=</mo>
  <mn>6</mn>
</math>

The height is <math><mn>2</mn></math> and the width is <math><mn>3</mn></math>, so the area is <math><mn>2</mn><mo>&#x00D7;</mo><mn>3</mn><mo>=</mo><mn>6</mn></math>.

<anibas-page title="Probability density intuition" kind="example"></anibas-page>

In probability, a density curve spreads probability across possible values.

The total area under a probability density is:

<math display="block" aria-label="integral of p x d x equals one">
  <msubsup><mo>&#x222B;</mo><mrow><mo>-</mo><mi>&#x221E;</mi></mrow><mi>&#x221E;</mi></msubsup>
  <mi>p</mi>
  <mo>(</mo>
  <mi>x</mi>
  <mo>)</mo>
  <mi>d</mi>
  <mi>x</mi>
  <mo>=</mo>
  <mn>1</mn>
</math>

This means all possible outcomes together have probability 1.

<anibas-page title="Why ML cares" kind="info"></anibas-page>

Integrals are less urgent than derivatives when you first learn ML, because gradient descent uses derivatives directly.

But integrals become useful when you study probability distributions, expected values, Bayesian models, and continuous uncertainty.

For now, keep the core picture: an integral is accumulated area, and probability density uses area to represent probability.
