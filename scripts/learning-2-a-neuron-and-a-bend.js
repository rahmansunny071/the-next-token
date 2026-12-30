// How anything learns, the second scene: what a weight is part of, and why layers need a bend.
// Every number is from chapter 0: its small network, and sections 1 and 2. GPT-2 small's size is from chapter 2, section 10.
PLAY.add('learning-2-a-neuron-and-a-bend', `
# A neuron, a layer, and a bend | card: A neuron, a layer, and a bend
source: ch00_preliminaries.md, "The question" and sections 1 "A neuron and a layer" and 2 "Activation functions" · ch02_transformer.md, section 10, for the size of GPT-2 small

topic: One neuron
> picture | neuron
~ sum | @multiplies
Guide: A neuron takes several inputs, multiplies each by a number, and adds the results.
~ weights | @weights
~ bias | @bias
Guide: Those numbers are its weights: how much each input counts, and in which direction. One more number is added, the bias: what the output is when all the inputs are zero.
~ positive | @positive
~ negative | @negative
~ near | @near
Guide: A positive weight says: more of this input pushes the output up. A negative one says the opposite, and a weight near zero says the input is ignored.
~ params | @parameters
Guide: Together, the weights and the bias are the neuron's parameters, the numbers learning will adjust.
door: formula | neuron
math: To see a neuron as a formula, press Show the math.
topic: A layer
> picture | layer
~ second | @several
Guide: One neuron computes one number. A layer is several neurons looking at the same inputs, each with its own weights.
~ inputs | @inputs
~ weights | 0 | @weights
~ product | 0 | 0 | @computes
~ product | 0 | 1 | @plus
~ land | 0 | @which
Guide: Here is a network small enough to check by hand. The inputs are 1 and 2. The first neuron has weights 1 and 0.5, and a bias of 0. It computes 1 times 1, plus 0.5 times 2, which is 2.
~ weights | 1 | @weights
~ product | 1 | 0 | @computes
~ product | 1 | 1 | @plus
~ land | 1 | @which
Guide: The second has weights minus 1 and 0.25, and also a bias of 0. It computes minus 1 times 1, plus 0.25 times 2, which is minus 0.5.
~ output | @feeds
~ hidden | @hidden
Guide: A network feeds the output of one layer into the next. The layers between input and output are called hidden layers, because the training examples say nothing about what their values should be. Their neurons are called hidden units.
~ units | @2
~ tall | @gpt-2
~ count | @3072
Guide: This one has 2 hidden units and 1 output. In GPT-2 small, one hidden layer has 3,072 units.
door: formula | matrix
math: To see the whole layer as one matrix product, press Show the math.
topic: Why layers need a bend
> picture | bend
~ fold | @together
~ plus | @plus
~ nothing | @nothing
Guide: Feed the first layer's output straight into the second. The two layers together compute 1.5 times the first input, plus 0.1, and nothing more.
~ hundred | @hundred
= Now stack a hundred layers, each fed straight into the next. They can represent... | much more than one layer can | exactly what one layer can
~ collapse
Guide: Exactly what one can: a straight-line relationship between input and output.
~ bend | @bend
~ between | @applied
~ apart | @merge
Guide: To get more, something between the layers has to bend. An activation function is a simple non-linear function applied to each number of a layer's output separately. Now the layers no longer merge.
door: derivation | collapse
math: To see why the layers merge into one, press Show the math.
topic: Three ways to bend
> picture | curve
~ curve | sigmoid
Guide: Sigmoid squashes any number into the range 0 to 1. It was the original choice because it looks like a neuron switching on.
~ at | 0 | 0.25 | @0.25
~ at | 2 | 0.105 | @2
~ at | 5 | 0.007 | @5
Guide: Its slope is the problem. The largest it ever gets is 0.25, at 0. At 2 it is 0.105, and at 5 it is 0.007.
~ wiggle | @saturated
Guide: A unit whose input is large in either direction is saturated: its output barely moves when its input does.
~ morph | tanh | @stretched
~ at | 0 | 1 | @largest
~ at | 2 | 0.07 | @2
Guide: Tanh is the same shape stretched to run from minus 1 to 1. Its largest slope is 1 and not 0.25. It still saturates: the slope at 2 is 0.07.
~ curve | relu
~ climb | @slope
Guide: ReLU passes positive numbers through and replaces negative ones with zero. For positive inputs the slope is exactly 1 however large the input, so there is no saturation.
~ slide | @negative
Guide: Its weakness is the other half. A unit whose input is negative has slope 0.
~ morph | smooth | @smooth
Guide: Modern language models use smooth relatives of ReLU, which keep a small slope for negative inputs.
door: formula | curves
math: To see the formulas of the three curves, press Show the math.
topic: The forward pass
> picture | forward
~ relu | @relu
~ first | @gave
~ pass | 0 | @passes
~ pass | 1 | @replaces
Guide: The small network uses ReLU. The first layer gave 2 and minus 0.5. ReLU passes the 2 through and replaces minus 0.5 with zero.
~ weights | @weights
~ product | 0 | @computes
~ product | 1 | @plus
~ land | @which
Guide: The output neuron has weights 0.5 and minus 1, and a bias of 0.1. It computes 0.5 times 2, plus minus 1 times 0, plus 0.1, which is 1.1.
~ run
Guide: Computing the output from the input like this is the forward pass.
door: derivation | forward
math: To see the whole pass, line by line, press Show the math.
> picture | fold
~ one | @answer:one
~ curve | @answer:bend
say aloud: What happens to two layers with nothing between them? || They are one layer. Something between them has to bend.
> picture | which
~ right | @right
~ ask | @which
leaves open: The network said 1.1 and the right answer was 2. Which way should each weight move?
topic: Try the network
> picture | trynet
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    forward: `<p>The first layer gave <i>z</i> = (2, −0.5). ReLU keeps the positive number and replaces the negative one with zero:</p>
      <div class="math"><i>a</i> = ReLU(<i>z</i>) = (2, 0)</div>
      <p>The output neuron has weights 0.5 and −1, and a bias of 0.1:</p>
      <div class="math"><i>ŷ</i> = <i>W</i><sub>2</sub> <i>a</i> + <i>b</i><sub>2</sub> = 0.5 · 2 + (−1) · 0 + 0.1 = 1.1</div>
      <p class="mute">Chapter 0, section 2.</p>`,
    neuron: `<p>A neuron with two inputs <i>x</i>, a weight <i>w</i> for each, and a bias <i>b</i>:</p>
      <div class="math"><i>z</i> = <i>w</i><sub>1</sub> <i>x</i><sub>1</sub> + <i>w</i><sub>2</sub> <i>x</i><sub>2</sub> + <i>b</i></div>
      <p class="mute">Chapter 0, section 1, "One neuron".</p>`,
    matrix: `<p>A layer is one matrix product. Row <i>i</i> of <i>W</i> is neuron <i>i</i>'s weights, and <i>z<sub>i</sub></i> is its output.</p>
      <div class="math"><i>z</i> = <i>W</i> <i>x</i> + <i>b</i></div>
      <p>For the small network, with <i>x</i> = (1, 2) and both biases 0:</p>
      <div class="math"><i>z</i> = (1 · 1 + 0.5 · 2, &nbsp; −1 · 1 + 0.25 · 2) = (2, −0.5)</div>
      <p class="mute">Chapter 0, section 1, "Many neurons: a layer".</p>`,
    curves: `<div class="math"><i>σ</i>(<i>z</i>) = <span class="frac"><span>1</span><span>1 + <i>e</i><sup>−<i>z</i></sup></span></span>, &nbsp; <i>σ</i>′(<i>z</i>) = <i>σ</i>(<i>z</i>) (1 − <i>σ</i>(<i>z</i>))</div>
      <div class="math">tanh(<i>z</i>) = <span class="frac"><span><i>e</i><sup><i>z</i></sup> − <i>e</i><sup>−<i>z</i></sup></span><span><i>e</i><sup><i>z</i></sup> + <i>e</i><sup>−<i>z</i></sup></span></span>, &nbsp; tanh′(<i>z</i>) = 1 − tanh<sup>2</sup>(<i>z</i>)</div>
      <div class="math">ReLU(<i>z</i>) = max(0, <i>z</i>), &nbsp; ReLU′(<i>z</i>) = 1 for <i>z</i> &gt; 0, and 0 for <i>z</i> &lt; 0</div>
      <table><tr><th></th><th>Range</th><th>Largest slope</th><th>How it fails</th></tr>
      <tr><td>Sigmoid</td><td>0 to 1</td><td>0.25</td><td>Saturates on both sides</td></tr>
      <tr><td>Tanh</td><td>−1 to 1</td><td>1</td><td>Saturates on both sides</td></tr>
      <tr><td>ReLU</td><td>0 upward</td><td>1</td><td>Units that go negative go silent</td></tr></table>
      <p class="mute">Chapter 0, section 2.</p>`,
    collapse: `<p>Feed the first layer's output straight into the second:</p>
      <div class="math"><i>ŷ</i> = <i>W</i><sub>2</sub> (<i>W</i><sub>1</sub> <i>x</i> + <i>b</i><sub>1</sub>) + <i>b</i><sub>2</sub> = (<i>W</i><sub>2</sub> <i>W</i><sub>1</sub>) <i>x</i> + (<i>W</i><sub>2</sub> <i>b</i><sub>1</sub> + <i>b</i><sub>2</sub>)</div>
      <p>That is a single layer with weights <i>W</i><sub>2</sub> <i>W</i><sub>1</sub>. With the small network's numbers, <i>W</i><sub>2</sub> <i>W</i><sub>1</sub> = (1.5, 0), so the two layers together compute 1.5 <i>x</i><sub>1</sub> + 0.1. A product of matrices is a matrix, so this holds for any number of layers.</p>
      <p class="mute">Chapter 0, section 2.</p>`,
  },
});
