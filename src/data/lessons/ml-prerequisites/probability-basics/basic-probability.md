---
title: Basic Probability
courseId: ml-prerequisites
slug: basic-probability
module: Probability Basics
moduleOrder: 8
order: 1
durationMinutes: 24
level: beginner
summary: Learn sample spaces, events, event probability, complements, unions, and intersections.
outcomes:
  - Define sample space and events
  - Read probability notation P(A)
  - Use complement probability
  - Distinguish union and intersection
check:
  question: >-
    What does <math aria-label="P of A"><mi>P</mi><mo>(</mo><mi>A</mi><mo>)</mo></math> mean?
  options:
    - >-
      The probability that event <math aria-label="A"><mi>A</mi></math> happens.
    - >-
      The number of parameters in <math aria-label="A"><mi>A</mi></math>.
    - >-
      The derivative of <math aria-label="A"><mi>A</mi></math>.
  answer: probability of A
  answerIndex: 0
  explanation: >-
    <math aria-label="P of A"><mi>P</mi><mo>(</mo><mi>A</mi><mo>)</mo></math> is the probability of event <math aria-label="A"><mi>A</mi></math>.
checks:
  - question: >-
      What is a sample space?
    options:
      - >-
        The set of all possible outcomes.
      - >-
        One selected outcome only.
      - >-
        The average of a dataset.
    answer: all possible outcomes
    answerIndex: 0
    explanation: >-
      The sample space contains everything that could happen in the experiment.
    chapterOrder: 1
  - question: >-
      If <math aria-label="P of A equals zero point seven"><mi>P</mi><mo>(</mo><mi>A</mi><mo>)</mo><mo>=</mo><mn>0.7</mn></math>, what is <math aria-label="P of A complement"><mi>P</mi><mo>(</mo><msup><mi>A</mi><mi>c</mi></msup><mo>)</mo></math>?
    options:
      - >-
        <math aria-label="zero point three"><mn>0.3</mn></math>
      - >-
        <math aria-label="zero point seven"><mn>0.7</mn></math>
      - >-
        <math aria-label="one point seven"><mn>1.7</mn></math>
    answer: "0.3"
    answerIndex: 0
    explanation: >-
      The complement rule is <math aria-label="P of A complement equals one minus P of A"><mi>P</mi><mo>(</mo><msup><mi>A</mi><mi>c</mi></msup><mo>)</mo><mo>=</mo><mn>1</mn><mo>-</mo><mi>P</mi><mo>(</mo><mi>A</mi><mo>)</mo></math>, so <math aria-label="one minus zero point seven equals zero point three"><mn>1</mn><mo>-</mo><mn>0.7</mn><mo>=</mo><mn>0.3</mn></math>.
    chapterOrder: 2
  - question: >-
      Which notation means <em>A or B</em>?
    options:
      - >-
        <math aria-label="A union B"><mi>A</mi><mo>&#x222A;</mo><mi>B</mi></math>
      - >-
        <math aria-label="A intersection B"><mi>A</mi><mo>&#x2229;</mo><mi>B</mi></math>
      - >-
        <math aria-label="A complement"><msup><mi>A</mi><mi>c</mi></msup></math>
    answer: union
    answerIndex: 0
    explanation: >-
      Union means one event, the other event, or both.
    chapterOrder: 3
  - question: >-
      Which notation means <em>A and B</em>?
    options:
      - >-
        <math aria-label="A intersection B"><mi>A</mi><mo>&#x2229;</mo><mi>B</mi></math>
      - >-
        <math aria-label="A union B"><mi>A</mi><mo>&#x222A;</mo><mi>B</mi></math>
      - >-
        <math aria-label="P of A"><mi>P</mi><mo>(</mo><mi>A</mi><mo>)</mo></math>
    answer: intersection
    answerIndex: 0
    explanation: >-
      Intersection means both events happen together.
    chapterOrder: 3
---

<anibas-page title="Sample space and events" kind="definition"></anibas-page>

Probability starts with possible outcomes.

The sample space is the set of all possible outcomes. It is often written as <math><mi>S</mi></math> or <math><mi>&#x03A9;</mi></math>.

An event is a set of outcomes inside the sample space.

Example: if you roll one die, the sample space is:

<math display="block" aria-label="sample space equals one two three four five six">
  <mi>S</mi>
  <mo>=</mo>
  <mo>{</mo>
  <mn>1</mn><mo>,</mo><mn>2</mn><mo>,</mo><mn>3</mn><mo>,</mo><mn>4</mn><mo>,</mo><mn>5</mn><mo>,</mo><mn>6</mn>
  <mo>}</mo>
</math>

The event <math><mi>A</mi></math> could be rolling an even number:

<math display="block" aria-label="A equals two four six">
  <mi>A</mi>
  <mo>=</mo>
  <mo>{</mo>
  <mn>2</mn><mo>,</mo><mn>4</mn><mo>,</mo><mn>6</mn>
  <mo>}</mo>
</math>

<anibas-page title="Probability of an event" kind="definition"></anibas-page>

The probability of event <math><mi>A</mi></math> is written:

<math display="block" aria-label="P of A">
  <mi>P</mi>
  <mo>(</mo>
  <mi>A</mi>
  <mo>)</mo>
</math>

If outcomes are equally likely:

<math display="block" aria-label="P of A equals favorable outcomes over total outcomes">
  <mi>P</mi><mo>(</mo><mi>A</mi><mo>)</mo>
  <mo>=</mo>
  <mfrac>
    <mtext>favorable outcomes</mtext>
    <mtext>total outcomes</mtext>
  </mfrac>
</math>

For rolling an even number:

<math display="block" aria-label="P of A equals three over six equals one half">
  <mi>P</mi><mo>(</mo><mi>A</mi><mo>)</mo>
  <mo>=</mo>
  <mfrac><mn>3</mn><mn>6</mn></mfrac>
  <mo>=</mo>
  <mfrac><mn>1</mn><mn>2</mn></mfrac>
</math>

<anibas-page title="Complement" kind="definition"></anibas-page>

The complement of <math><mi>A</mi></math> means <em>not A</em>. It is written:

<math display="block" aria-label="A complement">
  <msup><mi>A</mi><mi>c</mi></msup>
</math>

The complement rule is:

<math display="block" aria-label="P of A complement equals one minus P of A">
  <mi>P</mi>
  <mo>(</mo>
  <msup><mi>A</mi><mi>c</mi></msup>
  <mo>)</mo>
  <mo>=</mo>
  <mn>1</mn>
  <mo>-</mo>
  <mi>P</mi>
  <mo>(</mo>
  <mi>A</mi>
  <mo>)</mo>
</math>

This works because either <math><mi>A</mi></math> happens or it does not.

<anibas-page title="Union and intersection" kind="definition"></anibas-page>

Union means <em>A or B</em>:

<math display="block" aria-label="A union B">
  <mi>A</mi>
  <mo>&#x222A;</mo>
  <mi>B</mi>
</math>

Intersection means <em>A and B</em>:

<math display="block" aria-label="A intersection B">
  <mi>A</mi>
  <mo>&#x2229;</mo>
  <mi>B</mi>
</math>

In ML terms, intersections are useful when you care about two conditions together, such as:

<math display="block" aria-label="image is blurry and prediction is wrong">
  <mtext>image is blurry</mtext>
  <mo>&#x2229;</mo>
  <mtext>prediction is wrong</mtext>
</math>

<anibas-page title="Venn diagram picture" kind="visual-venn"></anibas-page>

The diagram below turns union and intersection into regions. This is often easier than memorizing the symbols alone.
