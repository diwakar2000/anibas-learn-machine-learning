---
title: Distance and Cosine Similarity
courseId: ml-prerequisites
slug: distance-and-cosine-similarity
module: Linear Algebra
moduleOrder: 4
order: 3
durationMinutes: 18
level: intermediate
summary: Learn how distance compares vector positions while cosine similarity compares vector direction.
outcomes:
  - Calculate distance between vectors
  - Explain cosine similarity
  - Distinguish distance from direction
  - Recognize similarity in embeddings
check:
  question: >-
    What does cosine similarity mainly compare?
  options:
    - >-
      Direction between vectors
    - >-
      Only vector length
    - >-
      The first component only
  answer: Direction
  answerIndex: 0
  explanation: >-
    Cosine similarity uses the angle between vectors, so it focuses on direction more than raw length.
checks:
  - question: >-
      What is the distance between <math aria-label="a equals one two"><mi>a</mi><mo>=</mo><mo>[</mo><mn>1</mn><mo>,</mo><mn>2</mn><mo>]</mo></math> and <math aria-label="b equals four six"><mi>b</mi><mo>=</mo><mo>[</mo><mn>4</mn><mo>,</mo><mn>6</mn><mo>]</mo></math>?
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
      The difference is <math aria-label="three four"><mo>[</mo><mn>3</mn><mo>,</mo><mn>4</mn><mo>]</mo></math>, whose norm is <math aria-label="five"><mn>5</mn></math>.
    chapterOrder: 1
  - question: >-
      Which formula is cosine similarity?
    options:
      - >-
        <math aria-label="cosine similarity equals a dot b divided by norm a norm b"><mfrac><mrow><mi>a</mi><mo>&#x22C5;</mo><mi>b</mi></mrow><mrow><mo>&#x2225;</mo><mi>a</mi><mo>&#x2225;</mo><mo>&#x2225;</mo><mi>b</mi><mo>&#x2225;</mo></mrow></mfrac></math>
      - >-
        <math aria-label="a plus b"><mi>a</mi><mo>+</mo><mi>b</mi></math>
      - >-
        <math aria-label="norm of a minus b"><mo>&#x2225;</mo><mi>a</mi><mo>-</mo><mi>b</mi><mo>&#x2225;</mo></math> only
    answer: cosine formula
    answerIndex: 0
    explanation: >-
      Cosine similarity normalizes the dot product by both vector lengths.
    chapterOrder: 2
  - question: >-
      If cosine similarity is close to <math aria-label="one"><mn>1</mn></math>, what does that mean?
    options:
      - >-
        The vectors point in a similar direction.
      - >-
        The vectors are definitely identical.
      - >-
        The vectors must be zero vectors.
    answer: similar direction
    answerIndex: 0
    explanation: >-
      A value near <math aria-label="one"><mn>1</mn></math> means the angle is small, so the directions are similar.
    chapterOrder: 3
---

<anibas-page title="Distance between vectors" kind="definition"></anibas-page>

Distance measures how far apart two vectors are. A common distance is the norm of their difference:

<math display="block" aria-label="distance between a and b equals norm of a minus b">
  <mtext>distance</mtext>
  <mo>(</mo>
  <mi>a</mi>
  <mo>,</mo>
  <mi>b</mi>
  <mo>)</mo>
  <mo>=</mo>
  <mo>&#x2225;</mo>
  <mi>a</mi>
  <mo>-</mo>
  <mi>b</mi>
  <mo>&#x2225;</mo>
</math>

In two dimensions:

<math display="block" aria-label="distance equals square root of a one minus b one squared plus a two minus b two squared">
  <mtext>distance</mtext>
  <mo>=</mo>
  <msqrt>
    <mrow>
      <msup><mrow><mo>(</mo><msub><mi>a</mi><mn>1</mn></msub><mo>-</mo><msub><mi>b</mi><mn>1</mn></msub><mo>)</mo></mrow><mn>2</mn></msup>
      <mo>+</mo>
      <msup><mrow><mo>(</mo><msub><mi>a</mi><mn>2</mn></msub><mo>-</mo><msub><mi>b</mi><mn>2</mn></msub><mo>)</mo></mrow><mn>2</mn></msup>
    </mrow>
  </msqrt>
</math>

<anibas-page title="Calculate distance" kind="example"></anibas-page>

Let:

<math display="block" aria-label="a equals one two and b equals four six">
  <mi>a</mi><mo>=</mo><mo>[</mo><mn>1</mn><mo>,</mo><mn>2</mn><mo>]</mo>
  <mtext> and </mtext>
  <mi>b</mi><mo>=</mo><mo>[</mo><mn>4</mn><mo>,</mo><mn>6</mn><mo>]</mo>
</math>

First subtract:

<math display="block" aria-label="b minus a equals three four">
  <mi>b</mi>
  <mo>-</mo>
  <mi>a</mi>
  <mo>=</mo>
  <mo>[</mo><mn>3</mn><mo>,</mo><mn>4</mn><mo>]</mo>
</math>

Then take the norm:

<math display="block" aria-label="norm equals square root of three squared plus four squared equals five">
  <msqrt>
    <mrow><msup><mn>3</mn><mn>2</mn></msup><mo>+</mo><msup><mn>4</mn><mn>2</mn></msup></mrow>
  </msqrt>
  <mo>=</mo>
  <mn>5</mn>
</math>

<anibas-page title="Cosine similarity" kind="definition"></anibas-page>

Cosine similarity compares direction:

<math display="block" aria-label="cosine similarity equals a dot b over norm a norm b">
  <mtext>cosine similarity</mtext>
  <mo>=</mo>
  <mfrac>
    <mrow><mi>a</mi><mo>&#x22C5;</mo><mi>b</mi></mrow>
    <mrow><mo>&#x2225;</mo><mi>a</mi><mo>&#x2225;</mo><mo>&#x2225;</mo><mi>b</mi><mo>&#x2225;</mo></mrow>
  </mfrac>
</math>

<p class="relation-row relation-row--positive">The value is close to <span class="value-highlight value-highlight--positive"><math><mn>1</mn></math></span> when vectors point in a similar direction.</p>

<p class="relation-row relation-row--neutral">The value is close to <span class="value-highlight value-highlight--zero"><math><mn>0</mn></math></span> when vectors are roughly perpendicular.</p>

<p class="relation-row relation-row--negative">The value is close to <span class="value-highlight value-highlight--negative"><math><mo>-</mo><mn>1</mn></math></span> when vectors point in opposite directions.</p>

<anibas-page title="Why ML cares" kind="example"></anibas-page>

Text, images, and users are often represented as vectors called embeddings. Cosine similarity helps compare meaning even when vector sizes differ.

Two sentence vectors with high cosine similarity often have related meaning, even if they do not use exactly the same words.
