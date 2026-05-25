---
title: Derivative Rules
courseId: ml-prerequisites
slug: derivative-rules
module: Calculus
moduleOrder: 5
order: 2
durationMinutes: 36
level: advanced
summary: Learn the derivative rules you need for machine learning, especially the chain rule behind backpropagation.
outcomes:
  - Apply the power, constant, and sum rules
  - Use constant multiple and product rules
  - Explain why the chain rule matters
  - Connect repeated chain rule to backpropagation
check:
  question: >-
    Which rule is especially important for backpropagation?
  options:
    - >-
      Chain rule
    - >-
      Constant rule only
    - >-
      Identity matrix rule
  answer: Chain rule
  answerIndex: 0
  explanation: >-
    Backpropagation repeatedly applies the chain rule through layers of a neural network.
checks:
  - question: >-
      What is <math aria-label="d over d x x to the n"><mfrac><mi>d</mi><mrow><mi>d</mi><mi>x</mi></mrow></mfrac><msup><mi>x</mi><mi>n</mi></msup></math>?
    options:
      - >-
        <math aria-label="n x to the n minus one"><mi>n</mi><msup><mi>x</mi><mrow><mi>n</mi><mo>-</mo><mn>1</mn></mrow></msup></math>
      - >-
        <math aria-label="x to the n plus one"><msup><mi>x</mi><mrow><mi>n</mi><mo>+</mo><mn>1</mn></mrow></msup></math>
      - >-
        <math aria-label="zero"><mn>0</mn></math>
    answer: power rule
    answerIndex: 0
    explanation: >-
      The power rule lowers the power by one and multiplies by the old power.
    chapterOrder: 1
  - question: >-
      What is <math aria-label="d over d x c"><mfrac><mi>d</mi><mrow><mi>d</mi><mi>x</mi></mrow></mfrac><mi>c</mi></math> when <math aria-label="c"><mi>c</mi></math> is constant?
    options:
      - >-
        <math aria-label="zero"><mn>0</mn></math>
      - >-
        <math aria-label="c"><mi>c</mi></math>
      - >-
        <math aria-label="x"><mi>x</mi></math>
    answer: "0"
    answerIndex: 0
    explanation: >-
      A constant does not change as <math aria-label="x"><mi>x</mi></math> changes, so its derivative is <math aria-label="zero"><mn>0</mn></math>.
    chapterOrder: 2
  - question: >-
      Which formula is the product rule?
    options:
      - >-
        <math aria-label="d over d x f x g x equals f prime x g x plus f x g prime x"><mfrac><mi>d</mi><mrow><mi>d</mi><mi>x</mi></mrow></mfrac><mo>[</mo><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mi>g</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>]</mo><mo>=</mo><msup><mi>f</mi><mo>&#x2032;</mo></msup><mo>(</mo><mi>x</mi><mo>)</mo><mi>g</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>+</mo><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><msup><mi>g</mi><mo>&#x2032;</mo></msup><mo>(</mo><mi>x</mi><mo>)</mo></math>
      - >-
        <math aria-label="f plus g"><mi>f</mi><mo>+</mo><mi>g</mi></math>
      - >-
        <math aria-label="f prime g prime"><msup><mi>f</mi><mo>&#x2032;</mo></msup><msup><mi>g</mi><mo>&#x2032;</mo></msup></math>
    answer: product rule
    answerIndex: 0
    explanation: >-
      The product rule differentiates both factors, one at a time, and adds the results.
    chapterOrder: 4
  - question: >-
      Which rule differentiates <math aria-label="f of g of x"><mi>f</mi><mo>(</mo><mi>g</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>)</mo></math>?
    options:
      - >-
        Chain rule
      - >-
        Constant rule
      - >-
        Sum rule only
    answer: Chain rule
    answerIndex: 0
    explanation: >-
      Nested functions need the chain rule: differentiate the outside, keep the inside, then multiply by the derivative of the inside.
    chapterOrder: 5
---

<anibas-page title="Power rule" kind="definition"></anibas-page>

The power rule is one of the first rules to memorize:

<math display="block" aria-label="d over d x x to the n equals n x to the n minus one">
  <mfrac><mi>d</mi><mrow><mi>d</mi><mi>x</mi></mrow></mfrac>
  <msup><mi>x</mi><mi>n</mi></msup>
  <mo>=</mo>
  <mi>n</mi>
  <msup><mi>x</mi><mrow><mi>n</mi><mo>-</mo><mn>1</mn></mrow></msup>
</math>

Example:

<math display="block" aria-label="d over d x x cubed equals three x squared">
  <mfrac><mi>d</mi><mrow><mi>d</mi><mi>x</mi></mrow></mfrac>
  <msup><mi>x</mi><mn>3</mn></msup>
  <mo>=</mo>
  <mn>3</mn>
  <msup><mi>x</mi><mn>2</mn></msup>
</math>

The exponent comes down in front, then the exponent decreases by one.

<anibas-page title="Constants and scaling" kind="definition"></anibas-page>

The derivative of a constant is zero:

<math display="block" aria-label="d over d x c equals zero">
  <mfrac><mi>d</mi><mrow><mi>d</mi><mi>x</mi></mrow></mfrac>
  <mi>c</mi>
  <mo>=</mo>
  <mn>0</mn>
</math>

A constant multiple stays outside the derivative:

<math display="block" aria-label="d over d x c f x equals c f prime x">
  <mfrac><mi>d</mi><mrow><mi>d</mi><mi>x</mi></mrow></mfrac>
  <mi>c</mi>
  <mi>f</mi>
  <mo>(</mo><mi>x</mi><mo>)</mo>
  <mo>=</mo>
  <mi>c</mi>
  <msup><mi>f</mi><mo>&#x2032;</mo></msup>
  <mo>(</mo><mi>x</mi><mo>)</mo>
</math>

So <math><mn>5</mn><msup><mi>x</mi><mn>2</mn></msup></math> becomes <math><mn>10</mn><mi>x</mi></math>.

<anibas-page title="Sum rule" kind="definition"></anibas-page>

The derivative of a sum is the sum of the derivatives:

<math display="block" aria-label="d over d x f x plus g x equals f prime x plus g prime x">
  <mfrac><mi>d</mi><mrow><mi>d</mi><mi>x</mi></mrow></mfrac>
  <mo>[</mo><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>+</mo><mi>g</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>]</mo>
  <mo>=</mo>
  <msup><mi>f</mi><mo>&#x2032;</mo></msup><mo>(</mo><mi>x</mi><mo>)</mo>
  <mo>+</mo>
  <msup><mi>g</mi><mo>&#x2032;</mo></msup><mo>(</mo><mi>x</mi><mo>)</mo>
</math>

This is why you can differentiate a polynomial term by term.

<anibas-page title="Product rule" kind="definition"></anibas-page>

When two functions are multiplied, use the product rule:

<math display="block" aria-label="d over d x f x g x equals f prime x g x plus f x g prime x">
  <mfrac><mi>d</mi><mrow><mi>d</mi><mi>x</mi></mrow></mfrac>
  <mo>[</mo><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mi>g</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>]</mo>
  <mo>=</mo>
  <msup><mi>f</mi><mo>&#x2032;</mo></msup><mo>(</mo><mi>x</mi><mo>)</mo><mi>g</mi><mo>(</mo><mi>x</mi><mo>)</mo>
  <mo>+</mo>
  <mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><msup><mi>g</mi><mo>&#x2032;</mo></msup><mo>(</mo><mi>x</mi><mo>)</mo>
</math>

One factor changes while the other stays, then they swap roles.

<anibas-page title="Chain rule" kind="definition"></anibas-page>

The chain rule is for nested functions:

<math display="block" aria-label="d over d x f of g of x equals f prime of g of x times g prime x">
  <mfrac><mi>d</mi><mrow><mi>d</mi><mi>x</mi></mrow></mfrac>
  <mi>f</mi><mo>(</mo><mi>g</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>)</mo>
  <mo>=</mo>
  <msup><mi>f</mi><mo>&#x2032;</mo></msup><mo>(</mo><mi>g</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>)</mo>
  <msup><mi>g</mi><mo>&#x2032;</mo></msup><mo>(</mo><mi>x</mi><mo>)</mo>
</math>

Plain language: differentiate the outside while leaving the inside alone, then multiply by the derivative of the inside.

<anibas-page title="Why chain rule matters" kind="example"></anibas-page>

Neural networks are nested functions. A layer feeds into another layer, which feeds into a loss.

Backpropagation is basically repeated chain rule. It asks: how does the loss change with this weight, through all the layers that connect them?

That is why the chain rule is one of the most important calculus ideas in machine learning.
