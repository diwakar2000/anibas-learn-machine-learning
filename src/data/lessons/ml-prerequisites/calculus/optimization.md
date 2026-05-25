---
title: Optimization
courseId: ml-prerequisites
slug: optimization
module: Calculus
moduleOrder: 5
order: 5
durationMinutes: 38
level: advanced
summary: Learn minima, maxima, convexity, learning rate, and the gradient descent update used across machine learning.
outcomes:
  - Distinguish minimum and maximum points
  - Explain local and global minima
  - Compare convex and non-convex functions
  - Apply the gradient descent update
check:
  question: >-
    Which update is the gradient descent update for one weight <math aria-label="w"><mi>w</mi></math>?
  options:
    - >-
      <math aria-label="w assigned w minus alpha partial L partial w"><mi>w</mi><mo>:=</mo><mi>w</mi><mo>-</mo><mi>&#x03B1;</mi><mfrac><mrow><mo>&#x2202;</mo><mi>L</mi></mrow><mrow><mo>&#x2202;</mo><mi>w</mi></mrow></mfrac></math>
    - >-
      <math aria-label="w assigned w plus L"><mi>w</mi><mo>:=</mo><mi>w</mi><mo>+</mo><mi>L</mi></math>
    - >-
      <math aria-label="w assigned zero every time"><mi>w</mi><mo>:=</mo><mn>0</mn></math>
  answer: gradient descent update
  answerIndex: 0
  explanation: >-
    Gradient descent subtracts a scaled gradient so the parameter moves toward lower loss.
checks:
  - question: >-
      What is a local minimum?
    options:
      - >-
        A point lower than nearby points, but not necessarily the lowest everywhere.
      - >-
        The highest point on the entire curve.
      - >-
        A point where no data exists.
    answer: lower than nearby
    answerIndex: 0
    explanation: >-
      A local minimum is a valley in its neighborhood. A different valley elsewhere may be lower.
    chapterOrder: 1
  - question: >-
      What is a global minimum?
    options:
      - >-
        The lowest point over the whole function.
      - >-
        Any point with a positive derivative.
      - >-
        The point with the largest learning rate.
    answer: lowest overall
    answerIndex: 0
    explanation: >-
      The global minimum is the best possible minimum across the entire function.
    chapterOrder: 1
  - question: >-
      What does the learning rate <math aria-label="alpha"><mi>&#x03B1;</mi></math> control?
    options:
      - >-
        Step size during an update.
      - >-
        Number of features in the data.
      - >-
        Whether the loss exists.
    answer: step size
    answerIndex: 0
    explanation: >-
      The learning rate controls how far the parameter moves in response to the gradient.
    chapterOrder: 4
  - question: >-
      Why can non-convex optimization be harder?
    options:
      - >-
        It can contain many local minima and curved regions.
      - >-
        It has no parameters.
      - >-
        Its gradient is always zero.
    answer: many local minima
    answerIndex: 0
    explanation: >-
      Non-convex landscapes can have many valleys, flat areas, and complicated paths.
    chapterOrder: 3
---

<anibas-page title="Optimization goal" kind="definition"></anibas-page>

Optimization means choosing values that make a function as small or as large as possible.

In machine learning, we usually minimize loss:

<math display="block" aria-label="choose parameters that minimize loss">
  <mtext>choose parameters to minimize </mtext>
  <mi>L</mi>
</math>

Loss measures how wrong the model is. Lower loss usually means better predictions on the training objective.

<anibas-page title="Minimum and maximum" kind="definition"></anibas-page>

A minimum is a low point. A maximum is a high point.

A local minimum is lower than nearby points:

<math display="block" aria-label="local minimum lower than nearby points">
  <mtext>local minimum</mtext>
  <mo>=</mo>
  <mtext>lower than nearby points</mtext>
</math>

A global minimum is the lowest point overall:

<math display="block" aria-label="global minimum lowest overall">
  <mtext>global minimum</mtext>
  <mo>=</mo>
  <mtext>lowest point over the whole function</mtext>
</math>

Training a model is hard because we usually do not see the whole loss surface at once.

<anibas-page title="Convex and non-convex" kind="info"></anibas-page>

A convex loss landscape is shaped like one broad bowl. In a convex function, a local minimum is also the global minimum.

Many simple models have convex objectives. Many neural networks are non-convex.

A non-convex function can have many valleys, ridges, plateaus, and saddle points. This does not make learning impossible, but it makes optimization more subtle.

<math display="block" aria-label="convex easier non convex harder">
  <mtext>convex</mtext>
  <mo>&#x2192;</mo>
  <mtext>simpler optimization</mtext>
  <mspace width="1em" />
  <mtext>non-convex</mtext>
  <mo>&#x2192;</mo>
  <mtext>many possible paths</mtext>
</math>

<anibas-page title="Gradient descent" kind="definition"></anibas-page>

Gradient descent updates a parameter by moving opposite the gradient.

For one weight:

<math display="block" aria-label="w assigned w minus alpha partial L partial w">
  <mi>w</mi>
  <mo>:=</mo>
  <mi>w</mi>
  <mo>-</mo>
  <mi>&#x03B1;</mi>
  <mfrac>
    <mrow><mo>&#x2202;</mo><mi>L</mi></mrow>
    <mrow><mo>&#x2202;</mo><mi>w</mi></mrow>
  </mfrac>
</math>

Where:

- <math><mi>w</mi></math> is the weight.
- <math><mi>&#x03B1;</mi></math> is the learning rate.
- <math><mfrac><mrow><mo>&#x2202;</mo><mi>L</mi></mrow><mrow><mo>&#x2202;</mo><mi>w</mi></mrow></mfrac></math> is the gradient for that weight.

This is one of the most important formulas in machine learning.

<anibas-page title="Learning rate" kind="example"></anibas-page>

The learning rate controls step size.

If <math><mi>&#x03B1;</mi></math> is too small, training can be painfully slow.

If <math><mi>&#x03B1;</mi></math> is too large, training can overshoot good values and become unstable.

The model is trying to walk downhill, but the step size matters.

<math display="block" aria-label="new weight equals old weight minus step">
  <mtext>new weight</mtext>
  <mo>=</mo>
  <mtext>old weight</mtext>
  <mo>-</mo>
  <mtext>step size times slope</mtext>
</math>

<anibas-page title="Why ML cares" kind="example"></anibas-page>

Training is repeated optimization.

The loop is:

1. Make predictions.
2. Measure loss.
3. Compute gradients.
4. Update parameters.
5. Repeat.

This is why derivatives and gradients are not just math decoration. They are the steering system of model training.
