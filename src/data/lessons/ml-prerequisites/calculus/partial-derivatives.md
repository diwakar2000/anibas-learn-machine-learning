---
title: Partial Derivatives
courseId: ml-prerequisites
slug: partial-derivatives
module: Calculus
moduleOrder: 5
order: 3
durationMinutes: 30
level: advanced
summary: Learn how partial derivatives measure change when a function depends on many variables or parameters.
outcomes:
  - Explain why ML needs partial derivatives
  - Read partial derivative notation
  - Interpret partials for L(w, b)
  - Calculate simple partial derivatives
check:
  question: >-
    What does <math aria-label="partial L partial w"><mfrac><mrow><mo>&#x2202;</mo><mi>L</mi></mrow><mrow><mo>&#x2202;</mo><mi>w</mi></mrow></mfrac></math> mean?
  options:
    - >-
      How <math aria-label="L"><mi>L</mi></math> changes when <math aria-label="w"><mi>w</mi></math> changes while other variables are held fixed.
    - >-
      How <math aria-label="w"><mi>w</mi></math> changes when all variables change at once.
    - >-
      The total area under <math aria-label="L"><mi>L</mi></math>.
  answer: L changes with w
  answerIndex: 0
  explanation: >-
    A partial derivative changes one input at a time and treats the other inputs as constants.
checks:
  - question: >-
      If <math aria-label="L of w b"><mi>L</mi><mo>(</mo><mi>w</mi><mo>,</mo><mi>b</mi><mo>)</mo></math> depends on <math aria-label="w"><mi>w</mi></math> and <math aria-label="b"><mi>b</mi></math>, what does <math aria-label="partial L partial b"><mfrac><mrow><mo>&#x2202;</mo><mi>L</mi></mrow><mrow><mo>&#x2202;</mo><mi>b</mi></mrow></mfrac></math> hold fixed?
    options:
      - >-
        <math aria-label="w"><mi>w</mi></math>
      - >-
        <math aria-label="b"><mi>b</mi></math>
      - >-
        <math aria-label="L"><mi>L</mi></math>
    answer: w fixed
    answerIndex: 0
    explanation: >-
      When differentiating with respect to <math aria-label="b"><mi>b</mi></math>, other variables such as <math aria-label="w"><mi>w</mi></math> are treated as constants.
    chapterOrder: 1
  - question: >-
      For <math aria-label="L equals w squared plus b squared"><mi>L</mi><mo>=</mo><msup><mi>w</mi><mn>2</mn></msup><mo>+</mo><msup><mi>b</mi><mn>2</mn></msup></math>, what is <math aria-label="partial L partial w"><mfrac><mrow><mo>&#x2202;</mo><mi>L</mi></mrow><mrow><mo>&#x2202;</mo><mi>w</mi></mrow></mfrac></math>?
    options:
      - >-
        <math aria-label="two w"><mn>2</mn><mi>w</mi></math>
      - >-
        <math aria-label="two b"><mn>2</mn><mi>b</mi></math>
      - >-
        <math aria-label="zero"><mn>0</mn></math>
    answer: 2w
    answerIndex: 0
    explanation: >-
      Treat <math aria-label="b squared"><msup><mi>b</mi><mn>2</mn></msup></math> as constant with respect to <math aria-label="w"><mi>w</mi></math>, so it becomes <math aria-label="zero"><mn>0</mn></math>.
    chapterOrder: 2
  - question: >-
      Why are partial derivatives central to machine learning?
    options:
      - >-
        Models usually have many parameters.
      - >-
        Models only use one number.
      - >-
        Partial derivatives remove optimization.
    answer: many parameters
    answerIndex: 0
    explanation: >-
      A model may have thousands or millions of parameters, so training needs to know how the loss changes with each one.
    chapterOrder: 3
---

<anibas-page title="Many variables" kind="definition"></anibas-page>

Machine learning models usually do not depend on one variable. They depend on many parameters.

For example, a simple model may have a weight and a bias:

<math display="block" aria-label="L of w b">
  <mi>L</mi>
  <mo>(</mo>
  <mi>w</mi>
  <mo>,</mo>
  <mi>b</mi>
  <mo>)</mo>
</math>

The loss <math><mi>L</mi></math> depends on both <math><mi>w</mi></math> and <math><mi>b</mi></math>. A partial derivative asks how the loss changes when one parameter changes and the others stay fixed.

<anibas-page title="Partial notation" kind="info"></anibas-page>

The curly symbol <math><mo>&#x2202;</mo></math> means partial derivative.

For the weight:

<math display="block" aria-label="partial L partial w">
  <mfrac>
    <mrow><mo>&#x2202;</mo><mi>L</mi></mrow>
    <mrow><mo>&#x2202;</mo><mi>w</mi></mrow>
  </mfrac>
</math>

For the bias:

<math display="block" aria-label="partial L partial b">
  <mfrac>
    <mrow><mo>&#x2202;</mo><mi>L</mi></mrow>
    <mrow><mo>&#x2202;</mo><mi>b</mi></mrow>
  </mfrac>
</math>

These tell you how the loss changes when one parameter changes.

<anibas-page title="Hold others fixed" kind="example"></anibas-page>

Suppose:

<math display="block" aria-label="L equals w squared plus b squared">
  <mi>L</mi>
  <mo>=</mo>
  <msup><mi>w</mi><mn>2</mn></msup>
  <mo>+</mo>
  <msup><mi>b</mi><mn>2</mn></msup>
</math>

The partial derivative with respect to <math><mi>w</mi></math> is:

<math display="block" aria-label="partial L partial w equals two w">
  <mfrac><mrow><mo>&#x2202;</mo><mi>L</mi></mrow><mrow><mo>&#x2202;</mo><mi>w</mi></mrow></mfrac>
  <mo>=</mo>
  <mn>2</mn>
  <mi>w</mi>
</math>

Why? Because <math><msup><mi>b</mi><mn>2</mn></msup></math> is treated like a constant while differentiating with respect to <math><mi>w</mi></math>.

Similarly:

<math display="block" aria-label="partial L partial b equals two b">
  <mfrac><mrow><mo>&#x2202;</mo><mi>L</mi></mrow><mrow><mo>&#x2202;</mo><mi>b</mi></mrow></mfrac>
  <mo>=</mo>
  <mn>2</mn>
  <mi>b</mi>
</math>

<anibas-page title="Why ML cares" kind="example"></anibas-page>

A real model can have many weights:

<math display="block" aria-label="w one through w n">
  <msub><mi>w</mi><mn>1</mn></msub>
  <mo>,</mo>
  <msub><mi>w</mi><mn>2</mn></msub>
  <mo>,</mo>
  <mo>&#x2026;</mo>
  <mo>,</mo>
  <msub><mi>w</mi><mi>n</mi></msub>
</math>

Training asks how the loss changes with each parameter. Partial derivatives make that possible.
