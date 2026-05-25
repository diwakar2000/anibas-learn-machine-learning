---
title: Standardization, Normalization, and Testing
courseId: ml-prerequisites
slug: standardization-normalization-and-hypothesis-testing
module: Basic Statistics
moduleOrder: 3
order: 6
durationMinutes: 32
level: intermediate
summary: Learn ML preprocessing with standardization and normalization, then lightly revise hypothesis testing concepts.
outcomes:
  - Apply the standardization formula
  - Explain normalization to [0, 1]
  - Define null and alternative hypotheses
  - Interpret p-values, confidence intervals, and statistical significance lightly
check:
  question: >-
    Which formula standardizes a value?
  options:
    - >-
      <math aria-label="z equals x minus mu over sigma"><mi>z</mi><mo>=</mo><mfrac><mrow><mi>x</mi><mo>-</mo><mi>&#x03BC;</mi></mrow><mi>&#x03C3;</mi></mfrac></math>
    - >-
      <math aria-label="z equals x plus mu"><mi>z</mi><mo>=</mo><mi>x</mi><mo>+</mo><mi>&#x03BC;</mi></math>
    - >-
      <math aria-label="z equals sigma minus x"><mi>z</mi><mo>=</mo><mi>&#x03C3;</mi><mo>-</mo><mi>x</mi></math>
  answer: z score formula
  answerIndex: 0
  explanation: >-
    Standardization subtracts the mean and divides by the standard deviation.
checks:
  - question: >-
      In <math aria-label="z equals x minus mu over sigma"><mi>z</mi><mo>=</mo><mfrac><mrow><mi>x</mi><mo>-</mo><mi>&#x03BC;</mi></mrow><mi>&#x03C3;</mi></mfrac></math>, what is <math aria-label="mu"><mi>&#x03BC;</mi></math>?
    options:
      - >-
        The mean
      - >-
        The standard deviation
      - >-
        The maximum value
    answer: mean
    answerIndex: 0
    explanation: >-
      <math aria-label="mu"><mi>&#x03BC;</mi></math> is the mean of the feature.
    chapterOrder: 1
  - question: >-
      Normalization often scales values into which range?
    options:
      - >-
        <math aria-label="zero one range"><mo>[</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo>]</mo></math>
      - >-
        <math aria-label="negative infinity infinity"><mo>(</mo><mo>-</mo><mi>&#x221E;</mi><mo>,</mo><mi>&#x221E;</mi><mo>)</mo></math>
      - >-
        <math aria-label="one two range"><mo>[</mo><mn>1</mn><mo>,</mo><mn>2</mn><mo>]</mo></math>
    answer: zero one range
    answerIndex: 0
    explanation: >-
      A common normalization strategy scales a feature into the range <math aria-label="zero one"><mo>[</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo>]</mo></math>.
    chapterOrder: 2
  - question: >-
      What is a null hypothesis?
    options:
      - >-
        A default claim, often that there is no effect or no difference.
      - >-
        A model parameter that must be zero.
      - >-
        A histogram bin.
    answer: default no effect claim
    answerIndex: 0
    explanation: >-
      Hypothesis testing often starts with a null hypothesis and asks whether data gives enough evidence against it.
    chapterOrder: 3
  - question: >-
      What is a confidence interval?
    options:
      - >-
        A range of plausible values for an estimate.
      - >-
        The exact value of every observation.
      - >-
        A proof that correlation is causation.
    answer: plausible range
    answerIndex: 0
    explanation: >-
      A confidence interval communicates uncertainty around an estimate.
    chapterOrder: 4
---

<anibas-page title="Why scaling matters" kind="definition"></anibas-page>

Standardization and normalization are very important in ML preprocessing.

Many models behave better when features live on comparable scales.

Example: if one feature ranges from 0 to 1 and another ranges from 0 to 1,000,000, the large-scale feature can dominate unless we scale it.

<anibas-page title="Standardization" kind="definition"></anibas-page>

Standardization converts a value into a z-score:

<math display="block" aria-label="z equals x minus mu over sigma">
  <mi>z</mi>
  <mo>=</mo>
  <mfrac>
    <mrow><mi>x</mi><mo>-</mo><mi>&#x03BC;</mi></mrow>
    <mi>&#x03C3;</mi>
  </mfrac>
</math>

Where:

- <math><mi>x</mi></math> is the value.
- <math><mi>&#x03BC;</mi></math> is the mean.
- <math><mi>&#x03C3;</mi></math> is the standard deviation.

After standardization, values are measured in standard deviations from the mean.

<anibas-page title="Normalization" kind="definition"></anibas-page>

Normalization often means scaling values into a fixed range like:

<math display="block" aria-label="zero one interval">
  <mo>[</mo>
  <mn>0</mn>
  <mo>,</mo>
  <mn>1</mn>
  <mo>]</mo>
</math>

A common min-max normalization formula is:

<math display="block" aria-label="x normalized equals x minus min over max minus min">
  <msub><mi>x</mi><mtext>norm</mtext></msub>
  <mo>=</mo>
  <mfrac>
    <mrow><mi>x</mi><mo>-</mo><mtext>min</mtext></mrow>
    <mrow><mtext>max</mtext><mo>-</mo><mtext>min</mtext></mrow>
  </mfrac>
</math>

This keeps the smallest value near 0 and the largest value near 1.

<anibas-page title="Hypothesis testing" kind="info"></anibas-page>

Hypothesis testing is not essential for training neural networks, but it is useful in data science.

The null hypothesis is the default claim, often that there is no effect or no difference.

The alternative hypothesis is the claim you are looking for evidence to support.

<math display="block" aria-label="null hypothesis and alternative hypothesis">
  <msub><mi>H</mi><mn>0</mn></msub>
  <mtext> versus </mtext>
  <msub><mi>H</mi><mn>1</mn></msub>
</math>

<anibas-page title="p-value and confidence interval" kind="info"></anibas-page>

A p-value measures how surprising the observed data would be if the null hypothesis were true.

A confidence interval is a range of plausible values for an estimate.

Statistical significance means the result passed a chosen evidence threshold, but it does not automatically mean the effect is large or practically important.

For ML practitioners, the main takeaway is humility: data has uncertainty, and estimates should be interpreted with context.
