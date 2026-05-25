---
title: Exponents
courseId: ml-prerequisites
slug: exponents
module: Algebra
moduleOrder: 1
order: 1
durationMinutes: 16
level: beginner
summary: Learn how powers describe repeated multiplication, scaling, and growth.
outcomes:
  - Read exponent notation
  - Apply basic exponent rules
  - Understand zero and negative exponents
  - Connect exponents to machine learning scale
check:
  question: >-
    What does <math aria-label="two cubed"><msup><mn>2</mn><mn>3</mn></msup></math> mean?
  options:
    - >-
      <math aria-label="two plus three"><mn>2</mn><mo>+</mo><mn>3</mn></math>
    - >-
      <math aria-label="two times two times two"><mn>2</mn><mo>&#x00D7;</mo><mn>2</mn><mo>&#x00D7;</mo><mn>2</mn></math>
    - >-
      <math aria-label="three times three"><mn>3</mn><mo>&#x00D7;</mo><mn>3</mn></math>
  answer: 2 times 2 times 2
  answerIndex: 1
  explanation: An exponent tells you how many times to multiply the base by itself.
checks:
  - question: >-
      In <math aria-label="five cubed"><msup><mn>5</mn><mn>3</mn></msup></math>, what is the base?
    options:
      - >-
        <math aria-label="five"><mn>5</mn></math>
      - >-
        <math aria-label="three"><mn>3</mn></math>
      - >-
        <math aria-label="fifteen"><mn>15</mn></math>
    answer: "5"
    answerIndex: 0
    explanation: The base is the number being repeatedly multiplied.
    chapterOrder: 1
  - question: >-
      What is <math aria-label="x squared times x cubed"><msup><mi>x</mi><mn>2</mn></msup><mo>&#x00D7;</mo><msup><mi>x</mi><mn>3</mn></msup></math>?
    options:
      - >-
        <math aria-label="x to the fifth"><msup><mi>x</mi><mn>5</mn></msup></math>
      - >-
        <math aria-label="x to the sixth"><msup><mi>x</mi><mn>6</mn></msup></math>
      - >-
        <math aria-label="x to the first"><msup><mi>x</mi><mn>1</mn></msup></math>
    answer: x^5
    answerIndex: 0
    explanation: When multiplying powers with the same base, add the exponents.
    chapterOrder: 2
  - question: >-
      What does <math aria-label="x to the zero"><msup><mi>x</mi><mn>0</mn></msup></math> equal when <math aria-label="x"><mi>x</mi></math> is not zero?
    options:
      - >-
        <math aria-label="zero"><mn>0</mn></math>
      - >-
        <math aria-label="one"><mn>1</mn></math>
      - >-
        <math aria-label="x"><mi>x</mi></math>
    answer: "1"
    answerIndex: 1
    explanation: Any nonzero base raised to the power 0 equals 1.
    chapterOrder: 3
  - question: >-
      What is <math aria-label="x to the negative two"><msup><mi>x</mi><mrow><mo>-</mo><mn>2</mn></mrow></msup></math>?
    options:
      - >-
        <math aria-label="one over x squared"><mfrac><mn>1</mn><msup><mi>x</mi><mn>2</mn></msup></mfrac></math>
      - >-
        <math aria-label="negative two x"><mo>-</mo><mn>2</mn><mi>x</mi></math>
      - >-
        <math aria-label="x over two"><mfrac><mi>x</mi><mn>2</mn></mfrac></math>
    answer: 1 / x^2
    answerIndex: 0
    explanation: A negative exponent moves the power to the denominator.
    chapterOrder: 3
---

<anibas-page title="Powers as repeated multiplication" kind="definition"></anibas-page>

An exponent is a compact way to write repeated multiplication.

<math display="block" aria-label="two cubed equals two times two times two equals eight">
  <msup><mn>2</mn><mn>3</mn></msup>
  <mo>=</mo>
  <mn>2</mn>
  <mo>&#x00D7;</mo>
  <mn>2</mn>
  <mo>&#x00D7;</mo>
  <mn>2</mn>
  <mo>=</mo>
  <mn>8</mn>
</math>

The bottom number is the base. The raised number is the exponent or power.

In machine learning, exponents show up when values grow quickly, shrink quickly, or measure squared error.

<anibas-page title="Multiply powers with the same base" kind="example"></anibas-page>

When powers have the same base, multiplication adds their exponents.

<math display="block" aria-label="x squared times x cubed equals x to the fifth">
  <msup><mi>x</mi><mn>2</mn></msup>
  <mo>&#x00D7;</mo>
  <msup><mi>x</mi><mn>3</mn></msup>
  <mo>=</mo>
  <msup><mi>x</mi><mrow><mn>2</mn><mo>+</mo><mn>3</mn></mrow></msup>
  <mo>=</mo>
  <msup><mi>x</mi><mn>5</mn></msup>
</math>

Why? The first power has two copies of <math><mi>x</mi></math>, and the second has three more copies.

<anibas-page title="Zero and negative exponents" kind="info"></anibas-page>

Any nonzero number to the power of zero equals one.

<math display="block" aria-label="x to the zero equals one">
  <msup><mi>x</mi><mn>0</mn></msup>
  <mo>=</mo>
  <mn>1</mn>
</math>

A negative exponent means reciprocal.

<math display="block" aria-label="x to the negative two equals one over x squared">
  <msup><mi>x</mi><mrow><mo>-</mo><mn>2</mn></mrow></msup>
  <mo>=</mo>
  <mfrac>
    <mn>1</mn>
    <msup><mi>x</mi><mn>2</mn></msup>
  </mfrac>
</math>

This matters when a formula needs a quantity to shrink as another value grows.

<anibas-page title="Why ML cares" kind="example"></anibas-page>

Squared error uses an exponent:

<math display="block" aria-label="squared error equals prediction minus target squared">
  <mtext>squared error</mtext>
  <mo>=</mo>
  <msup>
    <mrow>
      <mo>(</mo>
      <mtext>prediction</mtext>
      <mo>-</mo>
      <mtext>target</mtext>
      <mo>)</mo>
    </mrow>
    <mn>2</mn>
  </msup>
</math>

Squaring makes negative and positive mistakes both count as positive error, and it punishes larger mistakes more strongly.
