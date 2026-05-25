---
title: Correlation and Covariance
courseId: ml-prerequisites
slug: correlation-and-covariance
module: Basic Statistics
moduleOrder: 3
order: 4
durationMinutes: 34
level: beginner
summary: Learn how covariance and correlation describe whether two variables move together.
outcomes:
  - Explain covariance
  - Explain correlation coefficient r
  - Recognize positive, negative, and zero correlation
  - Remember that correlation does not prove causation
check:
  question: >-
    What does covariance tell you?
  options:
    - >-
      Whether two variables tend to move together.
    - >-
      Whether one variable definitely causes another.
    - >-
      The exact median of one variable.
  answer: move together
  answerIndex: 0
  explanation: >-
    Covariance indicates whether two variables tend to increase or decrease together, but its scale can be hard to compare.
checks:
  - question: >-
      In the sample covariance formula, what does <math aria-label="X bar"><mover><mi>X</mi><mo>&#x00AF;</mo></mover></math> represent?
    options:
      - >-
        The mean of the <math aria-label="X"><mi>X</mi></math> values.
      - >-
        The largest <math aria-label="X"><mi>X</mi></math> value.
      - >-
        The number of data pairs.
    answer: x mean
    answerIndex: 0
    explanation: >-
      <math aria-label="X bar"><mover><mi>X</mi><mo>&#x00AF;</mo></mover></math> is the average of the <math aria-label="X"><mi>X</mi></math> values.
    chapterOrder: 2
  - question: >-
      Why is covariance hard to use for judging relationship strength?
    options:
      - >-
        Its magnitude is not standardized and depends on the units.
      - >-
        It is always between <math aria-label="negative one and one"><mo>-</mo><mn>1</mn><mtext> and </mtext><mn>1</mn></math>.
      - >-
        It never shows direction.
    answer: not standardized
    answerIndex: 0
    explanation: >-
      Covariance shows direction, but its raw size changes with the measurement scale.
    chapterOrder: 3
  - question: >-
      Which field often uses covariance to see how returns move together?
    options:
      - >-
        Finance and diversification.
      - >-
        Spelling correction only.
      - >-
        Image file compression only.
    answer: finance
    answerIndex: 0
    explanation: >-
      In finance, covariance helps compare how asset returns move together, which matters for diversification.
    chapterOrder: 4
  - question: >-
      What does positive correlation, often <math aria-label="r greater than zero"><mi>r</mi><mo>&gt;</mo><mn>0</mn></math>, mean?
    options:
      - >-
        As one variable increases, the other tends to increase.
      - >-
        As one variable increases, the other tends to decrease.
      - >-
        The variables have no possible relationship.
    answer: move same direction
    answerIndex: 0
    explanation: >-
      Positive correlation means the variables tend to move in the same direction.
    chapterOrder: 6
  - question: >-
      What does negative correlation, often <math aria-label="r less than zero"><mi>r</mi><mo>&lt;</mo><mn>0</mn></math>, mean?
    options:
      - >-
        As one variable increases, the other tends to decrease.
      - >-
        Both variables always increase.
      - >-
        Both variables are identical.
    answer: opposite direction
    answerIndex: 0
    explanation: >-
      Negative correlation means the variables tend to move in opposite directions.
    chapterOrder: 6
  - question: >-
      Which statement best compares covariance and correlation?
    options:
      - >-
        Covariance is unscaled; correlation is standardized from <math aria-label="negative one"><mo>-</mo><mn>1</mn></math> to <math aria-label="positive one"><mn>1</mn></math>.
      - >-
        Covariance is always between <math aria-label="zero and one"><mn>0</mn><mtext> and </mtext><mn>1</mn></math>; correlation has no limit.
      - >-
        Covariance proves causation; correlation only describes medians.
    answer: covariance unscaled correlation standardized
    answerIndex: 0
    explanation: >-
      Correlation keeps the direction idea but scales the result, making strength easier to compare.
    chapterOrder: 7
  - question: >-
      What is the symbol for a common correlation coefficient?
    options:
      - >-
        <math aria-label="r"><mi>r</mi></math>
      - >-
        <math aria-label="alpha"><mi>&#x03B1;</mi></math>
      - >-
        <math aria-label="sigma"><mi>&#x03C3;</mi></math>
    answer: r
    answerIndex: 0
    explanation: >-
      The Pearson correlation coefficient is commonly written as <math aria-label="r"><mi>r</mi></math>.
    chapterOrder: 7
  - question: >-
      What is the important warning about correlation?
    options:
      - >-
        Correlation does not always mean causation.
      - >-
        Correlation always proves causation.
      - >-
        Correlation is never useful.
    answer: not causation
    answerIndex: 0
    explanation: >-
      Two variables can move together because of coincidence, hidden variables, or reverse direction of influence.
    chapterOrder: 9
---

<anibas-page title="Covariance" kind="definition"></anibas-page>

Covariance tells whether two variables move together.

If high values of <math><mi>X</mi></math> tend to appear with high values of <math><mi>Y</mi></math>, covariance is positive.

If high values of <math><mi>X</mi></math> tend to appear with low values of <math><mi>Y</mi></math>, covariance is negative.

<math display="block" aria-label="covariance of X and Y">
  <mi>Cov</mi>
  <mo>(</mo>
  <mi>X</mi>
  <mo>,</mo>
  <mi>Y</mi>
  <mo>)</mo>
</math>

Covariance is useful, but its size depends on the units of the variables.

<anibas-page title="Sample covariance formula" kind="formula"></anibas-page>

For paired data, sample covariance is:

<math display="block" aria-label="sample covariance formula">
  <mi>Cov</mi>
  <mo>(</mo>
  <mi>X</mi>
  <mo>,</mo>
  <mi>Y</mi>
  <mo>)</mo>
  <mo>=</mo>
  <mfrac>
    <mrow>
      <munderover>
        <mo>&#x2211;</mo>
        <mrow>
          <mi>i</mi>
          <mo>=</mo>
          <mn>1</mn>
        </mrow>
        <mi>n</mi>
      </munderover>
      <mo>(</mo>
      <msub><mi>X</mi><mi>i</mi></msub>
      <mo>-</mo>
      <mover><mi>X</mi><mo>&#x00AF;</mo></mover>
      <mo>)</mo>
      <mo>(</mo>
      <msub><mi>Y</mi><mi>i</mi></msub>
      <mo>-</mo>
      <mover><mi>Y</mi><mo>&#x00AF;</mo></mover>
      <mo>)</mo>
    </mrow>
    <mrow>
      <mi>n</mi>
      <mo>-</mo>
      <mn>1</mn>
    </mrow>
  </mfrac>
</math>

Read it slowly:

For each data pair, find how far <math><msub><mi>X</mi><mi>i</mi></msub></math> is from the mean <math><mover><mi>X</mi><mo>&#x00AF;</mo></mover></math>.

Then find how far <math><msub><mi>Y</mi><mi>i</mi></msub></math> is from the mean <math><mover><mi>Y</mi><mo>&#x00AF;</mo></mover></math>.

Multiply those two deviations, add the products, then divide by <math><mi>n</mi><mo>-</mo><mn>1</mn></math>.

<anibas-page title="How to interpret covariance" kind="info"></anibas-page>

**The sign is the friendly part:**

<p class="relation-row relation-row--positive"><span class="value-highlight value-highlight--positive">Positive covariance</span> means both variables tend to be above their means together or below their means together.</p>

<p class="relation-row relation-row--negative"><span class="value-highlight value-highlight--negative">Negative covariance</span> means one variable tends to be above its mean while the other is below its mean.</p>

<p class="relation-row relation-row--neutral"><span class="value-highlight value-highlight--zero">Near-zero covariance</span> means there is no clear linear movement together.</p>

The limitation is the raw size. Covariance is not scaled, so the magnitude can be hard to interpret as strength.

If one dataset uses centimeters and another uses meters, the covariance number changes even when the pattern is the same.

<anibas-page title="Where covariance is used" kind="info"></anibas-page>

In finance, covariance helps measure how asset returns move together.

If two assets usually rise and fall together, they may not diversify a portfolio very much.

If they move differently, combining them can sometimes reduce risk.

In machine learning, covariance helps reveal feature dependencies.

For example, if house size and number of rooms move together, a model may be seeing overlapping information from two features.

<anibas-page title="Correlation" kind="definition"></anibas-page>

Correlation standardizes the relationship so it is easier to compare.

The correlation coefficient is commonly written:

<math display="block" aria-label="r">
  <mi>r</mi>
</math>

The value usually lies between <math><mo>-</mo><mn>1</mn></math> and <math><mn>1</mn></math>.

<math display="block" aria-label="negative one less than or equal r less than or equal one">
  <mo>-</mo>
  <mn>1</mn>
  <mo>&#x2264;</mo>
  <mi>r</mi>
  <mo>&#x2264;</mo>
  <mn>1</mn>
</math>

<anibas-page title="Covariance vs correlation" kind="info"></anibas-page>

Covariance shows direction, but the magnitude is not standardized.

It can range from <math><mo>-</mo><mi>&#x221E;</mi></math> to <math><mo>+</mo><mi>&#x221E;</mi></math>, depending on the units and scale.

Correlation shows direction and strength.

It is standardized, so it ranges from <math><mo>-</mo><mn>1</mn></math> to <math><mn>1</mn></math>.

That makes correlation easier to compare across different pairs of variables.

<anibas-page title="Three correlation patterns" kind="info"></anibas-page>

Positive correlation: as one variable increases, the other tends to increase.

Negative correlation: as one variable increases, the other tends to decrease.

Zero correlation: there is no clear linear relationship.

Zero correlation does not always mean no relationship at all. It can miss curved patterns.

<anibas-page title="Scatter plot patterns" kind="visual-correlation-patterns"></anibas-page>

The scatter plots below show the three patterns. Look for the overall direction of the cloud, not one individual point.

<anibas-page title="Correlation is not causation" kind="info"></anibas-page>

This warning matters:

<math display="block" aria-label="correlation does not imply causation">
  <mtext>correlation</mtext>
  <mo>&#x2260;</mo>
  <mtext>causation</mtext>
</math>

If ice cream sales and sunburns both increase in summer, ice cream is not causing sunburns. A hidden factor, hot sunny weather, affects both.

In data science, correlation can suggest a pattern worth investigating, but it does not prove cause by itself.
