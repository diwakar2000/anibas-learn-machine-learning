---
title: Error, Loss, and Optimization Math
courseId: ml-prerequisites
slug: error-loss-and-optimization-math
module: Error, Loss, and Optimization Math
moduleOrder: 6
order: 1
durationMinutes: 28
level: intermediate
summary: Learn how prediction error becomes loss, and why models minimize MSE, MAE, or cross-entropy.
outcomes:
  - Calculate prediction error
  - Explain why MSE squares errors
  - Compare MSE and MAE
  - Interpret binary cross-entropy as probability prediction loss
check:
  question: >-
    If <math aria-label="y hat equals seven"><mover><mi>y</mi><mo>^</mo></mover><mo>=</mo><mn>7</mn></math> and <math aria-label="y equals five"><mi>y</mi><mo>=</mo><mn>5</mn></math>, what is the error <math aria-label="e equals y hat minus y"><mi>e</mi><mo>=</mo><mover><mi>y</mi><mo>^</mo></mover><mo>-</mo><mi>y</mi></math>?
  options:
    - >-
      <math aria-label="two"><mn>2</mn></math>
    - >-
      <math aria-label="negative two"><mo>-</mo><mn>2</mn></math>
    - >-
      <math aria-label="twelve"><mn>12</mn></math>
  answer: "2"
  answerIndex: 0
  explanation: >-
    Error is prediction minus truth: <math aria-label="seven minus five equals two"><mn>7</mn><mo>-</mo><mn>5</mn><mo>=</mo><mn>2</mn></math>.
checks:
  - question: >-
      What does <math aria-label="e equals y hat minus y"><mi>e</mi><mo>=</mo><mover><mi>y</mi><mo>^</mo></mover><mo>-</mo><mi>y</mi></math> measure?
    options:
      - >-
        Prediction error
      - >-
        The learning rate
      - >-
        The sample size
    answer: prediction error
    answerIndex: 0
    explanation: >-
      It compares the prediction <math aria-label="y hat"><mover><mi>y</mi><mo>^</mo></mover></math> to the true value <math aria-label="y"><mi>y</mi></math>.
    chapterOrder: 1
  - question: >-
      Why does <math aria-label="MSE"><mi>MSE</mi></math> square the error?
    options:
      - >-
        To make errors positive and punish larger errors more.
      - >-
        To ignore all large errors.
      - >-
        To turn regression into classification.
    answer: punish larger errors
    answerIndex: 0
    explanation: >-
      Squaring makes negative and positive errors both positive, and a large error grows quickly after squaring.
    chapterOrder: 2
  - question: >-
      Which formula is <math aria-label="MAE"><mi>MAE</mi></math>?
    options:
      - >-
        <math aria-label="MAE equals one over n sum absolute y hat i minus y i"><mi>MAE</mi><mo>=</mo><mfrac><mn>1</mn><mi>n</mi></mfrac><munderover><mo>&#x2211;</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><mo>|</mo><msub><mover><mi>y</mi><mo>^</mo></mover><mi>i</mi></msub><mo>-</mo><msub><mi>y</mi><mi>i</mi></msub><mo>|</mo></math>
      - >-
        <math aria-label="MSE equals one over n sum squared error"><mi>MSE</mi><mo>=</mo><mfrac><mn>1</mn><mi>n</mi></mfrac><munderover><mo>&#x2211;</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><msup><mrow><mo>(</mo><msub><mover><mi>y</mi><mo>^</mo></mover><mi>i</mi></msub><mo>-</mo><msub><mi>y</mi><mi>i</mi></msub><mo>)</mo></mrow><mn>2</mn></msup></math>
      - >-
        <math aria-label="P of A given B"><mi>P</mi><mo>(</mo><mi>A</mi><mo>|</mo><mi>B</mi><mo>)</mo></math>
    answer: MAE formula
    answerIndex: 0
    explanation: >-
      MAE averages absolute errors instead of squared errors.
    chapterOrder: 3
  - question: >-
      Binary cross-entropy is mainly used when the prediction <math aria-label="y hat"><mover><mi>y</mi><mo>^</mo></mover></math> is what kind of value?
    options:
      - >-
        A probability prediction
      - >-
        A matrix inverse
      - >-
        A sample size
    answer: probability prediction
    answerIndex: 0
    explanation: >-
      Binary cross-entropy measures how wrong a predicted probability is for a binary target.
    chapterOrder: 4
---

<anibas-page title="Error" kind="definition"></anibas-page>

A model prediction is often written with a hat:

<math display="block" aria-label="y hat">
  <mover>
    <mi>y</mi>
    <mo>^</mo>
  </mover>
</math>

The true value is:

<math display="block" aria-label="y">
  <mi>y</mi>
</math>

Error is prediction minus truth:

<math display="block" aria-label="e equals y hat minus y">
  <mi>e</mi>
  <mo>=</mo>
  <mover><mi>y</mi><mo>^</mo></mover>
  <mo>-</mo>
  <mi>y</mi>
</math>

<p class="relation-row relation-row--positive">If the prediction is too high, the error is <span class="value-highlight value-highlight--positive">positive</span>.</p>

<p class="relation-row relation-row--negative">If the prediction is too low, the error is <span class="value-highlight value-highlight--negative">negative</span>.</p>

<anibas-page title="Mean Squared Error" kind="definition"></anibas-page>

**Mean Squared Error** is common in regression, especially linear regression.

<math display="block" aria-label="MSE equals one over n sum from i equals one to n of y hat i minus y i squared">
  <mi>MSE</mi>
  <mo>=</mo>
  <mfrac><mn>1</mn><mi>n</mi></mfrac>
  <munderover>
    <mo>&#x2211;</mo>
    <mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow>
    <mi>n</mi>
  </munderover>
  <msup>
    <mrow>
      <mo>(</mo>
      <msub><mover><mi>y</mi><mo>^</mo></mover><mi>i</mi></msub>
      <mo>-</mo>
      <msub><mi>y</mi><mi>i</mi></msub>
      <mo>)</mo>
    </mrow>
    <mn>2</mn>
  </msup>
</math>

It means:

1. Compute each prediction error.
2. Square each error.
3. Average the squared errors.

<anibas-page title="Why square errors" kind="info"></anibas-page>

We square errors for two big reasons.

First, squaring makes negative and positive errors both positive.

<math display="block" aria-label="negative three squared equals nine and three squared equals nine">
  <msup><mrow><mo>(</mo><mo>-</mo><mn>3</mn><mo>)</mo></mrow><mn>2</mn></msup>
  <mo>=</mo>
  <mn>9</mn>
  <mtext> and </mtext>
  <msup><mn>3</mn><mn>2</mn></msup>
  <mo>=</mo>
  <mn>9</mn>
</math>

Second, squaring **punishes large errors more strongly**.

<math display="block" aria-label="two squared equals four and ten squared equals one hundred">
  <msup><mn>2</mn><mn>2</mn></msup>
  <mo>=</mo>
  <mn>4</mn>
  <mtext> but </mtext>
  <msup><mn>10</mn><mn>2</mn></msup>
  <mo>=</mo>
  <mn>100</mn>
</math>

<mark>Remember:</mark> this is why a model minimizing MSE strongly tries to avoid **big misses**.

<anibas-page title="Mean Absolute Error" kind="definition"></anibas-page>

Mean Absolute Error averages absolute errors:

<math display="block" aria-label="MAE equals one over n sum from i equals one to n absolute y hat i minus y i">
  <mi>MAE</mi>
  <mo>=</mo>
  <mfrac><mn>1</mn><mi>n</mi></mfrac>
  <munderover>
    <mo>&#x2211;</mo>
    <mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow>
    <mi>n</mi>
  </munderover>
  <mo>|</mo>
  <msub><mover><mi>y</mi><mo>^</mo></mover><mi>i</mi></msub>
  <mo>-</mo>
  <msub><mi>y</mi><mi>i</mi></msub>
  <mo>|</mo>
</math>

MAE is easier to interpret because it stays in the original unit. If the target is dollars, MAE is also in dollars.

Unlike MSE, MAE does not punish very large errors as aggressively.

<anibas-page title="Cross-entropy loss" kind="definition"></anibas-page>

Cross-entropy is used often in classification and neural networks.

For binary classification, binary cross-entropy is:

<math display="block" aria-label="binary cross entropy L equals negative y log y hat plus one minus y log one minus y hat">
  <mi>L</mi>
  <mo>=</mo>
  <mo>-</mo>
  <mo>[</mo>
  <mi>y</mi>
  <mi>log</mi>
  <mo>(</mo>
  <mover><mi>y</mi><mo>^</mo></mover>
  <mo>)</mo>
  <mo>+</mo>
  <mo>(</mo>
  <mn>1</mn>
  <mo>-</mo>
  <mi>y</mi>
  <mo>)</mo>
  <mi>log</mi>
  <mo>(</mo>
  <mn>1</mn>
  <mo>-</mo>
  <mover><mi>y</mi><mo>^</mo></mover>
  <mo>)</mo>
  <mo>]</mo>
</math>

You do not need to fully master this immediately. The important idea is:

<math display="block" aria-label="cross entropy measures wrong probability prediction">
  <mtext>cross-entropy</mtext>
  <mo>=</mo>
  <mtext>how wrong a probability prediction is</mtext>
</math>

If the true label is <math><mi>y</mi><mo>=</mo><mn>1</mn></math>, the model should give <math><mover><mi>y</mi><mo>^</mo></mover></math> close to <math><mn>1</mn></math>. If it gives a confident probability close to <math><mn>0</mn></math>, cross-entropy becomes large.

<anibas-page title="Why models minimize loss" kind="example"></anibas-page>

A loss function turns model mistakes into a number.

Optimization then tries to make that number smaller:

<math display="block" aria-label="model training minimizes loss">
  <mtext>training</mtext>
  <mo>&#x2192;</mo>
  <mtext>minimize loss</mtext>
</math>

That is why error, loss, and optimization belong together: error describes one mistake, loss summarizes mistakes, and optimization updates the model to reduce loss.
