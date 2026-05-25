---
title: Bayes' Theorem
courseId: ml-prerequisites
slug: bayes-theorem
module: Probability Basics
moduleOrder: 8
order: 3
durationMinutes: 24
level: beginner
summary: Learn Bayes' theorem as a way to update beliefs using evidence.
outcomes:
  - Read Bayes' theorem
  - Interpret prior, likelihood, evidence, and posterior
  - Connect Bayes to classification
  - Understand why evidence changes probabilities
check:
  question: >-
    Which formula is Bayes' theorem?
  options:
    - >-
      <math aria-label="P of A given B equals P of B given A P of A over P of B"><mi>P</mi><mo>(</mo><mi>A</mi><mo>|</mo><mi>B</mi><mo>)</mo><mo>=</mo><mfrac><mrow><mi>P</mi><mo>(</mo><mi>B</mi><mo>|</mo><mi>A</mi><mo>)</mo><mi>P</mi><mo>(</mo><mi>A</mi><mo>)</mo></mrow><mrow><mi>P</mi><mo>(</mo><mi>B</mi><mo>)</mo></mrow></mfrac></math>
    - >-
      <math aria-label="P of A given B equals P of A plus P of B"><mi>P</mi><mo>(</mo><mi>A</mi><mo>|</mo><mi>B</mi><mo>)</mo><mo>=</mo><mi>P</mi><mo>(</mo><mi>A</mi><mo>)</mo><mo>+</mo><mi>P</mi><mo>(</mo><mi>B</mi><mo>)</mo></math>
    - >-
      <math aria-label="P of A equals one minus P of B"><mi>P</mi><mo>(</mo><mi>A</mi><mo>)</mo><mo>=</mo><mn>1</mn><mo>-</mo><mi>P</mi><mo>(</mo><mi>B</mi><mo>)</mo></math>
  answer: Bayes formula
  answerIndex: 0
  explanation: >-
    Bayes' theorem flips the conditional probability using the prior, likelihood, and evidence.
checks:
  - question: >-
      In Bayes' theorem, what is <math aria-label="P of A"><mi>P</mi><mo>(</mo><mi>A</mi><mo>)</mo></math> usually called?
    options:
      - >-
        Prior
      - >-
        Evidence
      - >-
        Gradient
    answer: prior
    answerIndex: 0
    explanation: >-
      The prior is what we believe about <math aria-label="A"><mi>A</mi></math> before seeing evidence <math aria-label="B"><mi>B</mi></math>.
    chapterOrder: 2
  - question: >-
      In classification, what can <math aria-label="P of class given features"><mi>P</mi><mo>(</mo><mtext>class</mtext><mo>|</mo><mtext>features</mtext><mo>)</mo></math> represent?
    options:
      - >-
        The probability of a class after seeing features.
      - >-
        The number of features only.
      - >-
        The derivative of the class label.
    answer: posterior class probability
    answerIndex: 0
    explanation: >-
      Classification often asks which class is most probable given observed features.
    chapterOrder: 3
  - question: >-
      Why is <math aria-label="P of B"><mi>P</mi><mo>(</mo><mi>B</mi><mo>)</mo></math> in the denominator?
    options:
      - >-
        It normalizes by the probability of the evidence.
      - >-
        It removes the prior.
      - >-
        It makes the result always equal zero.
    answer: evidence normalizer
    answerIndex: 0
    explanation: >-
      <math aria-label="P of B"><mi>P</mi><mo>(</mo><mi>B</mi><mo>)</mo></math> accounts for how common the evidence is overall.
    chapterOrder: 2
---

<anibas-page title="Update beliefs with evidence" kind="definition"></anibas-page>

Bayes' theorem is a rule for updating probability when evidence appears.

<math display="block" aria-label="P of A given B equals P of B given A P of A over P of B">
  <mi>P</mi>
  <mo>(</mo><mi>A</mi><mo>|</mo><mi>B</mi><mo>)</mo>
  <mo>=</mo>
  <mfrac>
    <mrow>
      <mi>P</mi><mo>(</mo><mi>B</mi><mo>|</mo><mi>A</mi><mo>)</mo>
      <mi>P</mi><mo>(</mo><mi>A</mi><mo>)</mo>
    </mrow>
    <mrow>
      <mi>P</mi><mo>(</mo><mi>B</mi><mo>)</mo>
    </mrow>
  </mfrac>
</math>

Read it as: probability of <math><mi>A</mi></math> after seeing <math><mi>B</mi></math>.

<anibas-page title="Names of the parts" kind="info"></anibas-page>

The pieces have common names:

- <math><mi>P</mi><mo>(</mo><mi>A</mi><mo>)</mo></math> is the prior.
- <math><mi>P</mi><mo>(</mo><mi>B</mi><mo>|</mo><mi>A</mi><mo>)</mo></math> is the likelihood.
- <math><mi>P</mi><mo>(</mo><mi>B</mi><mo>)</mo></math> is the evidence.
- <math><mi>P</mi><mo>(</mo><mi>A</mi><mo>|</mo><mi>B</mi><mo>)</mo></math> is the posterior.

The posterior is the updated probability after evidence.

<anibas-page title="Classification intuition" kind="example"></anibas-page>

In classification, <math><mi>A</mi></math> can be a class and <math><mi>B</mi></math> can be observed features.

<math display="block" aria-label="P class given features">
  <mi>P</mi>
  <mo>(</mo>
  <mtext>class</mtext>
  <mo>|</mo>
  <mtext>features</mtext>
  <mo>)</mo>
</math>

This asks: after seeing these features, how likely is this class?

For example, after seeing words in an email, a classifier may estimate the probability that the email is spam.

<anibas-page title="Why ML cares" kind="example"></anibas-page>

Bayes' theorem appears in probabilistic models, Bayesian learning, naive Bayes classifiers, and uncertainty reasoning.

It teaches a habit that matters deeply in ML: beliefs should change when evidence changes.
