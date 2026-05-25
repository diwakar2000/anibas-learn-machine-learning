---
title: Spread, Percentiles, and Quartiles
courseId: ml-prerequisites
slug: spread-percentiles-and-quartiles
module: Basic Statistics
moduleOrder: 3
order: 2
durationMinutes: 28
level: beginner
summary: Learn variance, standard deviation, percentiles, quartiles, and interquartile range as ways to describe data spread.
outcomes:
  - Explain variance and standard deviation
  - Read percentiles
  - Identify quartiles
  - Calculate interquartile range
check:
  question: >-
    What does standard deviation measure?
  options:
    - >-
      Typical spread around the mean.
    - >-
      The most frequent value.
    - >-
      The middle value only.
  answer: spread around mean
  answerIndex: 0
  explanation: >-
    Standard deviation describes how far values typically sit from the mean.
checks:
  - question: >-
      Which formula represents variance for a population?
    options:
      - >-
        <math aria-label="variance equals one over n sum x i minus mu squared"><msup><mi>&#x03C3;</mi><mn>2</mn></msup><mo>=</mo><mfrac><mn>1</mn><mi>n</mi></mfrac><munderover><mo>&#x2211;</mo><mi>i</mi><mi>n</mi></munderover><msup><mrow><mo>(</mo><msub><mi>x</mi><mi>i</mi></msub><mo>-</mo><mi>&#x03BC;</mi><mo>)</mo></mrow><mn>2</mn></msup></math>
      - >-
        <math aria-label="range equals max minus min"><mtext>range</mtext><mo>=</mo><mtext>max</mtext><mo>-</mo><mtext>min</mtext></math>
      - >-
        <math aria-label="mean equals median"><mtext>mean</mtext><mo>=</mo><mtext>median</mtext></math>
    answer: variance formula
    answerIndex: 0
    explanation: >-
      Variance averages squared distances from the mean.
    chapterOrder: 1
  - question: >-
      What does the <math aria-label="ninetieth percentile"><mn>90</mn><mtext>th</mtext></math> percentile mean?
    options:
      - >-
        About 90% of values are at or below that value.
      - >-
        The value appears 90 times.
      - >-
        The value must be 90.
    answer: 90 percent below
    answerIndex: 0
    explanation: >-
      Percentiles describe relative position in a distribution.
    chapterOrder: 3
  - question: >-
      What is the interquartile range?
    options:
      - >-
        <math aria-label="Q three minus Q one"><msub><mi>Q</mi><mn>3</mn></msub><mo>-</mo><msub><mi>Q</mi><mn>1</mn></msub></math>
      - >-
        <math aria-label="Q one plus Q three"><msub><mi>Q</mi><mn>1</mn></msub><mo>+</mo><msub><mi>Q</mi><mn>3</mn></msub></math>
      - >-
        <math aria-label="maximum minus mean"><mtext>maximum</mtext><mo>-</mo><mtext>mean</mtext></math>
    answer: Q3 minus Q1
    answerIndex: 0
    explanation: >-
      The interquartile range captures the middle 50% of the data.
    chapterOrder: 4
---

<anibas-page title="Variance" kind="definition"></anibas-page>

Variance measures spread by averaging squared distances from the mean.

<math display="block" aria-label="variance equals one over n sum x i minus mu squared">
  <msup><mi>&#x03C3;</mi><mn>2</mn></msup>
  <mo>=</mo>
  <mfrac><mn>1</mn><mi>n</mi></mfrac>
  <munderover><mo>&#x2211;</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover>
  <msup>
    <mrow><mo>(</mo><msub><mi>x</mi><mi>i</mi></msub><mo>-</mo><mi>&#x03BC;</mi><mo>)</mo></mrow>
    <mn>2</mn>
  </msup>
</math>

The squared part makes all distances positive and gives larger misses more weight.

<anibas-page title="Standard deviation" kind="definition"></anibas-page>

Standard deviation is the square root of variance:

<math display="block" aria-label="sigma equals square root of variance">
  <mi>&#x03C3;</mi>
  <mo>=</mo>
  <msqrt><mrow><mi>Var</mi><mo>(</mo><mi>X</mi><mo>)</mo></mrow></msqrt>
</math>

Standard deviation is easier to interpret because it returns to the original unit scale.

If model errors have a small standard deviation, the errors are clustered tightly. If they have a large standard deviation, the errors are spread out.

<anibas-page title="Percentiles" kind="definition"></anibas-page>

A percentile tells where a value stands in a sorted dataset.

The 90th percentile means about 90% of values are at or below that value.

Percentiles are useful when distributions are skewed or when you care about tail behavior.

Example: the 95th percentile of page load time helps show slow experiences that the mean can hide.

<anibas-page title="Quartiles and IQR" kind="definition"></anibas-page>

Quartiles split sorted data into four parts.

- <math><msub><mi>Q</mi><mn>1</mn></msub></math> is the 25th percentile.
- <math><msub><mi>Q</mi><mn>2</mn></msub></math> is the median.
- <math><msub><mi>Q</mi><mn>3</mn></msub></math> is the 75th percentile.

The interquartile range is:

<math display="block" aria-label="IQR equals Q three minus Q one">
  <mi>IQR</mi>
  <mo>=</mo>
  <msub><mi>Q</mi><mn>3</mn></msub>
  <mo>-</mo>
  <msub><mi>Q</mi><mn>1</mn></msub>
</math>

The IQR describes the spread of the middle half of the data, so it is less sensitive to extreme outliers.

<anibas-page title="Box plot picture" kind="visual-boxplot"></anibas-page>

The box plot below is a compact picture of spread. The box is the IQR, the center line is the median, and separate points can show outliers.
