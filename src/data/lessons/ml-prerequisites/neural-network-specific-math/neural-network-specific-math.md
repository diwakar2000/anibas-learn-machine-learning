---
title: Neural-Network-Specific Math
courseId: ml-prerequisites
slug: neural-network-specific-math
module: Neural-Network-Specific Math
moduleOrder: 7
order: 1
durationMinutes: 34
level: intermediate
summary: Learn the core math pattern inside neural networks, including weighted sums, activations, forward propagation, backpropagation flow, and matrix form.
outcomes:
  - Read a neuron's weighted sum
  - Explain common activation functions
  - Describe forward propagation and backpropagation
  - Read the layer formula Z = XW + b and A = activation(Z)
check:
  question: >-
    Which formula is the weighted sum inside a neuron?
  options:
    - >-
      <math aria-label="z equals w dot x plus b"><mi>z</mi><mo>=</mo><mi>w</mi><mo>&#x22C5;</mo><mi>x</mi><mo>+</mo><mi>b</mi></math>
    - >-
      <math aria-label="z equals x minus b"><mi>z</mi><mo>=</mo><mi>x</mi><mo>-</mo><mi>b</mi></math>
    - >-
      <math aria-label="z equals probability of A"><mi>z</mi><mo>=</mo><mi>P</mi><mo>(</mo><mi>A</mi><mo>)</mo></math>
  answer: weighted sum
  answerIndex: 0
  explanation: >-
    A neuron first combines inputs with weights and a bias: <math aria-label="z equals w dot x plus b"><mi>z</mi><mo>=</mo><mi>w</mi><mo>&#x22C5;</mo><mi>x</mi><mo>+</mo><mi>b</mi></math>.
checks:
  - question: >-
      What does an activation function do?
    options:
      - >-
        It transforms the pre-activation value <math aria-label="z"><mi>z</mi></math> into the neuron's output.
      - >-
        It deletes all weights.
      - >-
        It always makes the loss zero.
    answer: transforms z
    answerIndex: 0
    explanation: >-
      The activation takes the weighted sum and creates the signal passed to the next layer.
    chapterOrder: 2
  - question: >-
      Which activation is commonly used for multi-class classification outputs?
    options:
      - >-
        Softmax
      - >-
        Mean squared error
      - >-
        Matrix inverse
    answer: Softmax
    answerIndex: 0
    explanation: >-
      Softmax converts a vector of scores into class probabilities that sum to <math aria-label="one"><mn>1</mn></math>.
    chapterOrder: 2
  - question: >-
      What is the usual forward propagation flow?
    options:
      - >-
        input <math aria-label="arrow"><mo>&#x2192;</mo></math> hidden layer <math aria-label="arrow"><mo>&#x2192;</mo></math> output
      - >-
        output <math aria-label="arrow"><mo>&#x2192;</mo></math> hidden layer <math aria-label="arrow"><mo>&#x2192;</mo></math> input
      - >-
        loss <math aria-label="arrow"><mo>&#x2192;</mo></math> sample space <math aria-label="arrow"><mo>&#x2192;</mo></math> histogram
    answer: forward flow
    answerIndex: 0
    explanation: >-
      Forward propagation moves data from input through hidden layers to the output prediction.
    chapterOrder: 3
  - question: >-
      What is the matrix form of one neural network layer before activation <math aria-label="Z"><mi>Z</mi></math>?
    options:
      - >-
        <math aria-label="Z equals X W plus b"><mi>Z</mi><mo>=</mo><mi>X</mi><mi>W</mi><mo>+</mo><mi>b</mi></math>
      - >-
        <math aria-label="Z equals X plus W minus b"><mi>Z</mi><mo>=</mo><mi>X</mi><mo>+</mo><mi>W</mi><mo>-</mo><mi>b</mi></math>
      - >-
        <math aria-label="Z equals variance of X"><mi>Z</mi><mo>=</mo><mi>Var</mi><mo>(</mo><mi>X</mi><mo>)</mo></math>
    answer: layer matrix form
    answerIndex: 0
    explanation: >-
      <math aria-label="Z equals X W plus b"><mi>Z</mi><mo>=</mo><mi>X</mi><mi>W</mi><mo>+</mo><mi>b</mi></math> computes pre-activation values for a layer.
    chapterOrder: 5
---

<anibas-page title="Weighted sum" kind="definition"></anibas-page>

A neuron usually starts by combining **inputs** with **weights** and a **bias**.

For inputs <math><msub><mi>x</mi><mn>1</mn></msub><mo>,</mo><msub><mi>x</mi><mn>2</mn></msub><mo>,</mo><mo>&#x2026;</mo><mo>,</mo><msub><mi>x</mi><mi>n</mi></msub></math>, the weighted sum is:

<math display="block" aria-label="z equals w one x one plus w two x two plus through w n x n plus b">
  <mi>z</mi>
  <mo>=</mo>
  <msub><mi>w</mi><mn>1</mn></msub><msub><mi>x</mi><mn>1</mn></msub>
  <mo>+</mo>
  <msub><mi>w</mi><mn>2</mn></msub><msub><mi>x</mi><mn>2</mn></msub>
  <mo>+</mo>
  <mo>&#x2026;</mo>
  <mo>+</mo>
  <msub><mi>w</mi><mi>n</mi></msub><msub><mi>x</mi><mi>n</mi></msub>
  <mo>+</mo>
  <mi>b</mi>
</math>

In vector form:

<math display="block" aria-label="z equals w dot x plus b">
  <mi>z</mi>
  <mo>=</mo>
  <mi>w</mi>
  <mo>&#x22C5;</mo>
  <mi>x</mi>
  <mo>+</mo>
  <mi>b</mi>
</math>

<mark>Memory hook:</mark> this is basically **linear regression inside a neuron**. The neuron learns the weights <math><mi>w</mi></math> and bias <math><mi>b</mi></math>.

<anibas-page title="Activation functions" kind="definition"></anibas-page>

The weighted sum <math><mi>z</mi></math> is still linear. **Activation functions** add nonlinear behavior, which lets neural networks learn flexible patterns.

Sigmoid squeezes values between 0 and 1:

<math display="block" aria-label="sigma of x equals one over one plus e to the negative x">
  <mi>&#x03C3;</mi><mo>(</mo><mi>x</mi><mo>)</mo>
  <mo>=</mo>
  <mfrac>
    <mn>1</mn>
    <mrow><mn>1</mn><mo>+</mo><msup><mi>e</mi><mrow><mo>-</mo><mi>x</mi></mrow></msup></mrow>
  </mfrac>
</math>

Tanh squeezes values between -1 and 1:

<math display="block" aria-label="tanh of x">
  <mi>tanh</mi>
  <mo>(</mo>
  <mi>x</mi>
  <mo>)</mo>
</math>

ReLU keeps positives and clips negatives:

<math display="block" aria-label="ReLU of x equals max zero x">
  <mi>ReLU</mi>
  <mo>(</mo><mi>x</mi><mo>)</mo>
  <mo>=</mo>
  <mi>max</mi>
  <mo>(</mo><mn>0</mn><mo>,</mo><mi>x</mi><mo>)</mo>
</math>

Softmax turns many scores into probabilities:

<math display="block" aria-label="softmax of x i equals e to x i over sum over j e to x j">
  <mi>softmax</mi>
  <mo>(</mo>
  <msub><mi>x</mi><mi>i</mi></msub>
  <mo>)</mo>
  <mo>=</mo>
  <mfrac>
    <msup><mi>e</mi><msub><mi>x</mi><mi>i</mi></msub></msup>
    <mrow>
      <msub><mo>&#x2211;</mo><mi>j</mi></msub>
      <msup><mi>e</mi><msub><mi>x</mi><mi>j</mi></msub></msup>
    </mrow>
  </mfrac>
</math>

Softmax is commonly used for multi-class classification.

<anibas-page title="Forward propagation" kind="info"></anibas-page>

Forward propagation is how data moves through a network:

<math display="block" aria-label="input to hidden layer to output">
  <mtext>input</mtext>
  <mo>&#x2192;</mo>
  <mtext>hidden layer</mtext>
  <mo>&#x2192;</mo>
  <mtext>output</mtext>
</math>

At each layer:

1. Compute a weighted sum.
2. Apply an activation.
3. Pass the result to the next layer.

The final output becomes the prediction.

<anibas-page title="Backpropagation flow" kind="info"></anibas-page>

Backpropagation is how the network learns from the loss.

You do not need to memorize every formula at first, but you should understand the flow:

1. Calculate the loss.
2. Find the derivative of the loss with respect to outputs.
3. Use the chain rule through layers.
4. Compute how weights and biases affected the loss.
5. Update weights and biases.

<mark>Remember:</mark> the **chain rule** is the bridge that moves blame backward through the network.

<anibas-page title="Matrix form of a layer" kind="example"></anibas-page>

A neural network layer can be written compactly:

<math display="block" aria-label="Z equals X W plus b">
  <mi>Z</mi>
  <mo>=</mo>
  <mi>X</mi>
  <mi>W</mi>
  <mo>+</mo>
  <mi>b</mi>
</math>

Where:

- <math><mi>X</mi></math> is input data.
- <math><mi>W</mi></math> is the weight matrix.
- <math><mi>b</mi></math> is the bias.
- <math><mi>Z</mi></math> is the output before activation.

Then:

<math display="block" aria-label="A equals activation of Z">
  <mi>A</mi>
  <mo>=</mo>
  <mtext>activation</mtext>
  <mo>(</mo>
  <mi>Z</mi>
  <mo>)</mo>
</math>

This is the core of neural networks: linear algebra creates <math><mi>Z</mi></math>, activation creates <math><mi>A</mi></math>, and training adjusts <math><mi>W</mi></math> and <math><mi>b</mi></math>.
