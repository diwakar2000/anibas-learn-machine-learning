---
title: Sampling and Train/Test Splits
courseId: ml-prerequisites
slug: sampling-and-splits
module: Basic Statistics
moduleOrder: 3
order: 5
durationMinutes: 25
level: beginner
summary: Learn population vs sample, random sampling, sampling bias, sample size, and train/test split intuition.
outcomes:
  - Distinguish population and sample
  - Explain random sampling
  - Recognize sampling bias
  - Understand train/test split intuition
check:
  question: >-
    What is sampling bias?
  options:
    - >-
      When the sample does not represent the population well.
    - >-
      When every value is standardized.
    - >-
      When the mean equals the median.
  answer: unrepresentative sample
  answerIndex: 0
  explanation: >-
    Sampling bias happens when the way data is collected systematically misses or overrepresents parts of the population.
checks:
  - question: >-
      What is a population?
    options:
      - >-
        The full group you want to understand.
      - >-
        A small selected subset only.
      - >-
        One feature column.
    answer: full group
    answerIndex: 0
    explanation: >-
      The population is the whole group of interest. A sample is the part you actually observe.
    chapterOrder: 1
  - question: >-
      Why does sample size matter?
    options:
      - >-
        Larger samples often give more stable estimates.
      - >-
        Larger samples always remove every bias.
      - >-
        Sample size never matters.
    answer: more stable estimates
    answerIndex: 0
    explanation: >-
      More data can reduce random noise, though it cannot automatically fix biased collection.
    chapterOrder: 3
  - question: >-
      Why keep a test set separate?
    options:
      - >-
        To estimate performance on data the model did not train on.
      - >-
        To make training slower for no reason.
      - >-
        To delete labels from the dataset.
    answer: evaluate generalization
    answerIndex: 0
    explanation: >-
      A test set checks whether the model generalizes beyond examples it has already seen.
    chapterOrder: 4
---

<anibas-page title="Population vs sample" kind="definition"></anibas-page>

The population is the full group you want to understand.

The sample is the subset you actually observe.

Example: if you want to understand all app users, the population is all app users. A sample might be 10,000 users whose behavior you logged.

<math display="block" aria-label="sample drawn from population">
  <mtext>sample</mtext>
  <mo>&#x2282;</mo>
  <mtext>population</mtext>
</math>

<anibas-page title="Random sampling" kind="definition"></anibas-page>

Random sampling gives each member of the population a fair chance to be selected.

This helps the sample represent the population.

Random sampling is not always easy in real products. Data often comes from whoever used the app, clicked a survey, or agreed to tracking.

<anibas-page title="Sampling bias and sample size" kind="info"></anibas-page>

Sampling bias happens when the sample systematically differs from the population.

Example: if only power users answer a survey, the sample may not represent casual users.

Sample size matters too. Small samples can be noisy. Larger samples often produce more stable estimates, but a large biased sample can still be misleading.

<anibas-page title="Train/test split intuition" kind="example"></anibas-page>

Machine learning separates data so we can check generalization.

A common split is:

<math display="block" aria-label="train data and test data">
  <mtext>training data</mtext>
  <mo>+</mo>
  <mtext>test data</mtext>
</math>

The model learns from the training set.

The test set stays separate until evaluation. It acts like new data the model has not memorized.

This protects against fooling ourselves with a model that only performs well on examples it already saw.
