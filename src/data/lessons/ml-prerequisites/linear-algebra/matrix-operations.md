---
title: Matrix Operations
courseId: ml-prerequisites
slug: matrix-operations
module: Linear Algebra
moduleOrder: 4
order: 4
durationMinutes: 20
level: intermediate
summary: Learn matrix addition, subtraction, scalar multiplication, transpose, identity matrices, and inverse matrices.
outcomes:
  - Read matrices as grids of numbers
  - Add and subtract matrices componentwise
  - Scale matrices with scalar multiplication
  - Recognize transpose, identity, and inverse notation
check:
  question: >-
    What does matrix addition <math aria-label="A plus B"><mi>A</mi><mo>+</mo><mi>B</mi></math> require?
  options:
    - >-
      The matrices must have the same shape.
    - >-
      The first matrix must be square.
    - >-
      Every number must be positive.
  answer: same shape
  answerIndex: 0
  explanation: >-
    Matrix addition is componentwise, so each entry in one matrix needs a matching entry in the other matrix.
checks:
  - question: >-
      If <math aria-label="A equals one two three four"><mi>A</mi><mo>=</mo><mo>[</mo><mtable><mtr><mtd><mn>1</mn></mtd><mtd><mn>2</mn></mtd></mtr><mtr><mtd><mn>3</mn></mtd><mtd><mn>4</mn></mtd></mtr></mtable><mo>]</mo></math>, what is <math aria-label="two A"><mn>2</mn><mi>A</mi></math>?
    options:
      - >-
        <math aria-label="two four six eight"><mo>[</mo><mtable><mtr><mtd><mn>2</mn></mtd><mtd><mn>4</mn></mtd></mtr><mtr><mtd><mn>6</mn></mtd><mtd><mn>8</mn></mtd></mtr></mtable><mo>]</mo></math>
      - >-
        <math aria-label="three four five six"><mo>[</mo><mtable><mtr><mtd><mn>3</mn></mtd><mtd><mn>4</mn></mtd></mtr><mtr><mtd><mn>5</mn></mtd><mtd><mn>6</mn></mtd></mtr></mtable><mo>]</mo></math>
      - >-
        <math aria-label="one two three four"><mi>A</mi></math>
    answer: doubled matrix
    answerIndex: 0
    explanation: >-
      Scalar multiplication multiplies every matrix entry by the scalar.
    chapterOrder: 2
  - question: >-
      What does transpose <math aria-label="A transpose"><msup><mi>A</mi><mi>T</mi></msup></math> do to a matrix?
    options:
      - >-
        Swaps rows and columns.
      - >-
        Deletes the diagonal.
      - >-
        Adds all entries together.
    answer: swaps rows and columns
    answerIndex: 0
    explanation: >-
      The transpose <math aria-label="A transpose"><msup><mi>A</mi><mi>T</mi></msup></math> turns rows into columns.
    chapterOrder: 3
  - question: >-
      What is special about the identity matrix <math aria-label="I"><mi>I</mi></math>?
    options:
      - >-
        Multiplying by <math aria-label="I"><mi>I</mi></math> leaves a vector or matrix unchanged.
      - >-
        It always contains only negative numbers.
      - >-
        It has no diagonal.
    answer: leaves unchanged
    answerIndex: 0
    explanation: >-
      Identity matrices act like the number <math aria-label="one"><mn>1</mn></math> for matrix multiplication.
    chapterOrder: 4
  - question: >-
      What relationship defines an inverse matrix <math aria-label="A inverse"><msup><mi>A</mi><mrow><mo>-</mo><mn>1</mn></mrow></msup></math>?
    options:
      - >-
        <math aria-label="A times A inverse equals I"><mi>A</mi><msup><mi>A</mi><mrow><mo>-</mo><mn>1</mn></mrow></msup><mo>=</mo><mi>I</mi></math>
      - >-
        <math aria-label="A plus I equals zero"><mi>A</mi><mo>+</mo><mi>I</mi><mo>=</mo><mn>0</mn></math>
      - >-
        <math aria-label="A transpose equals A"><msup><mi>A</mi><mi>T</mi></msup><mo>=</mo><mi>A</mi></math>
    answer: inverse relationship
    answerIndex: 0
    explanation: >-
      An inverse matrix undoes a matrix transformation, so multiplying them gives the identity matrix.
    chapterOrder: 5
---

<anibas-page title="Matrices are grids" kind="definition"></anibas-page>

A matrix is a rectangular grid of numbers:

<math display="block" aria-label="A equals a two by two matrix">
  <mi>A</mi>
  <mo>=</mo>
  <mo>[</mo>
  <mtable>
    <mtr><mtd><msub><mi>a</mi><mn>11</mn></msub></mtd><mtd><msub><mi>a</mi><mn>12</mn></msub></mtd></mtr>
    <mtr><mtd><msub><mi>a</mi><mn>21</mn></msub></mtd><mtd><msub><mi>a</mi><mn>22</mn></msub></mtd></mtr>
  </mtable>
  <mo>]</mo>
</math>

Matrices are useful for storing many examples, many features, or transformations.

<anibas-page title="Addition and subtraction" kind="example"></anibas-page>

Matrix addition and subtraction happen entry by entry. The matrices must have the same shape.

<math display="block" aria-label="A plus B equals componentwise addition">
  <mi>A</mi>
  <mo>+</mo>
  <mi>B</mi>
  <mo>=</mo>
  <mo>[</mo>
  <mtable>
    <mtr><mtd><msub><mi>a</mi><mn>11</mn></msub><mo>+</mo><msub><mi>b</mi><mn>11</mn></msub></mtd><mtd><msub><mi>a</mi><mn>12</mn></msub><mo>+</mo><msub><mi>b</mi><mn>12</mn></msub></mtd></mtr>
    <mtr><mtd><msub><mi>a</mi><mn>21</mn></msub><mo>+</mo><msub><mi>b</mi><mn>21</mn></msub></mtd><mtd><msub><mi>a</mi><mn>22</mn></msub><mo>+</mo><msub><mi>b</mi><mn>22</mn></msub></mtd></mtr>
  </mtable>
  <mo>]</mo>
</math>

Matrix subtraction uses the same idea with minus signs.

<anibas-page title="Scalar multiplication" kind="example"></anibas-page>

A scalar multiplies every entry:

<math display="block" aria-label="k A equals every entry multiplied by k">
  <mi>k</mi>
  <mi>A</mi>
  <mo>=</mo>
  <mo>[</mo>
  <mtable>
    <mtr><mtd><mi>k</mi><msub><mi>a</mi><mn>11</mn></msub></mtd><mtd><mi>k</mi><msub><mi>a</mi><mn>12</mn></msub></mtd></mtr>
    <mtr><mtd><mi>k</mi><msub><mi>a</mi><mn>21</mn></msub></mtd><mtd><mi>k</mi><msub><mi>a</mi><mn>22</mn></msub></mtd></mtr>
  </mtable>
  <mo>]</mo>
</math>

<anibas-page title="Transpose" kind="definition"></anibas-page>

The transpose swaps rows and columns:

<math display="block" aria-label="A transpose">
  <msup><mi>A</mi><mi>T</mi></msup>
</math>

Example:

<math display="block" aria-label="transpose of one two three four equals one three two four">
  <msup>
    <mrow>
      <mo>[</mo>
      <mtable>
        <mtr><mtd><mn>1</mn></mtd><mtd><mn>2</mn></mtd></mtr>
        <mtr><mtd><mn>3</mn></mtd><mtd><mn>4</mn></mtd></mtr>
      </mtable>
      <mo>]</mo>
    </mrow>
    <mi>T</mi>
  </msup>
  <mo>=</mo>
  <mo>[</mo>
  <mtable>
    <mtr><mtd><mn>1</mn></mtd><mtd><mn>3</mn></mtd></mtr>
    <mtr><mtd><mn>2</mn></mtd><mtd><mn>4</mn></mtd></mtr>
  </mtable>
  <mo>]</mo>
</math>

<anibas-page title="Identity and inverse" kind="info"></anibas-page>

The identity matrix <math><mi>I</mi></math> acts like <math><mn>1</mn></math>:

<math display="block" aria-label="I x equals x">
  <mi>I</mi>
  <mi>x</mi>
  <mo>=</mo>
  <mi>x</mi>
</math>

The inverse matrix is written:

<math display="block" aria-label="A inverse">
  <msup><mi>A</mi><mrow><mo>-</mo><mn>1</mn></mrow></msup>
</math>

It undoes <math><mi>A</mi></math> when it exists:

<math display="block" aria-label="A A inverse equals I">
  <mi>A</mi>
  <msup><mi>A</mi><mrow><mo>-</mo><mn>1</mn></mrow></msup>
  <mo>=</mo>
  <mi>I</mi>
</math>
