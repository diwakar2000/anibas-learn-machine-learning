---
title: ReLU Function
courseId: ml-prerequisites
slug: relu-function
module: Functions and Graphs
moduleOrder: 2
order: 6
durationMinutes: 16
level: beginner
summary: Learn how ReLU(x) = max(0, x) keeps positive inputs and clips negative inputs to zero.
outcomes:
  - Read the ReLU formula
  - Calculate ReLU outputs
  - Understand the kink at zero
  - Connect ReLU to neural networks
check:
  question: >-
    What does <math aria-label="ReLU of x equals max of zero and x"><mi>ReLU</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mi>max</mi><mo>(</mo><mn>0</mn><mo>,</mo><mi>x</mi><mo>)</mo></math> output when <math aria-label="x is negative"><mi>x</mi><mo>&lt;</mo><mn>0</mn></math>?
  options:
    - >-
      <math aria-label="zero"><mn>0</mn></math>
    - >-
      <math aria-label="x"><mi>x</mi></math>
    - >-
      <math aria-label="one"><mn>1</mn></math>
  answer: "0"
  answerIndex: 0
  explanation: >-
    ReLU chooses the larger value between <math aria-label="zero"><mn>0</mn></math> and <math aria-label="x"><mi>x</mi></math>. If <math aria-label="x"><mi>x</mi></math> is negative, <math aria-label="zero"><mn>0</mn></math> is larger.
checks:
  - question: >-
      What is <math aria-label="ReLU of five"><mi>ReLU</mi><mo>(</mo><mn>5</mn><mo>)</mo></math>?
    options:
      - >-
        <math aria-label="zero"><mn>0</mn></math>
      - >-
        <math aria-label="five"><mn>5</mn></math>
      - >-
        <math aria-label="negative five"><mo>-</mo><mn>5</mn></math>
    answer: "5"
    answerIndex: 1
    explanation: >-
      For positive inputs, ReLU returns the input itself: <math aria-label="ReLU of five equals five"><mi>ReLU</mi><mo>(</mo><mn>5</mn><mo>)</mo><mo>=</mo><mn>5</mn></math>.
    chapterOrder: 1
  - question: >-
      What is <math aria-label="ReLU of negative three"><mi>ReLU</mi><mo>(</mo><mo>-</mo><mn>3</mn><mo>)</mo></math>?
    options:
      - >-
        <math aria-label="negative three"><mo>-</mo><mn>3</mn></math>
      - >-
        <math aria-label="zero"><mn>0</mn></math>
      - >-
        <math aria-label="three"><mn>3</mn></math>
    answer: "0"
    answerIndex: 1
    explanation: >-
      ReLU clips negative inputs to <math aria-label="zero"><mn>0</mn></math>.
    chapterOrder: 1
  - question: >-
      Where does the <math aria-label="ReLU of x"><mi>ReLU</mi><mo>(</mo><mi>x</mi><mo>)</mo></math> graph have a sharp corner?
    options:
      - >-
        At <math aria-label="x equals zero"><mi>x</mi><mo>=</mo><mn>0</mn></math>
      - >-
        At <math aria-label="x equals one"><mi>x</mi><mo>=</mo><mn>1</mn></math>
      - >-
        At every value of <math aria-label="x"><mi>x</mi></math>
    answer: x equals zero
    answerIndex: 0
    explanation: >-
      The function is flat on the left and rises like a line on the right, so the bend happens at <math aria-label="zero"><mn>0</mn></math>.
    chapterOrder: 2
  - question: >-
      Why do neural networks often use <math aria-label="ReLU"><mi>ReLU</mi></math>?
    options:
      - >-
        It is simple, fast, and adds nonlinearity.
      - >-
        It turns every output into a probability.
      - >-
        It makes all negative numbers positive.
    answer: simple nonlinear function
    answerIndex: 0
    explanation: >-
      ReLU is cheap to compute and lets networks learn relationships that are not just straight lines.
    chapterOrder: 3
---

<anibas-page title="Keep positives, clip negatives" kind="definition"></anibas-page>

ReLU means rectified linear unit. Its formula is:

<math display="block" aria-label="ReLU of x equals max of zero and x">
  <mi>ReLU</mi>
  <mo>(</mo>
  <mi>x</mi>
  <mo>)</mo>
  <mo>=</mo>
  <mi>max</mi>
  <mo>(</mo>
  <mn>0</mn>
  <mo>,</mo>
  <mi>x</mi>
  <mo>)</mo>
</math>

It returns whichever is larger: zero or the input.

<anibas-page title="Calculate outputs" kind="example"></anibas-page>

<span class="value-highlight value-highlight--positive">For a positive input</span>:

<math display="block" aria-label="ReLU of five equals five">
  <mi>ReLU</mi>
  <mo>(</mo>
  <mn>5</mn>
  <mo>)</mo>
  <mo>=</mo>
  <mn>5</mn>
</math>

<span class="value-highlight value-highlight--negative">For a negative input</span>:

<math display="block" aria-label="ReLU of negative three equals zero">
  <mi>ReLU</mi>
  <mo>(</mo>
  <mo>-</mo>
  <mn>3</mn>
  <mo>)</mo>
  <mo>=</mo>
  <mn>0</mn>
</math>

<anibas-page title="Shape of the graph" kind="info"></anibas-page>

<p class="relation-row relation-row--negative">The <span class="value-highlight value-highlight--negative">negative side</span> is flat at zero.</p>

<math display="block" aria-label="ReLU of x equals zero when x is less than zero">
  <mi>ReLU</mi>
  <mo>(</mo>
  <mi>x</mi>
  <mo>)</mo>
  <mo>=</mo>
  <mn>0</mn>
  <mtext> when </mtext>
  <mi>x</mi>
  <mo>&lt;</mo>
  <mn>0</mn>
</math>

<p class="relation-row relation-row--positive">The <span class="value-highlight value-highlight--positive">positive side</span> is a line.</p>

<math display="block" aria-label="ReLU of x equals x when x is greater than zero">
  <mi>ReLU</mi>
  <mo>(</mo>
  <mi>x</mi>
  <mo>)</mo>
  <mo>=</mo>
  <mi>x</mi>
  <mtext> when </mtext>
  <mi>x</mi>
  <mo>&gt;</mo>
  <mn>0</mn>
</math>

The corner is at <math><mi>x</mi><mo>=</mo><mn>0</mn></math>.

<anibas-page title="Slide x through ReLU" kind="interactive-relu-lab"></anibas-page>

Use the lab below to move <math><mi>x</mi></math> across zero. The point stays flat for negative values, then follows the line once <math><mi>x</mi></math> becomes positive.

<anibas-page title="Why ML cares" kind="example"></anibas-page>

Neural networks use activation functions to create nonlinear behavior. ReLU is popular because it is simple:

<math display="block" aria-label="max of zero and x">
  <mi>max</mi>
  <mo>(</mo>
  <mn>0</mn>
  <mo>,</mo>
  <mi>x</mi>
  <mo>)</mo>
</math>

Even though it is simple, stacking many ReLU units lets a model build flexible shapes.
