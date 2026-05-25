---
title: Linear Functions
courseId: ml-prerequisites
slug: y-mx-c
module: Functions and Graphs
moduleOrder: 2
order: 1
durationMinutes: 18
level: beginner
summary: Learn how y = mx + c makes a prediction, what each variable means, and how slope and intercept shape the line.
outcomes:
  - Calculate y from x, m, and c
  - Explain what slope and intercept do
  - Find m and c from example points
  - Recognize horizontal and vertical lines
check:
  question: >-
    In <math aria-label="y equals m x plus c"><mi>y</mi><mo>=</mo><mi>m</mi><mi>x</mi><mo>+</mo><mi>c</mi></math>, what does <math aria-label="c"><mi>c</mi></math> do to the line?
  options:
    - >-
      It shifts the line up or down.
    - >-
      It makes <math aria-label="x"><mi>x</mi></math> fixed for every point.
    - >-
      It removes <math aria-label="x"><mi>x</mi></math> from the equation.
  answer: It shifts the line up or down.
  answerIndex: 0
  explanation: >-
    <math aria-label="c"><mi>c</mi></math> is the intercept. It tells you where the line crosses the <math aria-label="y"><mi>y</mi></math>-axis, so changing <math aria-label="c"><mi>c</mi></math> shifts the whole line upward or downward.
checks:
  - question: >-
      In <math aria-label="y equals m x plus c"><mi>y</mi><mo>=</mo><mi>m</mi><mi>x</mi><mo>+</mo><mi>c</mi></math>, what does <math aria-label="x"><mi>x</mi></math> represent?
    options:
      - >-
        The input value, <math aria-label="x"><mi>x</mi></math>
      - >-
        The slope, <math aria-label="m"><mi>m</mi></math>
      - >-
        The intercept, <math aria-label="c"><mi>c</mi></math>
    answer: The input value, x
    answerIndex: 0
    explanation: >-
      <math aria-label="x"><mi>x</mi></math> is the input. The line uses it to calculate or predict <math aria-label="y"><mi>y</mi></math>.
    chapterOrder: 1
  - question: >-
      If <math aria-label="y equals two x plus three"><mi>y</mi><mo>=</mo><mn>2</mn><mi>x</mi><mo>+</mo><mn>3</mn></math> and <math aria-label="x equals four"><mi>x</mi><mo>=</mo><mn>4</mn></math>, what is <math aria-label="y"><mi>y</mi></math>?
    options:
      - >-
        <math aria-label="eight"><mn>8</mn></math>
      - >-
        <math aria-label="eleven"><mn>11</mn></math>
      - >-
        <math aria-label="fourteen"><mn>14</mn></math>
    answer: "11"
    answerIndex: 1
    explanation: >-
      Substitute <math aria-label="x equals four"><mi>x</mi><mo>=</mo><mn>4</mn></math>, so <math aria-label="y equals two times four plus three equals eleven"><mi>y</mi><mo>=</mo><mn>2</mn><mo>&#x2062;</mo><mn>4</mn><mo>+</mo><mn>3</mn><mo>=</mo><mn>11</mn></math>.
    chapterOrder: 2
  - question: >-
      What happens when <math aria-label="m is negative"><mi>m</mi><mo>&lt;</mo><mn>0</mn></math>?
    options:
      - >-
        The line falls as <math aria-label="x"><mi>x</mi></math> increases.
      - >-
        The line becomes vertical.
      - >-
        The line shifts up without tilting.
    answer: The line falls as x increases.
    answerIndex: 0
    explanation: >-
      A negative slope means larger <math aria-label="x"><mi>x</mi></math> values produce smaller <math aria-label="y"><mi>y</mi></math> values.
    chapterOrder: 3
  - question: >-
      What does changing <math aria-label="c"><mi>c</mi></math> do in <math aria-label="y equals m x plus c"><mi>y</mi><mo>=</mo><mi>m</mi><mi>x</mi><mo>+</mo><mi>c</mi></math>?
    options:
      - >-
        It moves the line up or down.
      - >-
        It changes the input axis into the output axis.
      - >-
        It always makes the line steeper.
    answer: It moves the line up or down.
    answerIndex: 0
    explanation: >-
      <math aria-label="c"><mi>c</mi></math> is the intercept, so it shifts the whole line without changing the slope.
    chapterOrder: 3
  - question: >-
      For points <math aria-label="one comma four"><mo>(</mo><mn>1</mn><mo>,</mo><mn>4</mn><mo>)</mo></math> and <math aria-label="three comma ten"><mo>(</mo><mn>3</mn><mo>,</mo><mn>10</mn><mo>)</mo></math>, what is <math aria-label="m"><mi>m</mi></math>?
    options:
      - >-
        <math aria-label="two"><mn>2</mn></math>
      - >-
        <math aria-label="three"><mn>3</mn></math>
      - >-
        <math aria-label="six"><mn>6</mn></math>
    answer: "3"
    answerIndex: 1
    explanation: >-
      The change in <math aria-label="y"><mi>y</mi></math> is <math aria-label="six"><mn>6</mn></math> and the change in <math aria-label="x"><mi>x</mi></math> is <math aria-label="two"><mn>2</mn></math>, so <math aria-label="m equals six divided by two equals three"><mi>m</mi><mo>=</mo><mn>6</mn><mo>/</mo><mn>2</mn><mo>=</mo><mn>3</mn></math>.
    chapterOrder: 5
  - question: >-
      Which line is parallel to the <math aria-label="y"><mi>y</mi></math>-axis?
    options:
      - >-
        <math aria-label="y equals four"><mi>y</mi><mo>=</mo><mn>4</mn></math>
      - >-
        <math aria-label="y equals two x plus one"><mi>y</mi><mo>=</mo><mn>2</mn><mi>x</mi><mo>+</mo><mn>1</mn></math>
      - >-
        <math aria-label="x equals two"><mi>x</mi><mo>=</mo><mn>2</mn></math>
    answer: x = 2
    answerIndex: 2
    explanation: >-
      A vertical line keeps <math aria-label="x"><mi>x</mi></math> fixed and allows many possible <math aria-label="y"><mi>y</mi></math> values, so it is written as <math aria-label="x equals k"><mi>x</mi><mo>=</mo><mi>k</mi></math>.
    chapterOrder: 6
---

<anibas-page title="The tiny prediction model" kind="definition"></anibas-page>

A lot of machine learning begins with a simple idea: use an **input** to make a **prediction**. A straight line is one of the smallest useful models for that.

<math display="block" aria-label="y equals m x plus c">
  <mi>y</mi>
  <mo>=</mo>
  <mi>m</mi>
  <mi>x</mi>
  <mo>+</mo>
  <mi>c</mi>
</math>

<mark>Memory hook:</mark> multiply the input by a **slope**, then add an **intercept**.

## What Each Variable Means

<math aria-label="x"><mi>x</mi></math> is the input. In a small model, it could be hours studied, ad spend, temperature, or the size of a house.

<math aria-label="y"><mi>y</mi></math> is the output or prediction. If <math aria-label="x"><mi>x</mi></math> is hours studied, <math aria-label="y"><mi>y</mi></math> might be the predicted quiz score.

<math aria-label="m"><mi>m</mi></math> is the **slope**. It says how much <math aria-label="y"><mi>y</mi></math> changes when <math aria-label="x"><mi>x</mi></math> increases by 1.

<math aria-label="c"><mi>c</mi></math> is the **intercept**. It is the value of <math aria-label="y"><mi>y</mi></math> when <math aria-label="x"><mi>x</mi></math> is 0.

<anibas-page title="Calculate a prediction" kind="example"></anibas-page>

Suppose the model is:

<math display="block" aria-label="y equals two x plus three">
  <mi>y</mi>
  <mo>=</mo>
  <mn>2</mn>
  <mi>x</mi>
  <mo>+</mo>
  <mn>3</mn>
</math>

If <math aria-label="x equals four"><mi>x</mi><mo>=</mo><mn>4</mn></math>, then:

<math display="block" aria-label="y equals two times four plus three equals eleven">
  <mi>y</mi>
  <mo>=</mo>
  <mn>2</mn>
  <mo>&#x2062;</mo>
  <mn>4</mn>
  <mo>+</mo>
  <mn>3</mn>
  <mo>=</mo>
  <mn>11</mn>
</math>

The prediction is <math aria-label="eleven"><mn>11</mn></math>.

<anibas-page title="Move slope and intercept" kind="interactive-line-lab"></anibas-page>

The line is easier to understand when you move it. Use the lab below to see how the equation behaves.

## How m Changes The Line

<p class="relation-row relation-row--positive">When <span class="value-highlight value-highlight--positive"><math aria-label="m is positive"><mi>m</mi><mo>&gt;</mo><mn>0</mn></math></span>, the line rises as <math><mi>x</mi></math> increases.</p>

<p class="relation-row relation-row--negative">When <span class="value-highlight value-highlight--negative"><math aria-label="m is negative"><mi>m</mi><mo>&lt;</mo><mn>0</mn></math></span>, the line falls as <math><mi>x</mi></math> increases.</p>

<p class="relation-row relation-row--neutral">When <span class="value-highlight value-highlight--zero"><math aria-label="m equals zero"><mi>m</mi><mo>=</mo><mn>0</mn></math></span>, the line is flat because <math><mi>y</mi></math> does not change when <math><mi>x</mi></math> changes.</p>

<mark>Remember:</mark> the larger the size of <math><mi>m</mi></math>, the steeper the line.

## How c Changes The Line

Changing <math><mi>c</mi></math> moves the line up or down without changing its steepness.

If two lines have the same <math><mi>m</mi></math> but different <math><mi>c</mi></math>, they are parallel because they rise at the same rate.

<anibas-page title="Find m from two points" kind="example"></anibas-page>

If you know two points on the line, use:

<math display="block" aria-label="m equals y two minus y one divided by x two minus x one">
  <mi>m</mi>
  <mo>=</mo>
  <mfrac>
    <mrow>
      <msub><mi>y</mi><mn>2</mn></msub>
      <mo>-</mo>
      <msub><mi>y</mi><mn>1</mn></msub>
    </mrow>
    <mrow>
      <msub><mi>x</mi><mn>2</mn></msub>
      <mo>-</mo>
      <msub><mi>x</mi><mn>1</mn></msub>
    </mrow>
  </mfrac>
</math>

Example points:
<math aria-label="one comma four">
  <mo>(</mo><mn>1</mn><mo>,</mo><mn>4</mn><mo>)</mo>
</math>
and
<math aria-label="three comma ten">
  <mo>(</mo><mn>3</mn><mo>,</mo><mn>10</mn><mo>)</mo>
</math>.

<math display="block" aria-label="m equals ten minus four divided by three minus one equals three">
  <mi>m</mi>
  <mo>=</mo>
  <mfrac>
    <mrow><mn>10</mn><mo>-</mo><mn>4</mn></mrow>
    <mrow><mn>3</mn><mo>-</mo><mn>1</mn></mrow>
  </mfrac>
  <mo>=</mo>
  <mfrac><mn>6</mn><mn>2</mn></mfrac>
  <mo>=</mo>
  <mn>3</mn>
</math>

The slope is <math><mn>3</mn></math>.

<anibas-page title="Find c after m" kind="example"></anibas-page>

Once you know <math><mi>m</mi></math>, put one point back into <math><mi>y</mi><mo>=</mo><mi>m</mi><mi>x</mi><mo>+</mo><mi>c</mi></math>.

Using <math><mi>m</mi><mo>=</mo><mn>3</mn></math> and the point <math><mo>(</mo><mn>1</mn><mo>,</mo><mn>4</mn><mo>)</mo></math>:

<math display="block" aria-label="four equals three times one plus c">
  <mn>4</mn>
  <mo>=</mo>
  <mn>3</mn>
  <mo>&#x2062;</mo>
  <mn>1</mn>
  <mo>+</mo>
  <mi>c</mi>
</math>

<math display="block" aria-label="c equals one">
  <mi>c</mi>
  <mo>=</mo>
  <mn>1</mn>
</math>

So the line is:

<math display="block" aria-label="y equals three x plus one">
  <mi>y</mi>
  <mo>=</mo>
  <mn>3</mn>
  <mi>x</mi>
  <mo>+</mo>
  <mn>1</mn>
</math>

<anibas-page title="Lines parallel to the axes" kind="info"></anibas-page>

A line parallel to the x-axis is horizontal. Its slope is zero:

<math display="block" aria-label="y equals c">
  <mi>y</mi>
  <mo>=</mo>
  <mi>c</mi>
</math>

A line parallel to the y-axis is vertical. It is written as:

<math display="block" aria-label="x equals k">
  <mi>x</mi>
  <mo>=</mo>
  <mi>k</mi>
</math>

That vertical line cannot be written as <math><mi>y</mi><mo>=</mo><mi>m</mi><mi>x</mi><mo>+</mo><mi>c</mi></math>, because one <math><mi>x</mi></math> value points to many possible <math><mi>y</mi></math> values. In simple prediction models, we usually need one output for each input.
