---
title: Vector Operations
courseId: ml-prerequisites
slug: vector-operations
module: Linear Algebra
moduleOrder: 4
order: 1
durationMinutes: 18
level: intermediate
summary: Learn vector addition, vector subtraction, and scalar multiplication as simple operations on lists of numbers.
outcomes:
  - Read vectors as ordered lists
  - Add vectors component by component
  - Subtract vectors component by component
  - Scale a vector with scalar multiplication
check:
  question: >-
    If <math aria-label="a equals two comma three"><mi>a</mi><mo>=</mo><mo>[</mo><mn>2</mn><mo>,</mo><mn>3</mn><mo>]</mo></math> and <math aria-label="b equals four comma one"><mi>b</mi><mo>=</mo><mo>[</mo><mn>4</mn><mo>,</mo><mn>1</mn><mo>]</mo></math>, what is <math aria-label="a plus b"><mi>a</mi><mo>+</mo><mi>b</mi></math>?
  options:
    - >-
      <math aria-label="six comma four"><mo>[</mo><mn>6</mn><mo>,</mo><mn>4</mn><mo>]</mo></math>
    - >-
      <math aria-label="two comma two"><mo>[</mo><mn>2</mn><mo>,</mo><mn>2</mn><mo>]</mo></math>
    - >-
      <math aria-label="eight comma three"><mo>[</mo><mn>8</mn><mo>,</mo><mn>3</mn><mo>]</mo></math>
  answer: "[6, 4]"
  answerIndex: 0
  explanation: >-
    Add matching components: <math aria-label="two plus four equals six"><mn>2</mn><mo>+</mo><mn>4</mn><mo>=</mo><mn>6</mn></math> and <math aria-label="three plus one equals four"><mn>3</mn><mo>+</mo><mn>1</mn><mo>=</mo><mn>4</mn></math>.
checks:
  - question: >-
      What does vector addition <math aria-label="a plus b"><mi>a</mi><mo>+</mo><mi>b</mi></math> do to matching components?
    options:
      - >-
        Adds them one position at a time.
      - >-
        Multiplies every component by every other component.
      - >-
        Keeps only the largest component.
    answer: Adds componentwise
    answerIndex: 0
    explanation: >-
      For <math aria-label="a plus b"><mi>a</mi><mo>+</mo><mi>b</mi></math>, each output component is made from the matching components of <math><mi>a</mi></math> and <math><mi>b</mi></math>.
    chapterOrder: 1
  - question: >-
      If <math aria-label="a equals five comma two"><mi>a</mi><mo>=</mo><mo>[</mo><mn>5</mn><mo>,</mo><mn>2</mn><mo>]</mo></math> and <math aria-label="b equals one comma seven"><mi>b</mi><mo>=</mo><mo>[</mo><mn>1</mn><mo>,</mo><mn>7</mn><mo>]</mo></math>, what is <math aria-label="a minus b"><mi>a</mi><mo>-</mo><mi>b</mi></math>?
    options:
      - >-
        <math aria-label="four comma negative five"><mo>[</mo><mn>4</mn><mo>,</mo><mo>-</mo><mn>5</mn><mo>]</mo></math>
      - >-
        <math aria-label="six comma nine"><mo>[</mo><mn>6</mn><mo>,</mo><mn>9</mn><mo>]</mo></math>
      - >-
        <math aria-label="five comma seven"><mo>[</mo><mn>5</mn><mo>,</mo><mn>7</mn><mo>]</mo></math>
    answer: "[4, -5]"
    answerIndex: 0
    explanation: >-
      Subtract matching components: <math aria-label="five minus one equals four"><mn>5</mn><mo>-</mo><mn>1</mn><mo>=</mo><mn>4</mn></math> and <math aria-label="two minus seven equals negative five"><mn>2</mn><mo>-</mo><mn>7</mn><mo>=</mo><mo>-</mo><mn>5</mn></math>.
    chapterOrder: 2
  - question: >-
      What is <math aria-label="three times vector two negative one"><mn>3</mn><mo>[</mo><mn>2</mn><mo>,</mo><mo>-</mo><mn>1</mn><mo>]</mo></math>?
    options:
      - >-
        <math aria-label="six negative three"><mo>[</mo><mn>6</mn><mo>,</mo><mo>-</mo><mn>3</mn><mo>]</mo></math>
      - >-
        <math aria-label="five two"><mo>[</mo><mn>5</mn><mo>,</mo><mn>2</mn><mo>]</mo></math>
      - >-
        <math aria-label="two negative three"><mo>[</mo><mn>2</mn><mo>,</mo><mo>-</mo><mn>3</mn><mo>]</mo></math>
    answer: "[6, -3]"
    answerIndex: 0
    explanation: >-
      Scalar multiplication multiplies every component by the scalar: <math aria-label="three times two equals six"><mn>3</mn><mo>&#x00D7;</mo><mn>2</mn><mo>=</mo><mn>6</mn></math> and <math aria-label="three times negative one equals negative three"><mn>3</mn><mo>&#x00D7;</mo><mo>-</mo><mn>1</mn><mo>=</mo><mo>-</mo><mn>3</mn></math>.
    chapterOrder: 3
---

<anibas-page title="Vectors are ordered numbers" kind="definition"></anibas-page>

A vector is an ordered list of numbers. In machine learning, one vector might store the features for one example.

<math display="block" aria-label="x equals x one x two through x n">
  <mi>x</mi>
  <mo>=</mo>
  <mo>[</mo>
  <msub><mi>x</mi><mn>1</mn></msub>
  <mo>,</mo>
  <msub><mi>x</mi><mn>2</mn></msub>
  <mo>,</mo>
  <mo>&#x2026;</mo>
  <mo>,</mo>
  <msub><mi>x</mi><mi>n</mi></msub>
  <mo>]</mo>
</math>

The order matters. The first number might be age, the second might be income, and the third might be years of experience.

<anibas-page title="Vector addition" kind="example"></anibas-page>

Vector addition works component by component:

<math display="block" aria-label="a plus b equals a one plus b one comma a two plus b two">
  <mi>a</mi>
  <mo>+</mo>
  <mi>b</mi>
  <mo>=</mo>
  <mo>[</mo>
  <msub><mi>a</mi><mn>1</mn></msub>
  <mo>+</mo>
  <msub><mi>b</mi><mn>1</mn></msub>
  <mo>,</mo>
  <msub><mi>a</mi><mn>2</mn></msub>
  <mo>+</mo>
  <msub><mi>b</mi><mn>2</mn></msub>
  <mo>]</mo>
</math>

Example:

<math display="block" aria-label="two three plus four one equals six four">
  <mo>[</mo><mn>2</mn><mo>,</mo><mn>3</mn><mo>]</mo>
  <mo>+</mo>
  <mo>[</mo><mn>4</mn><mo>,</mo><mn>1</mn><mo>]</mo>
  <mo>=</mo>
  <mo>[</mo><mn>6</mn><mo>,</mo><mn>4</mn><mo>]</mo>
</math>

<anibas-page title="Vector subtraction" kind="example"></anibas-page>

Vector subtraction also works component by component:

<math display="block" aria-label="a minus b equals a one minus b one comma a two minus b two">
  <mi>a</mi>
  <mo>-</mo>
  <mi>b</mi>
  <mo>=</mo>
  <mo>[</mo>
  <msub><mi>a</mi><mn>1</mn></msub>
  <mo>-</mo>
  <msub><mi>b</mi><mn>1</mn></msub>
  <mo>,</mo>
  <msub><mi>a</mi><mn>2</mn></msub>
  <mo>-</mo>
  <msub><mi>b</mi><mn>2</mn></msub>
  <mo>]</mo>
</math>

Subtraction is useful for comparing two points or measuring the direction from one example to another.

<anibas-page title="Scalar multiplication" kind="example"></anibas-page>

A scalar is a single number. Scalar multiplication stretches or shrinks a vector:

<math display="block" aria-label="k times x equals k x one comma k x two through k x n">
  <mi>k</mi>
  <mi>x</mi>
  <mo>=</mo>
  <mo>[</mo>
  <mi>k</mi><msub><mi>x</mi><mn>1</mn></msub>
  <mo>,</mo>
  <mi>k</mi><msub><mi>x</mi><mn>2</mn></msub>
  <mo>,</mo>
  <mo>&#x2026;</mo>
  <mo>,</mo>
  <mi>k</mi><msub><mi>x</mi><mi>n</mi></msub>
  <mo>]</mo>
</math>

Example:

<math display="block" aria-label="three times two negative one equals six negative three">
  <mn>3</mn>
  <mo>[</mo><mn>2</mn><mo>,</mo><mo>-</mo><mn>1</mn><mo>]</mo>
  <mo>=</mo>
  <mo>[</mo><mn>6</mn><mo>,</mo><mo>-</mo><mn>3</mn><mo>]</mo>
</math>
