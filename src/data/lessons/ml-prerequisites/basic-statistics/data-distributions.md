---
title: Data Distributions
courseId: ml-prerequisites
slug: data-distributions
module: Basic Statistics
moduleOrder: 3
order: 3
durationMinutes: 26
level: beginner
summary: Learn histograms, skewness, outliers, normal distribution shape, center, and spread.
outcomes:
  - Interpret histograms
  - Recognize skewness
  - Identify outliers
  - Describe center and spread of a distribution
check:
  question: >-
    What does a histogram show?
  options:
    - >-
      How often values fall into ranges.
    - >-
      Only the derivative of a curve.
    - >-
      The exact cause of every pattern.
  answer: value frequencies
  answerIndex: 0
  explanation: >-
    A histogram groups values into bins and shows how many values fall into each bin.
checks:
  - question: >-
      What does right skew usually mean?
    options:
      - >-
        A long tail stretches to larger values.
      - >-
        Every value is identical.
      - >-
        The data has no center.
    answer: long right tail
    answerIndex: 0
    explanation: >-
      Right skew means a few large values pull the tail to the right.
    chapterOrder: 4
  - question: >-
      What is an outlier?
    options:
      - >-
        A value far away from the main pattern.
      - >-
        The most common value.
      - >-
        Any value equal to the median.
    answer: far away value
    answerIndex: 0
    explanation: >-
      Outliers can be real rare events, data errors, or signals that the dataset contains different groups.
    chapterOrder: 4
  - question: >-
      What is the common shape of a Normal distribution?
    options:
      - >-
        Bell-shaped and roughly symmetric.
      - >-
        Always flat.
      - >-
        Always two separate peaks.
    answer: bell shape
    answerIndex: 0
    explanation: >-
      The Normal distribution is centered around its mean and falls off smoothly on both sides.
    chapterOrder: 6
---

<anibas-page title="Data distribution" kind="definition"></anibas-page>

A data distribution describes how values are arranged.

It answers questions like:

- Where is the center?
- How spread out are the values?
- Is the shape symmetric or skewed?
- Are there outliers?

Before modeling, look at the distribution. It tells you what the model will have to handle.

<anibas-page title="Histograms" kind="definition"></anibas-page>

A histogram groups values into bins and counts how many values fall into each bin.

If most bars are near the center, the data is concentrated there.

If bars stretch far to one side, the data may be skewed.

Histograms are one of the fastest ways to inspect feature distributions before training.

<anibas-page title="Histogram example" kind="visual-histogram"></anibas-page>

The chart below groups a small exam-score dataset into ranges. The bar height is the count of values in that range.

<anibas-page title="Skewness and outliers" kind="definition"></anibas-page>

Skewness describes asymmetry.

Right skew means the long tail points toward larger values. Income is often right-skewed because a few very high values stretch the tail.

Left skew means the long tail points toward smaller values.

Outliers are values far away from the main pattern. They can distort the mean, variance, and model training.

<anibas-page title="Skew and outlier picture" kind="visual-skewness-outliers"></anibas-page>

The graph below shows right skew: most values cluster together, while a long tail and one outlier stretch toward larger values.

<anibas-page title="Normal shape" kind="info"></anibas-page>

A Normal distribution is bell-shaped and roughly symmetric.

<math display="block" aria-label="X follows Normal mu sigma squared">
  <mi>X</mi>
  <mo>&#x223C;</mo>
  <mi>Normal</mi>
  <mo>(</mo>
  <mi>&#x03BC;</mi>
  <mo>,</mo>
  <msup><mi>&#x03C3;</mi><mn>2</mn></msup>
  <mo>)</mo>
</math>

The mean <math><mi>&#x03BC;</mi></math> controls the center. The standard deviation <math><mi>&#x03C3;</mi></math> controls the spread.

<anibas-page title="Bell curve picture" kind="visual-normal-distribution"></anibas-page>

Use the bell curve below as the visual memory: center in the middle, tails on both sides, and fewer values far away.

<anibas-page title="Center and spread" kind="example"></anibas-page>

Center tells where the data tends to sit. Mean and median are common center summaries.

Spread tells how widely values vary. Range, IQR, variance, and standard deviation are common spread summaries.

Machine learning preprocessing often depends on both. A feature with a huge spread can dominate a model unless scaled.
