---
title: Quadratic Functions
courseId: ml-prerequisites
slug: quadratic-functions
module: Functions and Graphs
moduleOrder: 2
order: 2
durationMinutes: 18
level: beginner
summary: Learn how y = ax^2 + bx + c creates a curved graph and why the squared term changes everything.
outcomes:
  - Recognize the quadratic shape
  - Explain what the squared term does
  - Read how a, b, and c affect the graph
  - Connect curves to changing rates
check:
  question: >-
    Which term makes <math aria-label="y equals a x squared plus b x plus c"><mi>y</mi><mo>=</mo><mi>a</mi><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><mi>b</mi><mi>x</mi><mo>+</mo><mi>c</mi></math> a quadratic function?
  options:
    - >-
      <math aria-label="a x squared"><mi>a</mi><msup><mi>x</mi><mn>2</mn></msup></math>
    - >-
      <math aria-label="b x"><mi>b</mi><mi>x</mi></math>
    - >-
      <math aria-label="c"><mi>c</mi></math>
  answer: ax squared
  answerIndex: 0
  explanation: >-
    The squared input <math aria-label="x squared"><msup><mi>x</mi><mn>2</mn></msup></math> creates the curve. Without it, the expression would be linear.
checks:
  - question: >-
      What is the usual graph shape of <math aria-label="y equals a x squared plus b x plus c"><mi>y</mi><mo>=</mo><mi>a</mi><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><mi>b</mi><mi>x</mi><mo>+</mo><mi>c</mi></math>?
    options:
      - >-
        A parabola
      - >-
        A straight line
      - >-
        A step
    answer: A parabola
    answerIndex: 0
    explanation: >-
      Quadratic functions make parabolas: smooth U-shaped or upside-down U-shaped curves.
    chapterOrder: 1
  - question: >-
      If <math aria-label="a greater than zero"><mi>a</mi><mo>&gt;</mo><mn>0</mn></math>, which way does the parabola open?
    options:
      - >-
        Upward
      - >-
        Downward
      - >-
        It becomes vertical
    answer: Upward
    answerIndex: 0
    explanation: >-
      A positive <math aria-label="a"><mi>a</mi></math> makes the arms of the parabola open upward.
    chapterOrder: 2
  - question: >-
      In <math aria-label="y equals x squared"><mi>y</mi><mo>=</mo><msup><mi>x</mi><mn>2</mn></msup></math>, what is <math aria-label="y"><mi>y</mi></math> when <math aria-label="x equals negative three"><mi>x</mi><mo>=</mo><mo>-</mo><mn>3</mn></math>?
    options:
      - >-
        <math aria-label="negative nine"><mo>-</mo><mn>9</mn></math>
      - >-
        <math aria-label="six"><mn>6</mn></math>
      - >-
        <math aria-label="nine"><mn>9</mn></math>
    answer: "9"
    answerIndex: 2
    explanation: >-
      Squaring multiplies the value by itself: <math aria-label="negative three squared equals nine"><msup><mrow><mo>(</mo><mo>-</mo><mn>3</mn><mo>)</mo></mrow><mn>2</mn></msup><mo>=</mo><mn>9</mn></math>.
    chapterOrder: 3
  - question: >-
      Why can a quadratic be useful before machine learning gets advanced?
    options:
      - >-
        It models a rate that changes as <math aria-label="x"><mi>x</mi></math> changes.
      - >-
        It always predicts only two values.
      - >-
        It removes the need for data.
    answer: Changing rate
    answerIndex: 0
    explanation: >-
      The slope of a quadratic is not constant, so it can describe simple curved relationships.
    chapterOrder: 4
---

<anibas-page title="A line that bends" kind="definition"></anibas-page>

A quadratic function is the next step after a line. It includes a squared input:

<math display="block" aria-label="y equals a x squared plus b x plus c">
  <mi>y</mi>
  <mo>=</mo>
  <mi>a</mi>
  <msup><mi>x</mi><mn>2</mn></msup>
  <mo>+</mo>
  <mi>b</mi>
  <mi>x</mi>
  <mo>+</mo>
  <mi>c</mi>
</math>

The squared term makes the graph curve. Instead of one constant slope, the slope changes as <math><mi>x</mi></math> changes.

<anibas-page title="Read the variables" kind="info"></anibas-page>

The coefficient <math><mi>a</mi></math> controls the main bend.

<p class="relation-row relation-row--positive">When <span class="value-highlight value-highlight--positive"><math aria-label="a greater than zero"><mi>a</mi><mo>&gt;</mo><mn>0</mn></math></span>, the parabola opens upward.</p>

<p class="relation-row relation-row--negative">When <span class="value-highlight value-highlight--negative"><math aria-label="a less than zero"><mi>a</mi><mo>&lt;</mo><mn>0</mn></math></span>, the parabola opens downward.</p>

The term <math><mi>b</mi><mi>x</mi></math> tilts the curve left or right, and <math><mi>c</mi></math> is still the value of <math><mi>y</mi></math> when <math><mi>x</mi><mo>=</mo><mn>0</mn></math>.

<anibas-page title="Move a, b, and c" kind="interactive-quadratic-lab"></anibas-page>

Use the lab below to feel how the coefficients change the shape. Notice especially how <math><mi>a</mi></math> controls the bend and opening direction.

<anibas-page title="Calculate a point" kind="example"></anibas-page>

Use a simple quadratic:

<math display="block" aria-label="y equals x squared">
  <mi>y</mi>
  <mo>=</mo>
  <msup><mi>x</mi><mn>2</mn></msup>
</math>

If <math><mi>x</mi><mo>=</mo><mo>-</mo><mn>3</mn></math>, then:

<math display="block" aria-label="y equals negative three squared equals nine">
  <mi>y</mi>
  <mo>=</mo>
  <msup>
    <mrow><mo>(</mo><mo>-</mo><mn>3</mn><mo>)</mo></mrow>
    <mn>2</mn>
  </msup>
  <mo>=</mo>
  <mn>9</mn>
</math>

Negative and positive inputs can land at the same height because squaring removes the sign.

<anibas-page title="Why ML cares" kind="example"></anibas-page>

Quadratics show up whenever error is squared:

<math display="block" aria-label="squared error equals y hat minus y squared">
  <mtext>squared error</mtext>
  <mo>=</mo>
  <msup>
    <mrow><mo>(</mo><mover><mi>y</mi><mo>^</mo></mover><mo>-</mo><mi>y</mi><mo>)</mo></mrow>
    <mn>2</mn>
  </msup>
</math>

Squaring makes big misses hurt more than small misses, which is useful when training a model to improve.
