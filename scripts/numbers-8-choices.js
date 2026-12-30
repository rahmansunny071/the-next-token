// Architecture to numbers, the eighth story: one choice at a time, and which of the four costs it moves.
// Every number and every row is from chapter 6, section 7, "Which choice moves which number".
PLAY.add('numbers-8-choices', `
# Which choice moves which number | card: Which choice moves which number
source: ch06_architecture_to_numbers.md, section 7 "Which choice moves which number"

topic: Take the causal mask away
> picture | board-mask
~ costs | @choice
Guide: Every choice in an architecture meets the same four costs: the parameters, the training state, the activations, and the compute per token.
~ guess | @mask
= BERT has no causal mask. Which cost does that move? | The parameters | The activations | The compute
~ answer | @compute
Guide: Only the compute. Each token attends to twice as many others, so the attention term doubles.
door: calculator | mask-row
math: To see this row of the table, press Show the math.
topic: Drop the biases and the position table
> picture | board-extras
~ guess | @T5
= T5, Llama and Qwen drop the biases. How much smaller does that make the model? | A tenth | A hundredth | About 0.1%
~ biases | @About
Guide: About 0.1%. Nothing else changes much.
~ position | @table
Guide: Dropping the table of positions saves under 1 million parameters. That hardly moves anything either.
door: calculator | extras-rows
math: To see both rows, press Show the math.
topic: The vocabulary and its table
> picture | board-vocabulary
~ larger | @larger
Guide: A larger vocabulary moves all four. The table gets more rows, and the logits and the output layer grow in proportion.
~ guess | @reuse
= All five models reuse the embedding table as the output layer. Does that save compute? | Yes | No
~ reuse | @parameters
Guide: No. It saves parameters, 23 to 389 million of them. The multiplication is still done.
door: calculator | vocabulary-rows
math: To see both rows, press Show the math.
topic: The newer block
> picture | board-newer
~ share | @keys
Guide: Sharing keys and values shrinks those two matrices to a quarter, and the compute slightly.
~ gated | @third
Guide: The third matrix of the gated feed-forward network does move the numbers: 12 squares where there were 8, and three wide tensors to keep where there were two.
door: calculator | newer-rows
math: To see both rows, press Show the math.
topic: A longer sequence
> picture | board-longer
~ guess | @sequence
= Now the sequence gets longer. What happens to the parameters? | They grow | No change
~ answer | @training
Guide: No change, and none in the training state. The activations grow in proportion, and the attention weights with the square of the length.
door: calculator | longer-row
math: To see this row, press Show the math.
topic: What decides whether a run fits
> picture | what-decides
~ argue | @choices
Guide: Most choices that people argue about change the parameters by little or nothing.
~ decide | @activations
Guide: The costs that decide whether a run fits are the activations and the logits. They are set by the sequence length, the batch and the vocabulary.
~ outside | @count
Guide: The length and the batch are not in the parameter count at all.
~ recap | @answer
say aloud: Reusing the embedding table as the output layer: what does it save, and what does it not? || It saves parameters. It does not save compute.
~ open
leaves open: Sharing keys and values matters most when the model is used. What does a model keep in memory while it answers?
topic: Judge the choices yourself
> picture | choices-yourself
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    'mask-row': `<table><tr><th>Choice</th><th>Parameters</th><th>Training state</th><th>Activations</th><th>Compute per token</th></tr><tr><td>Removing the causal mask (BERT, T5's encoder)</td><td>No change</td><td>No change</td><td>No change</td><td>The attention term doubles</td></tr></table>
      <p class="mute">Chapter 6, section 7, "Which choice moves which number".</p>`,
    'extras-rows': `<table><tr><th>Choice</th><th>Parameters</th><th>Training state</th><th>Activations</th><th>Compute per token</th></tr><tr><td>Dropping biases and norm shifts (T5, Llama, Qwen)</td><td>About 0.1% fewer</td><td>Negligible</td><td>No change</td><td>Negligible</td></tr><tr><td>Position as a bias or a rotation, not a table (T5, Llama, Qwen)</td><td>Saves under 1 million</td><td>Negligible</td><td>No change</td><td>Negligible</td></tr></table>
      <p class="mute">Chapter 6, section 7, "Which choice moves which number".</p>`,
    'vocabulary-rows': `<table><tr><th>Choice</th><th>Parameters</th><th>Training state</th><th>Activations</th><th>Compute per token</th></tr><tr><td>A larger vocabulary (30,522 to 151,936)</td><td>More rows in one table</td><td>Follows the parameters</td><td>Logits grow in proportion</td><td>The output layer grows in proportion</td></tr><tr><td>Reusing the embedding table as the output layer (all five)</td><td>Saves <i>V</i> × <i>d</i><sub>model</sub>: 23 to 389 million</td><td>Follows the parameters</td><td>No change</td><td>No change. The multiplication is still done</td></tr></table>
      <p class="mute">Chapter 6, section 7, "Which choice moves which number".</p>`,
    'newer-rows': `<table><tr><th>Choice</th><th>Parameters</th><th>Training state</th><th>Activations</th><th>Compute per token</th></tr><tr><td>Sharing keys and values across heads (Llama, Qwen)</td><td>Keys and values shrink to a quarter</td><td>Follows the parameters</td><td>Smaller keys and values</td><td>Slightly less</td></tr><tr><td>A gated feed-forward network of three matrices (Llama, Qwen)</td><td>12 or 11.4 units where the classical is 8</td><td>Follows the parameters</td><td>Three wide tensors where there were two</td><td>Follows the parameters</td></tr></table>
      <p class="mute">Chapter 6, section 7, "Which choice moves which number".</p>`,
    'longer-row': `<table><tr><th>Choice</th><th>Parameters</th><th>Training state</th><th>Activations</th><th>Compute per token</th></tr><tr><td>A longer sequence</td><td>No change</td><td>No change</td><td>In proportion, and the attention weights with the square</td><td>The attention term grows in proportion</td></tr></table>
      <p class="mute">Chapter 6, section 7, "Which choice moves which number".</p>`,
  },
});
