---
title: Matrix Multiplication
courseId: ml-prerequisites
slug: matrix-multiplication
module: Linear Algebra
moduleOrder: 4
order: 5
durationMinutes: 22
level: intermediate
summary: Learn matrix multiplication and matrix-vector multiplication as dot products organized in rows and columns.
outcomes:
  - Check when matrix multiplication is possible
  - Calculate simple matrix products
  - Multiply a matrix by a vector
  - Interpret matrix multiplication as transformation
check:
  question: >-
    When can <math aria-label="A B"><mi>A</mi><mi>B</mi></math> be multiplied?
  options:
    - >-
      The columns of <math aria-label="A"><mi>A</mi></math> must match the rows of <math aria-label="B"><mi>B</mi></math>.
    - >-
      The rows of <math aria-label="A"><mi>A</mi></math> must match the rows of <math aria-label="B"><mi>B</mi></math>.
    - >-
      Both matrices must contain only <math aria-label="zero"><mn>0</mn></math> and <math aria-label="one"><mn>1</mn></math>.
  answer: inner dimensions match
  answerIndex: 0
  explanation: >-
    If <math aria-label="A is m by n"><mi>A</mi></math> has shape <math><mi>m</mi><mo>&#x00D7;</mo><mi>n</mi></math>, then <math><mi>B</mi></math> must have <math><mi>n</mi></math> rows.
checks:
  - question: >-
      What is the first entry of <math aria-label="A B"><mi>A</mi><mi>B</mi></math> if the first row of <math aria-label="A"><mi>A</mi></math> is <math aria-label="one two"><mo>[</mo><mn>1</mn><mo>,</mo><mn>2</mn><mo>]</mo></math> and the first column of <math aria-label="B"><mi>B</mi></math> is <math aria-label="three four"><mo>[</mo><mn>3</mn><mo>,</mo><mn>4</mn><mo>]</mo></math>?
    options:
      - >-
        <math aria-label="eleven"><mn>11</mn></math>
      - >-
        <math aria-label="seven"><mn>7</mn></math>
      - >-
        <math aria-label="ten"><mn>10</mn></math>
    answer: "11"
    answerIndex: 0
    explanation: >-
      Use a dot product: <math aria-label="one times three plus two times four equals eleven"><mn>1</mn><mo>&#x00D7;</mo><mn>3</mn><mo>+</mo><mn>2</mn><mo>&#x00D7;</mo><mn>4</mn><mo>=</mo><mn>11</mn></math>.
    chapterOrder: 1
  - question: >-
      If <math aria-label="A is two by three"><mi>A</mi></math> has shape <math><mn>2</mn><mo>&#x00D7;</mo><mn>3</mn></math> and <math aria-label="B is three by four"><mi>B</mi></math> has shape <math><mn>3</mn><mo>&#x00D7;</mo><mn>4</mn></math>, what is the shape of <math aria-label="A B"><mi>A</mi><mi>B</mi></math>?
    options:
      - >-
        <math aria-label="two by four"><mn>2</mn><mo>&#x00D7;</mo><mn>4</mn></math>
      - >-
        <math aria-label="three by three"><mn>3</mn><mo>&#x00D7;</mo><mn>3</mn></math>
      - >-
        <math aria-label="four by two"><mn>4</mn><mo>&#x00D7;</mo><mn>2</mn></math>
    answer: two by four
    answerIndex: 0
    explanation: >-
      The inner dimensions <math aria-label="three and three"><mn>3</mn></math> match, and the output keeps the outer dimensions <math aria-label="two by four"><mn>2</mn><mo>&#x00D7;</mo><mn>4</mn></math>.
    chapterOrder: 2
  - question: >-
      What does matrix-vector multiplication <math aria-label="A x"><mi>A</mi><mi>x</mi></math> often represent?
    options:
      - >-
        Transforming a vector into a new vector.
      - >-
        Sorting vector components.
      - >-
        Deleting the vector magnitude.
    answer: transformation
    answerIndex: 0
    explanation: >-
      <math aria-label="A x"><mi>A</mi><mi>x</mi></math> uses matrix rows to create a new vector from the input vector.
    chapterOrder: 3
---

<anibas-page title="Rows meet columns" kind="definition"></anibas-page>

Matrix multiplication is built from dot products. Each entry in the result comes from one row of the first matrix and one column of the second matrix.

<math display="block" aria-label="C i j equals sum over k A i k B k j">
  <msub><mi>C</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub>
  <mo>=</mo>
  <munderover>
    <mo>&#x2211;</mo>
    <mrow><mi>k</mi><mo>=</mo><mn>1</mn></mrow>
    <mi>n</mi>
  </munderover>
  <msub><mi>A</mi><mrow><mi>i</mi><mi>k</mi></mrow></msub>
  <msub><mi>B</mi><mrow><mi>k</mi><mi>j</mi></mrow></msub>
</math>

Read that as: multiply across a row and down a column, then add.

<anibas-page title="Dimension rule" kind="info"></anibas-page>

If:

<math display="block" aria-label="A is m by n and B is n by p">
  <mi>A</mi>
  <mtext> is </mtext>
  <mi>m</mi><mo>&#x00D7;</mo><mi>n</mi>
  <mtext> and </mtext>
  <mi>B</mi>
  <mtext> is </mtext>
  <mi>n</mi><mo>&#x00D7;</mo><mi>p</mi>
</math>

Then:

<math display="block" aria-label="A B is m by p">
  <mi>A</mi><mi>B</mi>
  <mtext> is </mtext>
  <mi>m</mi><mo>&#x00D7;</mo><mi>p</mi>
</math>

The inner dimensions must match.

<anibas-page title="Calculate one entry" kind="example"></anibas-page>

Suppose a row is <math><mo>[</mo><mn>1</mn><mo>,</mo><mn>2</mn><mo>]</mo></math> and a column is <math><mo>[</mo><mn>3</mn><mo>,</mo><mn>4</mn><mo>]</mo></math>.

<math display="block" aria-label="one two dot three four equals eleven">
  <mo>[</mo><mn>1</mn><mo>,</mo><mn>2</mn><mo>]</mo>
  <mo>&#x22C5;</mo>
  <mo>[</mo><mn>3</mn><mo>,</mo><mn>4</mn><mo>]</mo>
  <mo>=</mo>
  <mn>1</mn><mo>&#x00D7;</mo><mn>3</mn>
  <mo>+</mo>
  <mn>2</mn><mo>&#x00D7;</mo><mn>4</mn>
  <mo>=</mo>
  <mn>11</mn>
</math>

That number becomes one entry in the product matrix.

<anibas-page title="Matrix-vector multiplication" kind="example"></anibas-page>

Matrix-vector multiplication is written:

<math display="block" aria-label="y equals A x">
  <mi>y</mi>
  <mo>=</mo>
  <mi>A</mi>
  <mi>x</mi>
</math>

Example:

<math display="block" aria-label="matrix vector multiplication example">
  <mo>[</mo>
  <mtable>
    <mtr><mtd><mn>1</mn></mtd><mtd><mn>2</mn></mtd></mtr>
    <mtr><mtd><mn>3</mn></mtd><mtd><mn>4</mn></mtd></mtr>
  </mtable>
  <mo>]</mo>
  <mo>[</mo>
  <mtable>
    <mtr><mtd><mn>5</mn></mtd></mtr>
    <mtr><mtd><mn>6</mn></mtd></mtr>
  </mtable>
  <mo>]</mo>
  <mo>=</mo>
  <mo>[</mo>
  <mtable>
    <mtr><mtd><mn>17</mn></mtd></mtr>
    <mtr><mtd><mn>39</mn></mtd></mtr>
  </mtable>
  <mo>]</mo>
</math>

Each output entry is a dot product between one matrix row and the input vector.

<anibas-page title="Why ML cares" kind="example"></anibas-page>

Neural networks use matrix-vector multiplication constantly. A layer often looks like:

<math display="block" aria-label="z equals W x plus b">
  <mi>z</mi>
  <mo>=</mo>
  <mi>W</mi>
  <mi>x</mi>
  <mo>+</mo>
  <mi>b</mi>
</math>

The matrix <math><mi>W</mi></math> stores learned weights, the vector <math><mi>x</mi></math> stores inputs, and <math><mi>b</mi></math> shifts the result.
