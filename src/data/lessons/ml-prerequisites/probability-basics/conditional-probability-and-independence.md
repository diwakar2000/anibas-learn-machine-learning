---
title: Conditional Probability and Independence
courseId: ml-prerequisites
slug: conditional-probability-and-independence
module: Probability Basics
moduleOrder: 8
order: 2
durationMinutes: 26
level: beginner
summary: Learn P(A|B), the probability of A given B, and the independence rule used in probabilistic models.
outcomes:
  - Interpret conditional probability
  - Use the formula for P(A|B)
  - Explain event independence
  - Recognize why independence assumptions matter in ML
check:
  question: >-
    What does <math aria-label="P of A given B"><mi>P</mi><mo>(</mo><mi>A</mi><mo>|</mo><mi>B</mi><mo>)</mo></math> mean?
  options:
    - >-
      Probability of <math aria-label="A"><mi>A</mi></math> given that <math aria-label="B"><mi>B</mi></math> happened.
    - >-
      Probability of <math aria-label="A"><mi>A</mi></math> plus <math aria-label="B"><mi>B</mi></math>.
    - >-
      Probability that neither event can happen.
  answer: A given B
  answerIndex: 0
  explanation: >-
    Conditional probability updates the question after we know that <math aria-label="B"><mi>B</mi></math> happened.
checks:
  - question: >-
      Which formula gives <math aria-label="P of A given B"><mi>P</mi><mo>(</mo><mi>A</mi><mo>|</mo><mi>B</mi><mo>)</mo></math>?
    options:
      - >-
        <math aria-label="P of A given B equals P of A intersection B over P of B"><mi>P</mi><mo>(</mo><mi>A</mi><mo>|</mo><mi>B</mi><mo>)</mo><mo>=</mo><mfrac><mrow><mi>P</mi><mo>(</mo><mi>A</mi><mo>&#x2229;</mo><mi>B</mi><mo>)</mo></mrow><mrow><mi>P</mi><mo>(</mo><mi>B</mi><mo>)</mo></mrow></mfrac></math>
      - >-
        <math aria-label="P of A given B equals P of A plus P of B"><mi>P</mi><mo>(</mo><mi>A</mi><mo>|</mo><mi>B</mi><mo>)</mo><mo>=</mo><mi>P</mi><mo>(</mo><mi>A</mi><mo>)</mo><mo>+</mo><mi>P</mi><mo>(</mo><mi>B</mi><mo>)</mo></math>
      - >-
        <math aria-label="P of A given B equals one minus P of A"><mi>P</mi><mo>(</mo><mi>A</mi><mo>|</mo><mi>B</mi><mo>)</mo><mo>=</mo><mn>1</mn><mo>-</mo><mi>P</mi><mo>(</mo><mi>A</mi><mo>)</mo></math>
    answer: conditional formula
    answerIndex: 0
    explanation: >-
      Conditional probability restricts attention to cases where <math aria-label="B"><mi>B</mi></math> happened, so <math aria-label="P of B"><mi>P</mi><mo>(</mo><mi>B</mi><mo>)</mo></math> is the denominator.
    chapterOrder: 2
  - question: >-
      If <math aria-label="P of A intersection B equals zero point two"><mi>P</mi><mo>(</mo><mi>A</mi><mo>&#x2229;</mo><mi>B</mi><mo>)</mo><mo>=</mo><mn>0.2</mn></math> and <math aria-label="P of B equals zero point five"><mi>P</mi><mo>(</mo><mi>B</mi><mo>)</mo><mo>=</mo><mn>0.5</mn></math>, what is <math aria-label="P of A given B"><mi>P</mi><mo>(</mo><mi>A</mi><mo>|</mo><mi>B</mi><mo>)</mo></math>?
    options:
      - >-
        <math aria-label="zero point four"><mn>0.4</mn></math>
      - >-
        <math aria-label="zero point seven"><mn>0.7</mn></math>
      - >-
        <math aria-label="zero point one"><mn>0.1</mn></math>
    answer: "0.4"
    answerIndex: 0
    explanation: >-
      <math aria-label="zero point two divided by zero point five equals zero point four"><mn>0.2</mn><mo>/</mo><mn>0.5</mn><mo>=</mo><mn>0.4</mn></math>.
    chapterOrder: 2
  - question: >-
      Which condition means <math aria-label="A and B"><mi>A</mi></math> and <math aria-label="B"><mi>B</mi></math> are independent?
    options:
      - >-
        <math aria-label="P A intersection B equals P A P B"><mi>P</mi><mo>(</mo><mi>A</mi><mo>&#x2229;</mo><mi>B</mi><mo>)</mo><mo>=</mo><mi>P</mi><mo>(</mo><mi>A</mi><mo>)</mo><mi>P</mi><mo>(</mo><mi>B</mi><mo>)</mo></math>
      - >-
        <math aria-label="P A equals zero"><mi>P</mi><mo>(</mo><mi>A</mi><mo>)</mo><mo>=</mo><mn>0</mn></math>
      - >-
        <math aria-label="A union B equals empty"><mi>A</mi><mo>&#x222A;</mo><mi>B</mi><mo>=</mo><mo>&#x2205;</mo></math>
    answer: independence rule
    answerIndex: 0
    explanation: >-
      Independence means knowing one event happened does not change the probability of the other.
    chapterOrder: 3
---

<anibas-page title="Given that B happened" kind="definition"></anibas-page>

Conditional probability asks for probability after new information is known.

<math display="block" aria-label="P of A given B">
  <mi>P</mi>
  <mo>(</mo>
  <mi>A</mi>
  <mo>|</mo>
  <mi>B</mi>
  <mo>)</mo>
</math>

Read it as: probability of <math><mi>A</mi></math> given that <math><mi>B</mi></math> happened.

This is very important because ML systems constantly update beliefs when new evidence appears.

<anibas-page title="Conditional probability formula" kind="definition"></anibas-page>

The formula is:

<math display="block" aria-label="P of A given B equals P of A intersection B divided by P of B">
  <mi>P</mi>
  <mo>(</mo><mi>A</mi><mo>|</mo><mi>B</mi><mo>)</mo>
  <mo>=</mo>
  <mfrac>
    <mrow><mi>P</mi><mo>(</mo><mi>A</mi><mo>&#x2229;</mo><mi>B</mi><mo>)</mo></mrow>
    <mrow><mi>P</mi><mo>(</mo><mi>B</mi><mo>)</mo></mrow>
  </mfrac>
</math>

The numerator counts cases where both <math><mi>A</mi></math> and <math><mi>B</mi></math> happen.

The denominator restricts the world to cases where <math><mi>B</mi></math> happened.

<anibas-page title="Small calculation" kind="example"></anibas-page>

Suppose:

<math display="block" aria-label="P A intersection B equals zero point two and P B equals zero point five">
  <mi>P</mi><mo>(</mo><mi>A</mi><mo>&#x2229;</mo><mi>B</mi><mo>)</mo><mo>=</mo><mn>0.2</mn>
  <mtext> and </mtext>
  <mi>P</mi><mo>(</mo><mi>B</mi><mo>)</mo><mo>=</mo><mn>0.5</mn>
</math>

Then:

<math display="block" aria-label="P A given B equals zero point two over zero point five equals zero point four">
  <mi>P</mi><mo>(</mo><mi>A</mi><mo>|</mo><mi>B</mi><mo>)</mo>
  <mo>=</mo>
  <mfrac><mn>0.2</mn><mn>0.5</mn></mfrac>
  <mo>=</mo>
  <mn>0.4</mn>
</math>

<anibas-page title="Independence" kind="definition"></anibas-page>

Two events are independent if one event does not change the probability of the other.

The key test is:

<math display="block" aria-label="P of A intersection B equals P of A P of B">
  <mi>P</mi>
  <mo>(</mo><mi>A</mi><mo>&#x2229;</mo><mi>B</mi><mo>)</mo>
  <mo>=</mo>
  <mi>P</mi>
  <mo>(</mo><mi>A</mi><mo>)</mo>
  <mi>P</mi>
  <mo>(</mo><mi>B</mi><mo>)</mo>
</math>

Independence is a strong assumption. Some models use it to simplify probability calculations, but real-world features are often dependent.
