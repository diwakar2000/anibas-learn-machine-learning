---
title: Logarithms
courseId: ml-prerequisites
slug: logarithms
module: Algebra
moduleOrder: 1
order: 2
durationMinutes: 18
level: beginner
summary: Learn logs as the reverse of exponents and see why they help with scale, growth, and loss functions.
outcomes:
  - Read log notation
  - Convert between exponent and log form
  - Understand common log bases
  - Recognize logs in machine learning
check:
  question: >-
    What does <math aria-label="log base two of eight"><msub><mi>log</mi><mn>2</mn></msub><mo>(</mo><mn>8</mn><mo>)</mo></math> equal?
  options:
    - >-
      <math aria-label="two"><mn>2</mn></math>
    - >-
      <math aria-label="three"><mn>3</mn></math>
    - >-
      <math aria-label="eight"><mn>8</mn></math>
  answer: "3"
  answerIndex: 1
  explanation: >-
    <math aria-label="log base two of eight"><msub><mi>log</mi><mn>2</mn></msub><mo>(</mo><mn>8</mn><mo>)</mo></math> asks, <math aria-label="two to what power equals eight"><msup><mn>2</mn><mo>?</mo></msup><mo>=</mo><mn>8</mn></math>? The answer is <math aria-label="three"><mn>3</mn></math>.
checks:
  - question: >-
      What question does <math aria-label="log base b of x"><msub><mi>log</mi><mi>b</mi></msub><mo>(</mo><mi>x</mi><mo>)</mo></math> ask?
    options:
      - >-
        <math aria-label="b plus question mark equals x"><mi>b</mi><mo>+</mo><mo>?</mo><mo>=</mo><mi>x</mi></math>
      - >-
        <math aria-label="b to what power equals x"><msup><mi>b</mi><mo>?</mo></msup><mo>=</mo><mi>x</mi></math>
      - >-
        <math aria-label="x divided by question mark equals b"><mi>x</mi><mo>&#x00F7;</mo><mo>?</mo><mo>=</mo><mi>b</mi></math>
    answer: b to what power equals x?
    answerIndex: 1
    explanation: A logarithm returns the exponent needed to reach a number from a base.
    chapterOrder: 1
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
    explanation: The logarithm reverses the exponent, so it returns 2.
    chapterOrder: 2
  - question: >-
      Which log base appears often with <math aria-label="e"><mi>e</mi></math>?
    options:
      - >-
        Natural log, <math aria-label="natural log"><mi>ln</mi></math>
      - Square log
      - Zero log
    answer: Natural log
    answerIndex: 0
    explanation: >-
      Natural log, written <math aria-label="natural log"><mi>ln</mi></math>, uses <math aria-label="e"><mi>e</mi></math> as its base.
    chapterOrder: 3
  - question: Why can logs be useful with very large values?
    options:
      - They compress scale
      - They delete all errors
      - They make every number negative
    answer: They compress scale
    explanation: Logs turn multiplicative changes into smaller additive changes, making wide ranges easier to work with.
    chapterOrder: 4
---

<anibas-page title="Logs undo powers" kind="definition"></anibas-page>

A logarithm is the reverse question of an exponent.

<math display="block" aria-label="two cubed equals eight">
  <msup><mn>2</mn><mn>3</mn></msup>
  <mo>=</mo>
  <mn>8</mn>
</math>

So:

<math display="block" aria-label="log base two of eight equals three">
  <msub><mi>log</mi><mn>2</mn></msub>
  <mo>(</mo>
  <mn>8</mn>
  <mo>)</mo>
  <mo>=</mo>
  <mn>3</mn>
</math>

Read it as: two to what power equals eight?

<anibas-page title="Move between forms" kind="example"></anibas-page>

Exponent form:

<math display="block" aria-label="ten squared equals one hundred">
  <msup><mn>10</mn><mn>2</mn></msup>
  <mo>=</mo>
  <mn>100</mn>
</math>

Log form:

<math display="block" aria-label="log base ten of one hundred equals two">
  <msub><mi>log</mi><mn>10</mn></msub>
  <mo>(</mo>
  <mn>100</mn>
  <mo>)</mo>
  <mo>=</mo>
  <mn>2</mn>
</math>

Both statements say the same relationship in different directions.

<anibas-page title="Common bases" kind="info"></anibas-page>

Base 10 logs are useful when numbers grow by powers of 10.

<math display="block" aria-label="log base ten of one thousand equals three">
  <msub><mi>log</mi><mn>10</mn></msub>
  <mo>(</mo>
  <mn>1000</mn>
  <mo>)</mo>
  <mo>=</mo>
  <mn>3</mn>
</math>

Natural log uses the number <math><mi>e</mi></math> as its base and is written as:

<math display="block" aria-label="natural log of x equals log base e of x">
  <mi>ln</mi>
  <mo>(</mo>
  <mi>x</mi>
  <mo>)</mo>
  <mo>=</mo>
  <msub><mi>log</mi><mi>e</mi></msub>
  <mo>(</mo>
  <mi>x</mi>
  <mo>)</mo>
</math>

Natural log appears often in probability and loss functions.

<anibas-page title="Why ML cares" kind="example"></anibas-page>

Logs compress large ranges. If one feature ranges from 1 to 1,000,000, its log range is much easier to compare.

Logs also appear in losses that reward confident correct predictions and punish confident wrong predictions.

<math display="block" aria-label="negative log of probability">
  <mo>-</mo>
  <mi>ln</mi>
  <mo>(</mo>
  <mi>p</mi>
  <mo>)</mo>
</math>

Here <math><mi>p</mi></math> is the probability assigned to the correct answer. Higher probability gives a smaller loss.
