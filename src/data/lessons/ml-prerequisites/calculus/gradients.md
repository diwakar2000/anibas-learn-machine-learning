---
title: Gradients
courseId: ml-prerequisites
slug: gradients
module: Calculus
moduleOrder: 5
order: 4
durationMinutes: 30
level: advanced
summary: Learn gradients as vectors of partial derivatives and see why they point toward steepest increase.
outcomes:
  - Define a gradient
  - Read gradient notation
  - Explain gradient direction
  - Connect negative gradients to training
check:
  question: >-
    What is a gradient, such as <math aria-label="nabla L"><mo>&#x2207;</mo><mi>L</mi></math>?
  options:
    - >-
      A vector of partial derivatives.
    - >-
      A matrix of raw data rows only.
    - >-
      The area under a curve.
  answer: vector of partial derivatives
  answerIndex: 0
  explanation: >-
    A gradient collects all relevant partial derivatives into one vector.
checks:
  - question: >-
      Which symbol usually represents the gradient of <math aria-label="L"><mi>L</mi></math>?
    options:
      - >-
        <math aria-label="nabla L"><mo>&#x2207;</mo><mi>L</mi></math>
      - >-
        <math aria-label="L plus one"><mi>L</mi><mo>+</mo><mn>1</mn></math>
      - >-
        <math aria-label="identity matrix"><mi>I</mi></math>
    answer: nabla L
    answerIndex: 0
    explanation: >-
      <math aria-label="nabla"><mo>&#x2207;</mo></math> is read as nabla or del. <math aria-label="nabla L"><mo>&#x2207;</mo><mi>L</mi></math> is the gradient of the loss.
    chapterOrder: 1
  - question: >-
      The gradient <math aria-label="nabla L"><mo>&#x2207;</mo><mi>L</mi></math> points in which local direction?
    options:
      - >-
        Steepest increase
      - >-
        Steepest decrease
      - >-
        Always horizontal
    answer: steepest increase
    answerIndex: 0
    explanation: >-
      The gradient points uphill. Gradient descent moves in the opposite direction to reduce loss.
    chapterOrder: 2
  - question: >-
      If we want to reduce loss, which direction do we usually move?
    options:
      - >-
        Opposite the gradient
      - >-
        Exactly along the gradient
      - >-
        In a random direction every time
    answer: opposite gradient
    answerIndex: 0
    explanation: >-
      The negative gradient points toward steepest local decrease.
    chapterOrder: 3
---

<anibas-page title="A vector of partials" kind="definition"></anibas-page>

A gradient is a vector of partial derivatives.

For a loss that depends on two weights and a bias:

<math display="block" aria-label="L depends on w one w two and b">
  <mi>L</mi>
  <mo>(</mo>
  <msub><mi>w</mi><mn>1</mn></msub>
  <mo>,</mo>
  <msub><mi>w</mi><mn>2</mn></msub>
  <mo>,</mo>
  <mi>b</mi>
  <mo>)</mo>
</math>

the gradient is:

<math display="block" aria-label="gradient L equals vector of partial derivatives">
  <mo>&#x2207;</mo>
  <mi>L</mi>
  <mo>=</mo>
  <mo>[</mo>
  <mtable>
    <mtr><mtd><mfrac><mrow><mo>&#x2202;</mo><mi>L</mi></mrow><mrow><mo>&#x2202;</mo><msub><mi>w</mi><mn>1</mn></msub></mrow></mfrac></mtd></mtr>
    <mtr><mtd><mfrac><mrow><mo>&#x2202;</mo><mi>L</mi></mrow><mrow><mo>&#x2202;</mo><msub><mi>w</mi><mn>2</mn></msub></mrow></mfrac></mtd></mtr>
    <mtr><mtd><mfrac><mrow><mo>&#x2202;</mo><mi>L</mi></mrow><mrow><mo>&#x2202;</mo><mi>b</mi></mrow></mfrac></mtd></mtr>
  </mtable>
  <mo>]</mo>
</math>

Each entry says how sensitive the loss is to one parameter.

<anibas-page title="Gradient direction" kind="info"></anibas-page>

<p class="relation-row relation-row--positive">The gradient points in the direction of <span class="value-highlight value-highlight--increase">steepest local increase</span>.</p>

That can feel backward at first because training usually wants the loss to go down. The trick is to move in the <span class="value-highlight value-highlight--decrease">negative gradient direction</span>:

<math display="block" aria-label="negative gradient">
  <mo>-</mo>
  <mo>&#x2207;</mo>
  <mi>L</mi>
</math>

<p class="relation-row relation-row--negative">The negative gradient is the <span class="value-highlight value-highlight--decrease">steepest local decrease</span> direction.</p>

<anibas-page title="Small example" kind="example"></anibas-page>

Suppose:

<math display="block" aria-label="L equals w one squared plus w two squared">
  <mi>L</mi>
  <mo>=</mo>
  <msubsup><mi>w</mi><mn>1</mn><mn>2</mn></msubsup>
  <mo>+</mo>
  <msubsup><mi>w</mi><mn>2</mn><mn>2</mn></msubsup>
</math>

Then:

<math display="block" aria-label="gradient L equals two w one two w two">
  <mo>&#x2207;</mo>
  <mi>L</mi>
  <mo>=</mo>
  <mo>[</mo>
  <mtable>
    <mtr><mtd><mn>2</mn><msub><mi>w</mi><mn>1</mn></msub></mtd></mtr>
    <mtr><mtd><mn>2</mn><msub><mi>w</mi><mn>2</mn></msub></mtd></mtr>
  </mtable>
  <mo>]</mo>
</math>

If both weights are positive, the gradient points toward larger positive weights, which increases the loss. To reduce loss, move back toward zero.

<anibas-page title="Why ML cares" kind="example"></anibas-page>

Gradient descent, neural network training, and backpropagation all depend on gradients.

The model asks:

<math display="block" aria-label="which parameter direction lowers loss">
  <mtext>Which direction lowers </mtext>
  <mi>L</mi>
  <mtext>?</mtext>
</math>

The gradient answers that question locally.
