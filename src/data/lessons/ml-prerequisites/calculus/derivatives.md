---
title: Derivatives
courseId: ml-prerequisites
slug: derivatives
module: Calculus
moduleOrder: 5
order: 1
durationMinutes: 30
level: advanced
summary: Build intuition for derivatives as slope, rate of change, and the local direction of a curve.
outcomes:
  - Explain what a derivative means
  - Connect derivatives to slope of a curve
  - Read dy/dx and f'(x) notation
  - Understand why derivatives matter for learning
check:
  question: >-
    What does a derivative, such as <math aria-label="d y over d x"><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac></math>, measure?
  options:
    - >-
      The instantaneous rate of change.
    - >-
      The total area under a curve.
    - >-
      The number of variables in a function.
  answer: rate of change
  answerIndex: 0
  explanation: >-
    A derivative tells how fast the output changes at a particular input. Geometrically, it is the slope of the curve at that point.
checks:
  - question: >-
      Which notation means the derivative of <math aria-label="y"><mi>y</mi></math> with respect to <math aria-label="x"><mi>x</mi></math>?
    options:
      - >-
        <math aria-label="d y over d x"><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac></math>
      - >-
        <math aria-label="y plus x"><mi>y</mi><mo>+</mo><mi>x</mi></math>
      - >-
        <math aria-label="x over y"><mfrac><mi>x</mi><mi>y</mi></mfrac></math>
    answer: dy dx
    answerIndex: 0
    explanation: >-
      <math aria-label="d y over d x"><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac></math> means how <math aria-label="y"><mi>y</mi></math> changes as <math aria-label="x"><mi>x</mi></math> changes.
    chapterOrder: 4
  - question: >-
      If <math aria-label="f prime of x greater than zero"><msup><mi>f</mi><mo>&#x2032;</mo></msup><mo>(</mo><mi>x</mi><mo>)</mo><mo>&gt;</mo><mn>0</mn></math> at a point, what is the curve doing there?
    options:
      - >-
        Rising as <math aria-label="x"><mi>x</mi></math> increases.
      - >-
        Falling as <math aria-label="x"><mi>x</mi></math> increases.
      - >-
        Staying vertical.
    answer: rising
    answerIndex: 0
    explanation: >-
      A positive derivative means a positive local slope, so the function is increasing near that point.
    chapterOrder: 2
  - question: >-
      Why does machine learning care about derivatives?
    options:
      - >-
        They tell how changing a parameter changes the loss.
      - >-
        They replace the need for training data.
      - >-
        They make every function linear.
    answer: loss change
    answerIndex: 0
    explanation: >-
      Training needs to know which direction changes a model parameter to reduce loss. Derivatives provide that local direction.
    chapterOrder: 5
---

<anibas-page title="What a derivative means" kind="definition"></anibas-page>

A derivative measures **change**. More precisely, it measures how fast the output of a function changes when the input changes by a tiny amount.

If a function is:

<math display="block" aria-label="y equals f of x">
  <mi>y</mi>
  <mo>=</mo>
  <mi>f</mi>
  <mo>(</mo>
  <mi>x</mi>
  <mo>)</mo>
</math>

then the derivative tells you how sensitive <math><mi>y</mi></math> is to <math><mi>x</mi></math> at one specific point.

<mark>Memory hook:</mark> the derivative is the **local rate of change**.

<anibas-page title="Slope of a curve" kind="definition"></anibas-page>

For a straight line, slope is constant. If a line rises by 2 whenever <math><mi>x</mi></math> increases by 1, its slope is 2 everywhere.

Curves are different. A curve can be flat in one place, steep in another, and falling somewhere else. The derivative gives the slope of the tangent line at one point on the curve.

<math display="block" aria-label="derivative equals slope of tangent line">
  <mtext>derivative at a point</mtext>
  <mo>=</mo>
  <mtext>slope of the tangent line</mtext>
</math>

A tangent line is the line that just touches the curve at that point and points in the same local direction.

<anibas-page title="Rate of change" kind="example"></anibas-page>

Suppose <math><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo></math> is a loss function. The loss tells how wrong a model is.

<p class="relation-row relation-row--positive">If the derivative at a weight is <span class="value-highlight value-highlight--positive">positive</span>, increasing the weight increases the loss near that point. If we want <strong>lower loss</strong>, we should move the weight in the opposite direction.</p>

<p class="relation-row relation-row--negative">If the derivative is <span class="value-highlight value-highlight--negative">negative</span>, increasing the weight lowers the loss near that point.</p>

That is the core training idea:

<math display="block" aria-label="derivative tells local direction">
  <mtext>derivative</mtext>
  <mo>&#x2192;</mo>
  <mtext>local direction of change</mtext>
</math>

<anibas-page title="Derivative notation" kind="info"></anibas-page>

You will see derivative notation in a few forms.

Leibniz notation:

<math display="block" aria-label="d y over d x">
  <mfrac>
    <mrow><mi>d</mi><mi>y</mi></mrow>
    <mrow><mi>d</mi><mi>x</mi></mrow>
  </mfrac>
</math>

Read this as: the derivative of <math><mi>y</mi></math> with respect to <math><mi>x</mi></math>.

Function notation:

<math display="block" aria-label="f prime of x">
  <msup><mi>f</mi><mo>&#x2032;</mo></msup>
  <mo>(</mo>
  <mi>x</mi>
  <mo>)</mo>
</math>

Read this as: f prime of x.

Both mean the same idea when <math><mi>y</mi><mo>=</mo><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo></math>.

<anibas-page title="Why ML cares" kind="example"></anibas-page>

Machine learning training is usually an optimization problem. We want model parameters that make the loss small.

Derivatives tell us how the **loss changes** when a **parameter changes**. Without derivatives, the model would not know which direction to move.

That is why calculus sits under gradient descent, backpropagation, and neural network training.
