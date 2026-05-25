---
title: Rearranging Equations
courseId: ml-prerequisites
slug: rearranging-equations
module: Algebra
moduleOrder: 1
order: 3
durationMinutes: 15
level: beginner
summary: Learn how to isolate a variable by doing the same operation to both sides.
outcomes:
  - Keep equations balanced
  - Undo addition, subtraction, multiplication, and division
  - Solve for a missing variable
  - Rearrange y = mx + c for another symbol
check:
  question: What is the main rule when rearranging an equation?
  options:
    - Do the same operation to both sides
    - Only change the left side
    - Remove any variable you dislike
  answer: Do the same operation to both sides
  answerIndex: 0
  explanation: An equation stays true when both sides receive the same operation.
checks:
  - question: >-
      To solve <math aria-label="x plus four equals ten"><mi>x</mi><mo>+</mo><mn>4</mn><mo>=</mo><mn>10</mn></math>, what should you do first?
    options:
      - Subtract 4 from both sides
      - Multiply both sides by 4
      - Add 10 to both sides
    answer: Subtract 4 from both sides
    answerIndex: 0
    explanation: >-
      Subtracting <math aria-label="four"><mn>4</mn></math> undoes the plus <math aria-label="four"><mn>4</mn></math> and leaves <math aria-label="x"><mi>x</mi></math> by itself.
    chapterOrder: 1
  - question: >-
      If <math aria-label="three x equals twelve"><mn>3</mn><mi>x</mi><mo>=</mo><mn>12</mn></math>, what is <math aria-label="x"><mi>x</mi></math>?
    options:
      - >-
        <math aria-label="three"><mn>3</mn></math>
      - >-
        <math aria-label="four"><mn>4</mn></math>
      - >-
        <math aria-label="nine"><mn>9</mn></math>
    answer: "4"
    answerIndex: 1
    explanation: >-
      Divide both sides by <math aria-label="three"><mn>3</mn></math> to get <math aria-label="x equals four"><mi>x</mi><mo>=</mo><mn>4</mn></math>.
    chapterOrder: 2
  - question: >-
      In <math aria-label="y equals m x plus c"><mi>y</mi><mo>=</mo><mi>m</mi><mi>x</mi><mo>+</mo><mi>c</mi></math>, how do you isolate <math aria-label="c"><mi>c</mi></math>?
    options:
      - >-
        <math aria-label="c equals y minus m x"><mi>c</mi><mo>=</mo><mi>y</mi><mo>-</mo><mi>m</mi><mi>x</mi></math>
      - >-
        <math aria-label="c equals y plus m x"><mi>c</mi><mo>=</mo><mi>y</mi><mo>+</mo><mi>m</mi><mi>x</mi></math>
      - >-
        <math aria-label="c equals m x minus y"><mi>c</mi><mo>=</mo><mi>m</mi><mi>x</mi><mo>-</mo><mi>y</mi></math>
    answer: c = y - mx
    answerIndex: 0
    explanation: >-
      Subtract <math aria-label="m x"><mi>m</mi><mi>x</mi></math> from both sides to leave <math aria-label="c"><mi>c</mi></math> alone.
    chapterOrder: 3
---

<anibas-page title="Balance is the rule" kind="definition"></anibas-page>

An equation is a balance. If both sides are equal, you can change the equation only by doing the same thing to both sides.

<math display="block" aria-label="x plus four equals ten">
  <mi>x</mi>
  <mo>+</mo>
  <mn>4</mn>
  <mo>=</mo>
  <mn>10</mn>
</math>

To isolate <math><mi>x</mi></math>, undo the plus 4 by subtracting 4 from both sides.

<math display="block" aria-label="x equals six">
  <mi>x</mi>
  <mo>=</mo>
  <mn>6</mn>
</math>

<anibas-page title="Undo multiplication" kind="example"></anibas-page>

If a variable is multiplied, use division to undo it.

<math display="block" aria-label="three x equals twelve">
  <mn>3</mn>
  <mi>x</mi>
  <mo>=</mo>
  <mn>12</mn>
</math>

Divide both sides by 3.

<math display="block" aria-label="x equals four">
  <mi>x</mi>
  <mo>=</mo>
  <mfrac><mn>12</mn><mn>3</mn></mfrac>
  <mo>=</mo>
  <mn>4</mn>
</math>

<anibas-page title="Rearrange a model equation" kind="example"></anibas-page>

You already know this line equation:

<math display="block" aria-label="y equals m x plus c">
  <mi>y</mi>
  <mo>=</mo>
  <mi>m</mi>
  <mi>x</mi>
  <mo>+</mo>
  <mi>c</mi>
</math>

To isolate <math><mi>c</mi></math>, subtract <math><mi>m</mi><mi>x</mi></math> from both sides.

<math display="block" aria-label="c equals y minus m x">
  <mi>c</mi>
  <mo>=</mo>
  <mi>y</mi>
  <mo>-</mo>
  <mi>m</mi>
  <mi>x</mi>
</math>

This skill is useful when you know the output, input, and slope, but need to find the intercept.
