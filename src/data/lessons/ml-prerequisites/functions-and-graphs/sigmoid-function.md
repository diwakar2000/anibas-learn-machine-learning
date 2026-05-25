---
title: Sigmoid Function
courseId: ml-prerequisites
slug: sigmoid-function
module: Functions and Graphs
moduleOrder: 2
order: 5
durationMinutes: 19
level: beginner
summary: Learn how the sigmoid function squeezes any input into a value between 0 and 1.
outcomes:
  - Read the sigmoid formula
  - Explain why sigmoid outputs stay between 0 and 1
  - Interpret sigmoid as a soft probability
  - Recognize saturation at very large or small inputs
check:
  question: >-
    What range does <math aria-label="sigma of x equals one over one plus e to the negative x"><mi>&#x03C3;</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mfrac><mn>1</mn><mrow><mn>1</mn><mo>+</mo><msup><mi>e</mi><mrow><mo>-</mo><mi>x</mi></mrow></msup></mrow></mfrac></math> squeeze outputs into?
  options:
    - >-
      Between <math aria-label="zero"><mn>0</mn></math> and <math aria-label="one"><mn>1</mn></math>
    - >-
      Between <math aria-label="negative one"><mo>-</mo><mn>1</mn></math> and <math aria-label="one"><mn>1</mn></math>
    - >-
      Any number from <math aria-label="negative infinity"><mo>-</mo><mi>&#x221E;</mi></math> to <math aria-label="infinity"><mi>&#x221E;</mi></math>
  answer: Between zero and one
  answerIndex: 0
  explanation: >-
    Sigmoid always outputs a value greater than <math aria-label="zero"><mn>0</mn></math> and less than <math aria-label="one"><mn>1</mn></math>, so it is useful for probability-like scores.
checks:
  - question: >-
      What is <math aria-label="sigma of zero"><mi>&#x03C3;</mi><mo>(</mo><mn>0</mn><mo>)</mo></math>?
    options:
      - >-
        <math aria-label="zero"><mn>0</mn></math>
      - >-
        <math aria-label="one half"><mfrac><mn>1</mn><mn>2</mn></mfrac></math>
      - >-
        <math aria-label="one"><mn>1</mn></math>
    answer: one half
    answerIndex: 1
    explanation: >-
      Since <math aria-label="e to the zero equals one"><msup><mi>e</mi><mn>0</mn></msup><mo>=</mo><mn>1</mn></math>, <math aria-label="sigma of zero equals one over two"><mi>&#x03C3;</mi><mo>(</mo><mn>0</mn><mo>)</mo><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac></math>.
    chapterOrder: 1
  - question: >-
      What happens to <math aria-label="sigma of x"><mi>&#x03C3;</mi><mo>(</mo><mi>x</mi><mo>)</mo></math> when <math aria-label="x"><mi>x</mi></math> is very large and positive?
    options:
      - >-
        It gets close to <math aria-label="one"><mn>1</mn></math>.
      - >-
        It gets close to <math aria-label="zero"><mn>0</mn></math>.
      - >-
        It becomes negative.
    answer: close to one
    answerIndex: 0
    explanation: >-
      Large positive inputs make <math aria-label="e to the negative x"><msup><mi>e</mi><mrow><mo>-</mo><mi>x</mi></mrow></msup></math> tiny, so the denominator is close to <math aria-label="one"><mn>1</mn></math>.
    chapterOrder: 2
  - question: >-
      Why is <math aria-label="sigma of x"><mi>&#x03C3;</mi><mo>(</mo><mi>x</mi><mo>)</mo></math> useful for binary classification?
    options:
      - >-
        Its output can be read like a probability.
      - >-
        It always makes the model perfectly correct.
      - >-
        It removes all nonlinear behavior.
    answer: probability-like output
    answerIndex: 0
    explanation: >-
      A value such as <math aria-label="zero point eight"><mn>0.8</mn></math> can be interpreted as strong evidence for the positive class.
    chapterOrder: 3
  - question: >-
      What problem happens when sigmoid is saturated near <math aria-label="zero"><mn>0</mn></math> or <math aria-label="one"><mn>1</mn></math>?
    options:
      - >-
        It changes very slowly.
      - >-
        It becomes a straight vertical line.
      - >-
        It stops being a function.
    answer: changes slowly
    answerIndex: 0
    explanation: >-
      Near the flat ends, large input changes make only tiny output changes, which can slow learning.
    chapterOrder: 4
---

<anibas-page title="A number squeezer" kind="definition"></anibas-page>

The sigmoid function takes any real input and squeezes it between 0 and 1.

<math display="block" aria-label="sigma of x equals one over one plus e to the negative x">
  <mi>&#x03C3;</mi>
  <mo>(</mo>
  <mi>x</mi>
  <mo>)</mo>
  <mo>=</mo>
  <mfrac>
    <mn>1</mn>
    <mrow>
      <mn>1</mn>
      <mo>+</mo>
      <msup><mi>e</mi><mrow><mo>-</mo><mi>x</mi></mrow></msup>
    </mrow>
  </mfrac>
</math>

The letter <math><mi>&#x03C3;</mi></math> is called sigma. In this lesson, it names the sigmoid function.

<anibas-page title="Calculate the middle" kind="example"></anibas-page>

At <math><mi>x</mi><mo>=</mo><mn>0</mn></math>:

<math display="block" aria-label="sigma of zero equals one over one plus e to zero">
  <mi>&#x03C3;</mi>
  <mo>(</mo>
  <mn>0</mn>
  <mo>)</mo>
  <mo>=</mo>
  <mfrac>
    <mn>1</mn>
    <mrow><mn>1</mn><mo>+</mo><msup><mi>e</mi><mn>0</mn></msup></mrow>
  </mfrac>
  <mo>=</mo>
  <mfrac><mn>1</mn><mn>2</mn></mfrac>
</math>

So <span class="value-highlight value-highlight--zero">zero</span> maps to the middle value: <span class="value-highlight value-highlight--middle"><math><mn>0.5</mn></math></span>.

<anibas-page title="How the curve behaves" kind="info"></anibas-page>

<p class="relation-row relation-row--positive">When <math><mi>x</mi></math> is <span class="value-highlight value-highlight--positive">very positive</span>, sigmoid gets close to <span class="value-highlight value-highlight--high"><math><mn>1</mn></math></span>.</p>

<p class="relation-row relation-row--negative">When <math><mi>x</mi></math> is <span class="value-highlight value-highlight--negative">very negative</span>, sigmoid gets close to <span class="value-highlight value-highlight--low"><math><mn>0</mn></math></span>.</p>

The graph looks like a smooth S. It is steepest around <math><mi>x</mi><mo>=</mo><mn>0</mn></math> and flatter at the ends.

<anibas-page title="Slide x on sigmoid" kind="interactive-sigmoid-lab"></anibas-page>

Use the lab below to move the input. Watch how the output changes quickly near <math><mi>x</mi><mo>=</mo><mn>0</mn></math> but barely moves near the flat ends.

<anibas-page title="Why ML cares" kind="example"></anibas-page>

Sigmoid is useful when a model needs a probability-like output for two choices.

For example, a model might output:

<math display="block" aria-label="sigma of score equals zero point eight seven">
  <mi>&#x03C3;</mi>
  <mo>(</mo>
  <mtext>score</mtext>
  <mo>)</mo>
  <mo>=</mo>
  <mn>0.87</mn>
</math>

That can be read as strong evidence for the positive class.
