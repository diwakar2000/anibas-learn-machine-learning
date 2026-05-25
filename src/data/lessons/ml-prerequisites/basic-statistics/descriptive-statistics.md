---
title: Descriptive Statistics
courseId: ml-prerequisites
slug: descriptive-statistics
module: Basic Statistics
moduleOrder: 3
order: 1
durationMinutes: 24
level: beginner
summary: Learn the core ways to describe the center and simple spread of a dataset, including mean, median, mode, and range.
outcomes:
  - Calculate mean, median, and mode
  - Explain what each center measure tells you
  - Calculate range
  - Choose a center measure when outliers exist
check:
  question: >-
    Which statistic is the average value?
  options:
    - >-
      Mean
    - >-
      Median
    - >-
      Mode
  answer: Mean
  answerIndex: 0
  explanation: >-
    The mean adds all values and divides by the number of values.
checks:
  - question: >-
      What is the mean of <math aria-label="two four six"><mn>2</mn><mo>,</mo><mn>4</mn><mo>,</mo><mn>6</mn></math>?
    options:
      - >-
        <math aria-label="four"><mn>4</mn></math>
      - >-
        <math aria-label="six"><mn>6</mn></math>
      - >-
        <math aria-label="twelve"><mn>12</mn></math>
    answer: "4"
    answerIndex: 0
    explanation: >-
      <math aria-label="mean equals two plus four plus six divided by three equals four"><mtext>mean</mtext><mo>=</mo><mfrac><mrow><mn>2</mn><mo>+</mo><mn>4</mn><mo>+</mo><mn>6</mn></mrow><mn>3</mn></mfrac><mo>=</mo><mn>4</mn></math>.
    chapterOrder: 3
  - question: >-
      Which statistic is the middle value after sorting?
    options:
      - >-
        Median
      - >-
        Mode
      - >-
        Range
    answer: Median
    answerIndex: 0
    explanation: >-
      The median is the middle of the ordered data, so it is often more robust to outliers than the mean.
    chapterOrder: 4
  - question: >-
      Which statistic is the most frequent value?
    options:
      - >-
        Mode
      - >-
        Mean
      - >-
        Range
    answer: Mode
    answerIndex: 0
    explanation: >-
      The mode is the value that appears most often.
    chapterOrder: 4
  - question: >-
      What is the range of <math aria-label="three eight ten"><mn>3</mn><mo>,</mo><mn>8</mn><mo>,</mo><mn>10</mn></math>?
    options:
      - >-
        <math aria-label="seven"><mn>7</mn></math>
      - >-
        <math aria-label="ten"><mn>10</mn></math>
      - >-
        <math aria-label="twenty one"><mn>21</mn></math>
    answer: "7"
    answerIndex: 0
    explanation: >-
      Range is maximum minus minimum: <math aria-label="ten minus three equals seven"><mn>10</mn><mo>-</mo><mn>3</mn><mo>=</mo><mn>7</mn></math>.
    chapterOrder: 5
---

<anibas-page title="Why summarize data" kind="definition"></anibas-page>

Raw data is noisy. Statistics help compress a dataset into a few useful descriptions.

The first question is usually: where is the center?

Three common answers are:

- mean
- median
- mode

Each describes center in a different way.

<anibas-page title="See the center summaries" kind="visual-center-summary"></anibas-page>

The dot plot below shows why one dataset can have different mean, median, and mode values.

<anibas-page title="Mean" kind="definition"></anibas-page>

The mean is the average:

<math display="block" aria-label="mean equals sum of values divided by n">
  <mtext>mean</mtext>
  <mo>=</mo>
  <mfrac>
    <mrow><mtext>sum of values</mtext></mrow>
    <mi>n</mi>
  </mfrac>
</math>

Example:

<math display="block" aria-label="mean of two four six equals four">
  <mfrac>
    <mrow><mn>2</mn><mo>+</mo><mn>4</mn><mo>+</mo><mn>6</mn></mrow>
    <mn>3</mn>
  </mfrac>
  <mo>=</mo>
  <mn>4</mn>
</math>

The mean is useful, but it can be pulled strongly by outliers.

<anibas-page title="Median and mode" kind="definition"></anibas-page>

The median is the middle value after sorting.

For:

<math display="block" aria-label="one three nine">
  <mn>1</mn>
  <mo>,</mo>
  <mn>3</mn>
  <mo>,</mo>
  <mn>9</mn>
</math>

the median is <math><mn>3</mn></math>.

The mode is the most frequent value.

For:

<math display="block" aria-label="two two five seven">
  <mn>2</mn>
  <mo>,</mo>
  <mn>2</mn>
  <mo>,</mo>
  <mn>5</mn>
  <mo>,</mo>
  <mn>7</mn>
</math>

the mode is <math><mn>2</mn></math>.

<anibas-page title="Range" kind="definition"></anibas-page>

Range is a quick measure of spread:

<math display="block" aria-label="range equals maximum minus minimum">
  <mtext>range</mtext>
  <mo>=</mo>
  <mtext>maximum</mtext>
  <mo>-</mo>
  <mtext>minimum</mtext>
</math>

For <math><mn>3</mn><mo>,</mo><mn>8</mn><mo>,</mo><mn>10</mn></math>, the range is:

<math display="block" aria-label="ten minus three equals seven">
  <mn>10</mn>
  <mo>-</mo>
  <mn>3</mn>
  <mo>=</mo>
  <mn>7</mn>
</math>

Range is easy to understand, but it only uses two values.
