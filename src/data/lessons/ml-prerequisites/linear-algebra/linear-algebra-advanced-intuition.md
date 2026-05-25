---
title: Linear Algebra Intuition
courseId: ml-prerequisites
slug: linear-algebra-advanced-intuition
module: Linear Algebra
moduleOrder: 4
order: 6
durationMinutes: 24
level: intermediate
summary: Build intuition for eigenvalues, eigenvectors, PCA, matrix rank, orthogonality, and projection.
outcomes:
  - Explain eigenvectors as directions that stay aligned
  - Understand PCA as finding important directions
  - Interpret matrix rank as independent information
  - Recognize orthogonality and projection
check:
  question: >-
    What does <math aria-label="A v equals lambda v"><mi>A</mi><mi>v</mi><mo>=</mo><mi>&#x03BB;</mi><mi>v</mi></math> mean intuitively?
  options:
    - >-
      <math aria-label="v"><mi>v</mi></math> keeps its direction after transformation by <math aria-label="A"><mi>A</mi></math>.
    - >-
      <math aria-label="v"><mi>v</mi></math> becomes the zero vector every time.
    - >-
      <math aria-label="A"><mi>A</mi></math> cannot transform vectors.
  answer: keeps direction
  answerIndex: 0
  explanation: >-
    An eigenvector may stretch or shrink, but it keeps the same line of direction after <math aria-label="A"><mi>A</mi></math> acts on it.
checks:
  - question: >-
      In <math aria-label="A v equals lambda v"><mi>A</mi><mi>v</mi><mo>=</mo><mi>&#x03BB;</mi><mi>v</mi></math>, what does <math aria-label="lambda"><mi>&#x03BB;</mi></math> represent?
    options:
      - >-
        The scale factor for the eigenvector.
      - >-
        The number of rows in <math aria-label="A"><mi>A</mi></math>.
      - >-
        The vector magnitude before transformation only.
    answer: scale factor
    answerIndex: 0
    explanation: >-
      The eigenvalue <math aria-label="lambda"><mi>&#x03BB;</mi></math> tells how much the eigenvector is stretched, shrunk, or flipped.
    chapterOrder: 1
  - question: >-
      What is PCA mainly trying to find?
    options:
      - >-
        Directions that capture lots of variation in the data.
      - >-
        The smallest possible learning rate.
      - >-
        A way to delete every feature.
    answer: important directions
    answerIndex: 0
    explanation: >-
      Principal Component Analysis finds directions where the data varies the most, then uses those directions as new axes.
    chapterOrder: 2
  - question: >-
      What does low matrix rank, written like <math aria-label="rank of A"><mi>rank</mi><mo>(</mo><mi>A</mi><mo>)</mo></math>, suggest?
    options:
      - >-
        Some rows or columns are dependent on others.
      - >-
        Every row is random noise.
      - >-
        The matrix must be an identity matrix.
    answer: dependence
    answerIndex: 0
    explanation: >-
      Rank counts independent directions. Low rank means some information can be explained by other rows or columns.
    chapterOrder: 3
  - question: >-
      What condition means two vectors are orthogonal?
    options:
      - >-
        <math aria-label="a dot b equals zero"><mi>a</mi><mo>&#x22C5;</mo><mi>b</mi><mo>=</mo><mn>0</mn></math>
      - >-
        <math aria-label="a plus b equals zero"><mi>a</mi><mo>+</mo><mi>b</mi><mo>=</mo><mn>0</mn></math>
      - >-
        <math aria-label="norm of a equals norm of b"><mo>&#x2225;</mo><mi>a</mi><mo>&#x2225;</mo><mo>=</mo><mo>&#x2225;</mo><mi>b</mi><mo>&#x2225;</mo></math>
    answer: dot product zero
    answerIndex: 0
    explanation: >-
      Orthogonal vectors meet at a right angle, and their dot product is <math aria-label="zero"><mn>0</mn></math>.
    chapterOrder: 4
---

<anibas-page title="Eigenvalues and eigenvectors" kind="definition"></anibas-page>

Some vectors keep their direction after a matrix transformation. Those special vectors are eigenvectors.

<math display="block" aria-label="A v equals lambda v">
  <mi>A</mi>
  <mi>v</mi>
  <mo>=</mo>
  <mi>&#x03BB;</mi>
  <mi>v</mi>
</math>

Here <math><mi>v</mi></math> is an eigenvector and <math><mi>&#x03BB;</mi></math> is an eigenvalue. The eigenvalue says how much that direction is stretched, shrunk, or flipped.

<anibas-page title="PCA intuition" kind="info"></anibas-page>

Principal Component Analysis, or PCA, finds important directions in data.

Imagine a cloud of points stretched into a long oval. PCA finds the direction of the long stretch first. That direction captures the most variation.

The next principal direction is chosen to be perpendicular to the first and capture as much remaining variation as possible.

<math display="block" aria-label="first principal component points in the largest variance direction">
  <mtext>first principal component</mtext>
  <mo>=</mo>
  <mtext>largest variance direction</mtext>
</math>

PCA is often used to reduce dimensions while keeping the strongest structure.

<anibas-page title="Matrix rank" kind="definition"></anibas-page>

Matrix rank counts how many independent directions a matrix contains.

A full-rank matrix carries as much independent information as its shape allows. A low-rank matrix has redundancy.

<math display="block" aria-label="rank of A">
  <mi>rank</mi>
  <mo>(</mo>
  <mi>A</mi>
  <mo>)</mo>
</math>

In ML, low-rank structure can mean the data has a simpler hidden pattern than the raw number of features suggests.

<anibas-page title="Orthogonality" kind="definition"></anibas-page>

Two vectors are orthogonal when their dot product is zero:

<math display="block" aria-label="a dot b equals zero">
  <mi>a</mi>
  <mo>&#x22C5;</mo>
  <mi>b</mi>
  <mo>=</mo>
  <mn>0</mn>
</math>

Orthogonal directions do not overlap. They are independent axes, like the x-axis and y-axis in a flat graph.

<anibas-page title="Projection" kind="example"></anibas-page>

Projection asks: how much of one vector points in the direction of another?

The projection of <math><mi>a</mi></math> onto <math><mi>b</mi></math> is:

<math display="block" aria-label="projection of a onto b equals a dot b over b dot b times b">
  <msub><mi>proj</mi><mi>b</mi></msub>
  <mo>(</mo>
  <mi>a</mi>
  <mo>)</mo>
  <mo>=</mo>
  <mfrac>
    <mrow><mi>a</mi><mo>&#x22C5;</mo><mi>b</mi></mrow>
    <mrow><mi>b</mi><mo>&#x22C5;</mo><mi>b</mi></mrow>
  </mfrac>
  <mi>b</mi>
</math>

Projection is one reason dot products matter: they measure how strongly one direction appears inside another.
