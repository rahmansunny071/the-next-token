// The transformer, the eighth story: the parts of GPT-2 small as one model.
// Every number is from chapter 2, sections 9, 10, 14 and 15.
PLAY.add('transformer-8-assembled', `
# GPT-2 small, assembled | card: The whole model
source: ch02_transformer.md, sections 9 "The transformer of 2017, assembled", 10 "From 2017 to current LLMs: decoder only, and the norm moves", 14 "Qwen3-4B, assembled" and 15 "Parameters and activations: what a model's size counts"

topic: One stack in place of two
> picture | one-stack
~ two | @two
Guide: The model of 2017 was built for translation. It had two stacks: an encoder that read the source sentence, and a decoder that wrote the target.
~ remove | @remove
~ left | @left
Guide: Remove the encoder. What is left in each layer is causal self-attention and the feed-forward network. A language model is simply a stack of those.
~ prompt | @prompt
Guide: The prompt is not encoded separately. It is the first part of the sequence, and later positions read it.
topic: A token gets its vector
> picture | gpt2-in
~ look | @embedding
Guide: This is GPT-2 small. Follow one token. Its id picks a row from the embedding table, and the row has 768 numbers.
~ place | @position
Guide: The row for its position is added. This vector now starts its way up.
door: formula | input
math: To see this sum, press Show the math.
topic: Up through one layer
> picture | gpt2-layer
~ splits | @splits
~ norm | @normalised
~ attend | @attention
Guide: At the first dot the vector splits. One copy goes around, untouched. The other is normalised, and then attention reads it, with 12 heads and the causal mask.
~ add | @added
Guide: What attention returns is added to the copy that went around.
~ second | @feed-forward
~ write | @added
Guide: The same steps happen again with the feed-forward network. Its result is added too, and that is one layer.
door: formula | layer
math: To see one layer in two equations, press Show the math.
topic: The same shape, 12 times
> picture | gpt2-stack
~ climb | @enters
Guide: The vector leaves the first layer and enters the next. There are 12 layers.
~ shape | @768
Guide: After every layer it still has 768 numbers. That is what allows the additions, and what allows the layer to be repeated.
door: derivation | same
math: To see the shapes, press Show the math.
topic: Out comes the next token
> picture | gpt2-out
~ last | @final
~ scores | @table
Guide: After the last layer comes the final norm. Then the embedding table is used again, this time to score the vector against every token.
~ soft | @softmax
~ pick | @picked
Guide: That is one score for each of 50,257 entries. A softmax turns the scores into probabilities, and a token is picked.
~ append | @appended
Guide: The token is appended to the sequence, and the model runs again.
door: formula | logits
math: To see the way out, press Show the math.
topic: Where the parameters are
> picture | gpt2-count
= Where are most of the parameters of GPT-2 small? | in the embedding table | in the 12 layers
~ layers | @68%
~ table | @31%
Guide: In the layers. They hold 68% of them, and the embedding table holds 31%.
~ total | @124
Guide: In all, the model has about 124 million parameters.
door: derivation | count
math: To see the count, one matrix at a time, press Show the math.
~ again | @answer
say aloud: What does a token's vector go through, from the bottom to the top? || It starts as an embedding plus a position. Then come 12 layers of attention and a feed-forward network, a final norm, and a score for every token.
~ next
leaves open: Every one of these parameters is used for every token. Does it have to be so?
topic: Walk through it yourself
> picture | gpt2-yourself
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    logits: `<p>After the last layer: the final norm, then the embedding table <i>E</i> again.</p>
      <div class="math">scores = LN<sub>final</sub>(<i>X<sub>L</sub></i>) <i>E</i><sup>⊤</sup></div>
      <p>There are <i>n</i> rows of 50,257 scores. A softmax over row <i>t</i> gives the probabilities for token <i>t</i> + 1.</p>
      <p class="mute">Chapter 2, section 10, "The equations".</p>`,
    same: `<p>For <i>n</i> tokens:</p>
      <table><tr><th></th><th>Shape</th></tr>
      <tr><td>After the embedding and the position</td><td><i>n</i> × 768</td></tr>
      <tr><td>What attention adds</td><td><i>n</i> × 768</td></tr>
      <tr><td>What the feed-forward network adds</td><td><i>n</i> × 768</td></tr>
      <tr><td>After each layer</td><td><i>n</i> × 768</td></tr></table>
      <p class="mute">Chapter 2, section 10, "Following the shapes".</p>`,
    layer: `<p><i>X</i><sub>l−1</sub> is what comes in, and <i>X<sub>l</sub></i> is what goes on to the next layer. MHA is attention with its 12 heads and the causal mask, and LN is the norm:</p>
      <div class="math"><i>X</i><sub>attn</sub> = <i>X</i><sub>l−1</sub> + MHA( LN<sub>1</sub>(<i>X</i><sub>l−1</sub>) )</div>
      <div class="math"><i>X<sub>l</sub></i> = <i>X</i><sub>attn</sub> + FFN( LN<sub>2</sub>(<i>X</i><sub>attn</sub>) )</div>
      <p><i>X</i><sub>l−1</sub> appears twice in the first line: once in the branch, and once going around.</p>
      <p class="mute">Chapter 2, section 10, "The equations".</p>`,
    input: `<p>For all <i>n</i> tokens at once, with <i>E</i> the embedding table and <i>P</i> the position vectors:</p>
      <div class="math"><i>X</i><sub>0</sub> = <i>E</i>[token ids] + <i>P</i></div>
      <p><i>X</i><sub>0</sub> has <i>n</i> rows, one per token, of 768 numbers.</p>
      <p class="mute">Chapter 2, section 10, "The equations".</p>`,
    count: `<p>A matrix of shape <i>a</i> × <i>b</i> holds <i>a</i> × <i>b</i> numbers. One layer of GPT-2 small:</p>
      <table><tr><th>Part</th><th>Shape</th><th>Parameters</th></tr>
      <tr><td>Queries, keys, values and output: four matrices</td><td>768 × 768 each</td><td>589,824 each</td></tr>
      <tr><td>Their biases</td><td>768 each</td><td>3,072</td></tr>
      <tr><td><b>Attention</b></td><td></td><td>2,362,368</td></tr>
      <tr><td>First matrix, second matrix</td><td>768 × 3,072 and 3,072 × 768</td><td>2,359,296 each</td></tr>
      <tr><td>Their biases</td><td>3,072 and 768</td><td>3,840</td></tr>
      <tr><td><b>Feed-forward network</b></td><td></td><td>4,722,432</td></tr>
      <tr><td><b>Two norms</b></td><td>a scale and a shift, 768 each</td><td>3,072</td></tr>
      <tr><td><b>One layer</b></td><td></td><td>7,087,872</td></tr></table>
      <p>The whole model:</p>
      <table><tr><th>Part</th><th>Shape</th><th>Parameters</th></tr>
      <tr><td>12 layers</td><td></td><td>85,054,464</td></tr>
      <tr><td>Embedding table</td><td>50,257 × 768</td><td>38,597,376</td></tr>
      <tr><td>Position vectors</td><td>1,024 × 768</td><td>786,432</td></tr>
      <tr><td>Final norm</td><td>a scale and a shift</td><td>1,536</td></tr>
      <tr><td>Output layer</td><td>the embedding table again</td><td>0</td></tr>
      <tr><td><b>Total</b></td><td></td><td>124,439,808</td></tr></table>
      <p class="mute">Chapter 2, section 15, "The count for GPT-2 small, one matrix at a time"</p>`,
  },
});
