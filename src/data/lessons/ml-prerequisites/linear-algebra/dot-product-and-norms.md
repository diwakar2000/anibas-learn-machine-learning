---
title: Dot Product and Norms
courseId: ml-prerequisites
slug: dot-product-and-norms
module: Linear Algebra
moduleOrder: 4
order: 2
durationMinutes: 20
level: intermediate
summary: Learn the dot product, vector magnitude, and unit vectors as tools for measuring direction and size.
outcomes:
  - Calculate a dot product
  - Read vector magnitude or norm
  - Create a unit vector
  - Connect dot products to alignment
check:
  question: >-
    What is <math aria-label="a dot b"><mi>a</mi><mo>&#x22C5;</mo><mi>b</mi></math> for <math aria-label="a equals one two"><mi>a</mi><mo>=</mo><mo>[</mo><mn>1</mn><mo>,</mo><mn>2</mn><mo>]</mo></math> and <math aria-label="b equals three four"><mi>b</mi><mo>=</mo><mo>[</mo><mn>3</mn><mo>,</mo><mn>4</mn><mo>]</mo></math>?
  options:
    - >-
      <math aria-label="eleven"><mn>11</mn></math>
    - >-
      <math aria-label="ten"><mn>10</mn></math>
    - >-
      <math aria-label="seven"><mn>7</mn></math>
  answer: "11"
  answerIndex: 0
  explanation: >-
    Multiply matching components and add: <math aria-label="one times three plus two times four equals eleven"><mn>1</mn><mo>&#x00D7;</mo><mn>3</mn><mo>+</mo><mn>2</mn><mo>&#x00D7;</mo><mn>4</mn><mo>=</mo><mn>11</mn></math>.
checks:
  - question: >-
      Which formula is the dot product?
    options:
      - >-
        <math aria-label="a dot b equals a one b one plus a two b two through a n b n"><mi>a</mi><mo>&#x22C5;</mo><mi>b</mi><mo>=</mo><msub><mi>a</mi><mn>1</mn></msub><msub><mi>b</mi><mn>1</mn></msub><mo>+</mo><msub><mi>a</mi><mn>2</mn></msub><msub><mi>b</mi><mn>2</mn></msub><mo>+</mo><mo>&#x2026;</mo><mo>+</mo><msub><mi>a</mi><mi>n</mi></msub><msub><mi>b</mi><mi>n</mi></msub></math>
      - >-
        <math aria-label="a plus b"><mi>a</mi><mo>+</mo><mi>b</mi></math>
      - >-
        <math aria-label="a divided by b"><mi>a</mi><mo>/</mo><mi>b</mi></math>
    answer: dot product formula
    answerIndex: 0
    explanation: >-
      The dot product multiplies matching components and adds the results.
    chapterOrder: 1
  - question: >-
      What is the magnitude of <math aria-label="x equals three four"><mi>x</mi><mo>=</mo><mo>[</mo><mn>3</mn><mo>,</mo><mn>4</mn><mo>]</mo></math>?
    options:
      - >-
        <math aria-label="five"><mn>5</mn></math>
      - >-
        <math aria-label="seven"><mn>7</mn></math>
      - >-
        <math aria-label="twenty five"><mn>25</mn></math>
    answer: "5"
    answerIndex: 0
    explanation: >-
      <math aria-label="norm of x equals square root of three squared plus four squared equals five"><mo>&#x2225;</mo><mi>x</mi><mo>&#x2225;</mo><mo>=</mo><msqrt><mrow><msup><mn>3</mn><mn>2</mn></msup><mo>+</mo><msup><mn>4</mn><mn>2</mn></msup></mrow></msqrt><mo>=</mo><mn>5</mn></math>.
    chapterOrder: 2
  - question: >-
      What is special about a unit vector <math aria-label="u"><mi>u</mi></math>?
    options:
      - >-
        Its magnitude is <math aria-label="one"><mn>1</mn></math>.
      - >-
        Every component is <math aria-label="zero"><mn>0</mn></math>.
      - >-
        It must point upward.
    answer: magnitude one
    answerIndex: 0
    explanation: >-
      A unit vector keeps direction but has length <math aria-label="one"><mn>1</mn></math>.
    chapterOrder: 3
---

<anibas-page title="Dot product" kind="definition"></anibas-page>

The dot product turns two vectors into one number:

<math display="block" aria-label="a dot b equals a one b one plus a two b two plus through a n b n">
  <mi>a</mi>
  <mo>&#x22C5;</mo>
  <mi>b</mi>
  <mo>=</mo>
  <msub><mi>a</mi><mn>1</mn></msub><msub><mi>b</mi><mn>1</mn></msub>
  <mo>+</mo>
  <msub><mi>a</mi><mn>2</mn></msub><msub><mi>b</mi><mn>2</mn></msub>
  <mo>+</mo>
  <mo>&#x2026;</mo>
  <mo>+</mo>
  <msub><mi>a</mi><mi>n</mi></msub><msub><mi>b</mi><mi>n</mi></msub>
</math>

It multiplies matching components, then adds the products.

<anibas-page title="Calculate a dot product" kind="example"></anibas-page>

Let:

<math display="block" aria-label="a equals one two and b equals three four">
  <mi>a</mi><mo>=</mo><mo>[</mo><mn>1</mn><mo>,</mo><mn>2</mn><mo>]</mo>
  <mtext> and </mtext>
  <mi>b</mi><mo>=</mo><mo>[</mo><mn>3</mn><mo>,</mo><mn>4</mn><mo>]</mo>
</math>

Then:

<math display="block" aria-label="a dot b equals one times three plus two times four equals eleven">
  <mi>a</mi><mo>&#x22C5;</mo><mi>b</mi>
  <mo>=</mo>
  <mn>1</mn><mo>&#x00D7;</mo><mn>3</mn>
  <mo>+</mo>
  <mn>2</mn><mo>&#x00D7;</mo><mn>4</mn>
  <mo>=</mo>
  <mn>11</mn>
</math>

Large positive dot products often mean two vectors point in similar directions.

<anibas-page title="Magnitude and norm" kind="definition"></anibas-page>

The magnitude, or norm, is the length of a vector:

<math display="block" aria-label="norm of x equals square root of x one squared plus x two squared plus through x n squared">
  <mo>&#x2225;</mo>
  <mi>x</mi>
  <mo>&#x2225;</mo>
  <mo>=</mo>
  <msqrt>
    <mrow>
      <msubsup><mi>x</mi><mn>1</mn><mn>2</mn></msubsup>
      <mo>+</mo>
      <msubsup><mi>x</mi><mn>2</mn><mn>2</mn></msubsup>
      <mo>+</mo>
      <mo>&#x2026;</mo>
      <mo>+</mo>
      <msubsup><mi>x</mi><mi>n</mi><mn>2</mn></msubsup>
    </mrow>
  </msqrt>
</math>

For <math><mi>x</mi><mo>=</mo><mo>[</mo><mn>3</mn><mo>,</mo><mn>4</mn><mo>]</mo></math>, the norm is:

<math display="block" aria-label="norm of x equals square root of nine plus sixteen equals five">
  <mo>&#x2225;</mo><mi>x</mi><mo>&#x2225;</mo>
  <mo>=</mo>
  <msqrt><mrow><mn>9</mn><mo>+</mo><mn>16</mn></mrow></msqrt>
  <mo>=</mo>
  <mn>5</mn>
</math>

<anibas-page title="Unit vectors" kind="example"></anibas-page>

A unit vector has length 1. You create one by dividing by the vector norm:

<math display="block" aria-label="x hat equals x divided by norm x">
  <mover><mi>x</mi><mo>^</mo></mover>
  <mo>=</mo>
  <mfrac>
    <mi>x</mi>
    <mrow><mo>&#x2225;</mo><mi>x</mi><mo>&#x2225;</mo></mrow>
  </mfrac>
</math>

Unit vectors are useful when you care about direction but not size.
