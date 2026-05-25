---
title: Exponential Functions
courseId: ml-prerequisites
slug: exponential-functions
module: Functions and Graphs
moduleOrder: 2
order: 3
durationMinutes: 17
level: beginner
summary: Learn how y = a^x grows or shrinks by multiplying, not adding.
outcomes:
  - Recognize exponential growth and decay
  - Explain why the input appears in the exponent
  - Calculate simple exponential values
  - Connect exponential curves to ML probabilities
check:
  question: >-
    In <math aria-label="y equals a to the x"><mi>y</mi><mo>=</mo><msup><mi>a</mi><mi>x</mi></msup></math>, where is the input <math aria-label="x"><mi>x</mi></math>?
  options:
    - >-
      In the exponent
    - >-
      In the denominator
    - >-
      As the intercept
  answer: In the exponent
  answerIndex: 0
  explanation: >-
    Exponential functions place <math aria-label="x"><mi>x</mi></math> in the exponent, so each input step multiplies the output by a factor.
checks:
  - question: >-
      What happens to <math aria-label="y equals two to the x"><mi>y</mi><mo>=</mo><msup><mn>2</mn><mi>x</mi></msup></math> each time <math aria-label="x"><mi>x</mi></math> increases by <math aria-label="one"><mn>1</mn></math>?
    options:
      - >-
        <math aria-label="y"><mi>y</mi></math> doubles.
      - >-
        <math aria-label="y"><mi>y</mi></math> increases by exactly <math aria-label="one"><mn>1</mn></math>.
      - >-
        <math aria-label="y"><mi>y</mi></math> becomes negative.
    answer: y doubles
    answerIndex: 0
    explanation: >-
      With base <math aria-label="two"><mn>2</mn></math>, every one-step increase in <math aria-label="x"><mi>x</mi></math> multiplies the output by <math aria-label="two"><mn>2</mn></math>.
    chapterOrder: 1
  - question: >-
      What is <math aria-label="two to the three"><msup><mn>2</mn><mn>3</mn></msup></math>?
    options:
      - >-
        <math aria-label="six"><mn>6</mn></math>
      - >-
        <math aria-label="eight"><mn>8</mn></math>
      - >-
        <math aria-label="nine"><mn>9</mn></math>
    answer: "8"
    answerIndex: 1
    explanation: >-
      <math aria-label="two cubed equals two times two times two equals eight"><msup><mn>2</mn><mn>3</mn></msup><mo>=</mo><mn>2</mn><mo>&#x00D7;</mo><mn>2</mn><mo>&#x00D7;</mo><mn>2</mn><mo>=</mo><mn>8</mn></math>.
    chapterOrder: 2
  - question: >-
      If <math aria-label="zero less than a less than one"><mn>0</mn><mo>&lt;</mo><mi>a</mi><mo>&lt;</mo><mn>1</mn></math>, what kind of curve does <math aria-label="y equals a to the x"><mi>y</mi><mo>=</mo><msup><mi>a</mi><mi>x</mi></msup></math> make?
    options:
      - >-
        Exponential decay
      - >-
        A vertical line
      - >-
        A flat line forever
    answer: Exponential decay
    answerIndex: 0
    explanation: >-
      A base between <math aria-label="zero"><mn>0</mn></math> and <math aria-label="one"><mn>1</mn></math> multiplies by a fraction each step, so the value shrinks.
    chapterOrder: 3
  - question: >-
      Why is <math aria-label="e to the x"><msup><mi>e</mi><mi>x</mi></msup></math> common in ML?
    options:
      - >-
        It helps convert scores into positive values.
      - >-
        It makes every graph linear.
      - >-
        It removes all uncertainty.
    answer: Positive values
    answerIndex: 0
    explanation: >-
      Exponentials are always positive, which helps in probability-style formulas such as softmax.
    chapterOrder: 4
---

<anibas-page title="Growth by multiplication" kind="definition"></anibas-page>

An exponential function puts the input in the exponent:

<math display="block" aria-label="y equals a to the x">
  <mi>y</mi>
  <mo>=</mo>
  <msup><mi>a</mi><mi>x</mi></msup>
</math>

The number <math><mi>a</mi></math> is the base. If <math><mi>a</mi><mo>&gt;</mo><mn>1</mn></math>, the function grows as <math><mi>x</mi></math> increases.

<anibas-page title="Calculate values" kind="example"></anibas-page>

For:

<math display="block" aria-label="y equals two to the x">
  <mi>y</mi>
  <mo>=</mo>
  <msup><mn>2</mn><mi>x</mi></msup>
</math>

Each step in <math><mi>x</mi></math> doubles <math><mi>y</mi></math>.

<math display="block" aria-label="two cubed equals eight">
  <msup><mn>2</mn><mn>3</mn></msup>
  <mo>=</mo>
  <mn>8</mn>
</math>

That happens because <math><msup><mn>2</mn><mn>3</mn></msup></math> means <math><mn>2</mn><mo>&#x00D7;</mo><mn>2</mn><mo>&#x00D7;</mo><mn>2</mn></math>.

<anibas-page title="Growth and decay" kind="info"></anibas-page>

If <math><mi>a</mi><mo>&gt;</mo><mn>1</mn></math>, the graph grows upward.

If <math><mn>0</mn><mo>&lt;</mo><mi>a</mi><mo>&lt;</mo><mn>1</mn></math>, the graph decays toward zero.

<math display="block" aria-label="y equals one half to the x">
  <mi>y</mi>
  <mo>=</mo>
  <msup>
    <mrow><mo>(</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mo>)</mo></mrow>
    <mi>x</mi>
  </msup>
</math>

This shrinks because each step multiplies by one half.

<anibas-page title="Slide x through growth" kind="interactive-exponential-lab"></anibas-page>

Use the lab below to move <math><mi>x</mi></math> and adjust the base. Values grow when the base is above <math><mn>1</mn></math> and decay when the base is between <math><mn>0</mn></math> and <math><mn>1</mn></math>.

<anibas-page title="Why ML cares" kind="example"></anibas-page>

Machine learning often uses <math><mi>e</mi></math>, a special base near <math><mn>2.718</mn></math>.

<math display="block" aria-label="e to the x">
  <msup><mi>e</mi><mi>x</mi></msup>
</math>

Exponentials turn any real number into a positive number. That is useful when a model needs probabilities or weights that cannot be negative.
