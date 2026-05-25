---
title: Random Variables
courseId: ml-prerequisites
slug: random-variables
module: Probability Basics
moduleOrder: 8
order: 4
durationMinutes: 30
level: beginner
summary: Learn discrete and continuous random variables, PMF, PDF, CDF, and expected value.
outcomes:
  - Distinguish discrete and continuous random variables
  - Read PMF, PDF, and CDF notation
  - Explain expected value E[X]
  - Connect random variables to data and labels
check:
  question: >-
    What does <math aria-label="E of X"><mi>E</mi><mo>[</mo><mi>X</mi><mo>]</mo></math> represent?
  options:
    - >-
      The expected or average value of <math aria-label="X"><mi>X</mi></math>.
    - >-
      The complement of <math aria-label="X"><mi>X</mi></math>.
    - >-
      The maximum possible value only.
  answer: expected value
  answerIndex: 0
  explanation: >-
    Expected value is the probability-weighted average value you expect over many repetitions.
checks:
  - question: >-
      Which random variable type has countable outcomes?
    options:
      - >-
        Discrete random variable
      - >-
        Continuous random variable
      - >-
        Gradient random variable
    answer: discrete
    answerIndex: 0
    explanation: >-
      Discrete random variables take countable values, such as <math aria-label="zero one two"><mn>0</mn><mo>,</mo><mn>1</mn><mo>,</mo><mn>2</mn></math>.
    chapterOrder: 1
  - question: >-
      What does a PMF assign probabilities to?
    options:
      - >-
        Exact discrete values, such as <math aria-label="P of X equals x"><mi>P</mi><mo>(</mo><mi>X</mi><mo>=</mo><mi>x</mi><mo>)</mo></math>.
      - >-
        Only slopes of curves.
      - >-
        Matrix inverses.
    answer: exact discrete values
    answerIndex: 0
    explanation: >-
      A probability mass function gives probabilities for specific values of a discrete random variable.
    chapterOrder: 2
  - question: >-
      What does a CDF usually answer?
    options:
      - >-
        <math aria-label="P of X less than or equal x"><mi>P</mi><mo>(</mo><mi>X</mi><mo>&#x2264;</mo><mi>x</mi><mo>)</mo></math>
      - >-
        <math aria-label="P of X greater than infinity"><mi>P</mi><mo>(</mo><mi>X</mi><mo>&gt;</mo><mi>&#x221E;</mi><mo>)</mo></math>
      - >-
        <math aria-label="d y d x"><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac></math>
    answer: cumulative probability
    answerIndex: 0
    explanation: >-
      The cumulative distribution function gives the probability that <math aria-label="X"><mi>X</mi></math> is at most a chosen value.
    chapterOrder: 5
---

<anibas-page title="Random variables" kind="definition"></anibas-page>

A random variable assigns a number to an uncertain outcome.

For example:

- <math><mi>X</mi></math> could be the number of clicks on an ad.
- <math><mi>Y</mi></math> could be the class label for an image.
- <math><mi>Z</mi></math> could be a user's time spent on a page.

Random variables let probability talk about data numerically.

<anibas-page title="Discrete and continuous" kind="definition"></anibas-page>

A discrete random variable has countable values.

Example:

<math display="block" aria-label="X in zero one two three">
  <mi>X</mi>
  <mo>&#x2208;</mo>
  <mo>{</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo>,</mo><mn>2</mn><mo>,</mo><mn>3</mn><mo>,</mo><mo>&#x2026;</mo><mo>}</mo>
</math>

A continuous random variable can take values on a continuous range.

Example:

<math display="block" aria-label="X is greater than or equal zero">
  <mi>X</mi>
  <mo>&#x2265;</mo>
  <mn>0</mn>
</math>

Time, height, and temperature are often modeled as continuous.

<anibas-page title="PMF and PDF" kind="definition"></anibas-page>

A probability mass function, or PMF, is for discrete random variables:

<math display="block" aria-label="P of X equals x">
  <mi>P</mi>
  <mo>(</mo>
  <mi>X</mi>
  <mo>=</mo>
  <mi>x</mi>
  <mo>)</mo>
</math>

A probability density function, or PDF, is for continuous random variables:

<math display="block" aria-label="f of x">
  <mi>f</mi>
  <mo>(</mo>
  <mi>x</mi>
  <mo>)</mo>
</math>

For a continuous variable, probability comes from area under the density curve:

<math display="block" aria-label="P a less than X less than b equals integral from a to b f x d x">
  <mi>P</mi><mo>(</mo><mi>a</mi><mo>&#x2264;</mo><mi>X</mi><mo>&#x2264;</mo><mi>b</mi><mo>)</mo>
  <mo>=</mo>
  <msubsup><mo>&#x222B;</mo><mi>a</mi><mi>b</mi></msubsup>
  <mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mi>d</mi><mi>x</mi>
</math>

<anibas-page title="PMF, PDF, and CDF picture" kind="visual-random-variables"></anibas-page>

The diagrams below separate the three ideas: bars for exact discrete probabilities, a curve for continuous density, and a rising curve for accumulated probability.

<anibas-page title="CDF" kind="definition"></anibas-page>

The cumulative distribution function, or CDF, is:

<math display="block" aria-label="F of x equals P of X less than or equal x">
  <mi>F</mi>
  <mo>(</mo>
  <mi>x</mi>
  <mo>)</mo>
  <mo>=</mo>
  <mi>P</mi>
  <mo>(</mo>
  <mi>X</mi>
  <mo>&#x2264;</mo>
  <mi>x</mi>
  <mo>)</mo>
</math>

It answers: how much probability has accumulated up to this value?

<anibas-page title="Expected value" kind="example"></anibas-page>

Expected value is the average value you expect over many repetitions.

<math display="block" aria-label="E of X">
  <mi>E</mi>
  <mo>[</mo>
  <mi>X</mi>
  <mo>]</mo>
</math>

For a discrete random variable:

<math display="block" aria-label="E X equals sum x P X equals x">
  <mi>E</mi><mo>[</mo><mi>X</mi><mo>]</mo>
  <mo>=</mo>
  <munderover><mo>&#x2211;</mo><mi>x</mi></munderover>
  <mi>x</mi>
  <mi>P</mi><mo>(</mo><mi>X</mi><mo>=</mo><mi>x</mi><mo>)</mo>
</math>

Expected value is central because many ML losses are averages over examples.
