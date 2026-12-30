// Architecture to numbers, the first story: the six steps from a configuration file to a budget, worked on GPT-2 small.
// Every number is from chapter 6, "The question" and sections 1, 4 and 5.
PLAY.add('numbers-1-budget', `
# From a configuration to a budget | card: From a configuration to a budget
source: ch06_architecture_to_numbers.md, "Overview: what you are learning here", "The question", 1 "The procedure", 3 "The parameters", 4 "The memory" and 5 "The compute"

topic: Five models, and their sizes
> picture | five-sizes
~ small | @BERT-base
~ large | @Llama
Guide: Here are five models. BERT-base has 110 million parameters, GPT-2 small 124 million, and T5-base 223 million. Llama 3.2 1B has 1.24 billion, and Qwen3-4B has 4.02 billion.
~ puzzle | @BERT
Guide: BERT and GPT-2 small hold nearly the same blocks, and still cost different amounts per token. A laptop can hold Qwen3-4B, and still not train it.
~ path | @headline
Guide: The headline number explains neither. For that, go from the components to the count, and from the count to memory and compute.
topic: From a file to a count
> picture | config-to-count
~ config | @configuration
Guide: It starts from the configuration file, which is a dozen numbers. GPT-2 small has a width of 768, 12 blocks, and a vocabulary of 50,257.
~ components | @components
Guide: Step one: the components. What is in a block, how many blocks there are, and what sits before and after them.
~ count | @parameters
Guide: Step two: the parameters. A matrix holds its rows times its columns. Count every component, and add them up. That makes 124 million.
door: calculator | config-count
math: To see the count for GPT-2 small, press Show the math.
topic: What the model costs
> picture | model-cost
~ weights | @three
Guide: Step three: memory for the weights. At 16 bits, that is 2 bytes a parameter. GPT-2 small needs 0.25 gigabytes.
~ train | @four
Guide: Step four: memory for training them. That is 16 bytes for every trained parameter, or 1.99 gigabytes.
~ why | @keeps
Guide: Training keeps the weight, its gradient, and the two running averages of Adam.
door: formula | model-memory
math: To see both sums, press Show the math.
topic: What the text costs
> picture | text-cost
~ data | @five
Guide: Step five: memory for the data passing through, the activations and the logits. It grows with the number of sequences, and with their length.
~ compute | @six
Guide: Step six: compute. That is 2 FLOPs per parameter per token going forward, and 6 in training. Only parameters that are multiplied count.
door: formula | text-memory
math: To see these sums for one sequence, press Show the math.
topic: The model, or the text?
> picture | model-or-text
~ sort | @parameters
Guide: The parameters and the memory for them depend only on the model. They are the same whatever text is fed in.
~ other | @activations
Guide: The activations, the logits and the compute depend on the text: how many tokens, in how many sequences.
= You double the length of the text. Does the training state grow? | Yes, it doubles | No change
~ still | @paid
Guide: No change. The training state is paid for every parameter, and not for every token.
~ parts | @tokens
Guide: And one more thing counts: how many of the tokens pass through each part of the model. That is where models differ most, and where the rules of thumb go wrong.
~ recap | @answer
say aloud: Which costs grow with the text? || The activations, the logits and the compute.
~ next
leaves open: Two of the five models are not decoders. What are they?
topic: Set the text yourself
> picture | budget-yourself
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    'config-count': `<p>The configuration of GPT-2 small: width <i>d</i><sub>model</sub> = 768, blocks <i>L</i> = 12, heads <i>h</i> = 12 of size <i>d<sub>k</sub></i> = 64, feed-forward width <i>d</i><sub>ff</sub> = 3,072, vocabulary <i>V</i> = 50,257, longest sequence 1,024.</p>
      <table><tr><th>Part</th><th>Parameters</th></tr><tr><td>Attention in one block</td><td>2,362,368</td></tr><tr><td>Feed-forward in one block</td><td>4,722,432</td></tr><tr><td>Two norms in one block</td><td>3,072</td></tr><tr><td>One block</td><td>7,087,872</td></tr><tr><td>12 blocks</td><td>85,054,464</td></tr><tr><td>Token embedding table, 50,257 × 768</td><td>38,597,376</td></tr><tr><td>Position vectors, 1,024 × 768</td><td>786,432</td></tr><tr><td>Final norm</td><td>1,536</td></tr><tr><td>Total</td><td>124,439,808</td></tr></table>
      <p class="mute">Chapter 6, section 3, "GPT-2 small, as the reference".</p>`,
    'model-memory': `<p>With <i>N</i> parameters:</p>
      <table><tr><th></th><th>How</th><th>GPT-2 small</th></tr><tr><td>Weights at full precision</td><td><i>N</i> × 4 bytes</td><td>0.50 GB</td></tr><tr><td>Weights at 16 bits, to run the model</td><td><i>N</i> × 2 bytes</td><td>0.25 GB</td></tr><tr><td>Training state, all weights trained</td><td><i>N</i> × 16 bytes</td><td>1.99 GB</td></tr></table>
      <p>The 16 bytes are the weight, the gradient, and Adam's <i>m</i> and <i>v</i>.</p>
      <p class="mute">Chapter 6, section 1 and section 4, "Weights and training state".</p>`,
    'text-memory': `<p>For one sequence of 1,024 tokens through GPT-2 small:</p>
      <table><tr><th></th><th>How</th><th>Size</th></tr><tr><td>Activations</td><td>2 bytes a number, for the residual stream, <i>n</i> × <i>d</i><sub>model</sub>, and the hidden layer before and after its activation, <i>n</i> × <i>d</i><sub>ff</sub> each, in 12 blocks</td><td>170 MB</td></tr><tr><td>Logits</td><td>1,024 × 50,257 × 4 bytes</td><td>206 MB</td></tr></table>
      <p>Compute for <i>D</i> tokens:</p>
      <div class="math">forward: 2 <i>N D</i> &nbsp;&nbsp; training: 6 <i>N D</i></div>
      <p>Of the 124.4 million parameters, 123.7 million are multiplied, so one token takes 742 million FLOPs in training.</p>
      <p class="mute">Chapter 6, section 4, "Activations" and "Logits", and section 5, "The compute".</p>`,
  },
});
