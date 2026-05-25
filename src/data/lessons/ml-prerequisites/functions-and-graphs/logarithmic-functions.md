---
title: Logarithmic Functions
courseId: ml-prerequisites
slug: logarithmic-functions
module: Functions and Graphs
moduleOrder: 2
order: 4
durationMinutes: 17
level: beginner
summary: Learn how y = log(x) grows slowly and reverses exponential growth.
outcomes:
  - Recognize the logarithmic curve
  - Explain why logs grow slowly
  - Connect logs to exponents
  - Understand why logs compress scale
check:
  question: >-
    What does <math aria-label="y equals log of x"><mi>y</mi><mo>=</mo><mi>log</mi><mo>(</mo><mi>x</mi><mo>)</mo></math> ask?
  options:
    - >-
      What exponent produces <math aria-label="x"><mi>x</mi></math>?
    - >-
      What number plus <math aria-label="x"><mi>x</mi></math> equals zero?
    - >-
      What is <math aria-label="x squared"><msup><mi>x</mi><mn>2</mn></msup></math>?
  answer: Exponent question
  answerIndex: 0
  explanation: >-
    A logarithm returns the exponent needed to reach <math aria-label="x"><mi>x</mi></math> from the chosen base.
checks:
  - question: >-
      If <math aria-label="ten squared equals one hundred"><msup><mn>10</mn><mn>2</mn></msup><mo>=</mo><mn>100</mn></math>, what is <math aria-label="log base ten of one hundred"><msub><mi>log</mi><mn>10</mn></msub><mo>(</mo><mn>100</mn><mo>)</mo></math>?
    options:
      - >-
        <math aria-label="two"><mn>2</mn></math>
      - >-
        <math aria-label="ten"><mn>10</mn></math>
      - >-
        <math aria-label="one hundred"><mn>100</mn></math>
    answer: "2"
    answerIndex: 0
    explanation: >-
      The log reverses the exponent: <math aria-label="ten to the second equals one hundred"><msup><mn>10</mn><mn>2</mn></msup><mo>=</mo><mn>100</mn></math>, so the log answer is <math aria-label="two"><mn>2</mn></math>.
    chapterOrder: 1
  - question: >-
      Which input is allowed for <math aria-label="log of x"><mi>log</mi><mo>(</mo><mi>x</mi><mo>)</mo></math> in the usual real-number graph?
    options:
      - >-
        <math aria-label="x greater than zero"><mi>x</mi><mo>&gt;</mo><mn>0</mn></math>
      - >-
        <math aria-label="x equals zero"><mi>x</mi><mo>=</mo><mn>0</mn></math>
      - >-
        <math aria-label="x less than zero"><mi>x</mi><mo>&lt;</mo><mn>0</mn></math>
    answer: x greater than zero
    answerIndex: 0
    explanation: >-
      Real logarithms need positive inputs, so the graph stays to the right of <math aria-label="x equals zero"><mi>x</mi><mo>=</mo><mn>0</mn></math>.
    chapterOrder: 2
  - question: >-
      What does a logarithm do to a very wide numeric scale?
    options:
      - >-
        It compresses the scale.
      - >-
        It makes all values equal.
      - >-
        It always squares the values.
    answer: Compresses scale
    answerIndex: 0
    explanation: >-
      Logs turn multiplicative jumps into smaller additive jumps, which makes large ranges easier to compare.
    chapterOrder: 3
  - question: >-
      Which function reverses an exponential such as <math aria-label="y equals a to the x"><mi>y</mi><mo>=</mo><msup><mi>a</mi><mi>x</mi></msup></math>?
    options:
      - >-
        <math aria-label="logarithm"><mi>log</mi></math>
      - >-
        <math aria-label="square"><msup><mi>x</mi><mn>2</mn></msup></math>
      - >-
        <math aria-label="maximum"><mi>max</mi></math>
    answer: logarithm
    answerIndex: 0
    explanation: >-
      Exponentials and logarithms undo each other when they use matching bases.
    chapterOrder: 4
---

<anibas-page title="The inverse of exponential growth" kind="definition"></anibas-page>

A logarithmic function is often written as:

<math display="block" aria-label="y equals log of x">
  <mi>y</mi>
  <mo>=</mo>
  <mi>log</mi>
  <mo>(</mo>
  <mi>x</mi>
  <mo>)</mo>
</math>

It asks: what exponent gives us <math><mi>x</mi></math>?

<anibas-page title="Connect logs to powers" kind="example"></anibas-page>

If:

<math display="block" aria-label="ten squared equals one hundred">
  <msup><mn>10</mn><mn>2</mn></msup>
  <mo>=</mo>
  <mn>100</mn>
</math>

Then:

<math display="block" aria-label="log base ten of one hundred equals two">
  <msub><mi>log</mi><mn>10</mn></msub>
  <mo>(</mo>
  <mn>100</mn>
  <mo>)</mo>
  <mo>=</mo>
  <mn>2</mn>
</math>

Both statements describe the same relationship from opposite directions.

<anibas-page title="Shape of the graph" kind="info"></anibas-page>

The graph of <math><mi>y</mi><mo>=</mo><mi>log</mi><mo>(</mo><mi>x</mi><mo>)</mo></math> grows quickly at first, then slows down.

The input must be positive:

<math display="block" aria-label="x greater than zero">
  <mi>x</mi>
  <mo>&gt;</mo>
  <mn>0</mn>
</math>

That is why the graph approaches the y-axis but does not cross it.

<anibas-page title="Slide x through log" kind="interactive-logarithmic-lab"></anibas-page>

Use the lab below to move the positive input. Notice that values below <math><mn>1</mn></math> produce negative log outputs, <math><mi>log</mi><mo>(</mo><mn>1</mn><mo>)</mo><mo>=</mo><mn>0</mn></math>, and bigger values grow slowly.

<anibas-page title="Why ML cares" kind="example"></anibas-page>

Logs compress scale. For example, changing from 10 to 100 and changing from 100 to 1000 are both one step in base-10 log scale.

Logs also appear in losses:

<math display="block" aria-label="negative log p">
  <mo>-</mo>
  <mi>log</mi>
  <mo>(</mo>
  <mi>p</mi>
  <mo>)</mo>
</math>

If a model assigns a low probability <math><mi>p</mi></math> to the correct answer, the negative log loss becomes large.
