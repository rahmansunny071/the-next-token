// Architecture to numbers, the sixth story: the parameters that are multiplied, the price of a token in T5, and the arithmetic of attention.
// Every number is from chapter 6, section 5, "The compute", up to "The part with no parameters".
PLAY.add('numbers-6-work', `
# Which parameters do the work | card: Which parameters do the work
source: ch06_architecture_to_numbers.md, section 5 "The compute"

topic: A parameter counts when it is multiplied
> picture | lookup-or-multiply
~ rule | @parameter
Guide: Each parameter costs 2 FLOPs per token in the forward pass. But it counts only if a token's vector is multiplied by it.
~ lookup | @input
Guide: At the input, the embedding table is only looked up. One row is read, and that is no arithmetic.
~ output | @output
Guide: At the output layer, the same table is multiplied: every row, for every token that needs scores.
door: formula | which-count
math: To see which parts count in each model, press Show the math.
topic: BERT leaves out the output layer
> picture | no-output-layer
~ guess | @GPT-2
= BERT and GPT-2 small have the same blocks. Which costs less per token? | BERT, classifying | GPT-2 small | The same
~ bert | @BERT
Guide: BERT, classifying. It never multiplies by the vocabulary table.
~ gpt | @GPT-2
Guide: GPT-2 small does, at every position. The output layer is 31% of its forward pass.
door: calculator | bert-or-gpt
math: To see both counts, press Show the math.
topic: T5: the price depends on the side
> picture | two-prices
~ prices | @token
Guide: In T5, a token in the encoder is multiplied by 85 million parameters, and a token in the decoder by 137.9 million.
~ share | @reads
Guide: Usually it reads 512 tokens and writes 128. The decoder is the larger stack, and does 29% of the work.
~ swap | @other
Guide: Turn it the other way, 128 in and 512 out. The same 640 tokens now cost a third more.
door: derivation | t5-worked
math: To see the sum for both, press Show the math.
topic: The part with no parameters
> picture | no-parameters
~ scores | @attention
Guide: The attention scores and the weighted sum cost arithmetic that no parameter count sees.
~ share | @GPT-2
Guide: For GPT-2 small, at 1,024 tokens, it adds 11% to the cost of the blocks.
~ both | @BERT
Guide: BERT pays the same 11% at half the length. It has no causal mask, so each token attends to twice as many others.
door: formula | attention-share
math: To see the share for all five models, press Show the math.
topic: One sequence through each model
> picture | one-sequence-each
~ small | @training
Guide: A training step on one sequence takes the three small models a few thousandths of a second, on an accelerator that does 160 trillion useful FLOPs a second.
~ large | @Llama
Guide: Llama 3.2 1B takes 0.09 seconds for 2,048 tokens. Qwen3-4B takes 1.2 seconds for 8,192.
door: calculator | sequence-times
math: To see every step of that, press Show the math.
~ recap | @answer
say aloud: Why does BERT cost less per token than GPT-2 small when it classifies? || It has no output layer to multiply by.
~ open
leaves open: Every token that passes through is paid for. How many of them teach the model anything?
topic: Move the tokens yourself
> picture | sides-yourself
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    'which-count': `<p>The rule is 2 FLOPs per parameter per token in the forward pass, for the parameters a token is multiplied by.</p>
      <table><tr><th>Model</th><th>Parts a token is multiplied by</th><th><i>N</i> for the rule</th></tr><tr><td>GPT-2 small</td><td>The 12 blocks, and the embedding table once, as the output layer</td><td>123.7 million</td></tr><tr><td>BERT-base, pretraining</td><td>The 12 blocks, the head's 768 × 768 layer, and the embedding table as the output layer</td><td>109.1 million</td></tr><tr><td>BERT-base, classification</td><td>The 12 blocks, and the pooler</td><td>85.6 million</td></tr><tr><td>T5-base, a token in the encoder</td><td>The 12 encoder blocks</td><td>85.0 million</td></tr><tr><td>T5-base, a token in the decoder</td><td>The 12 decoder blocks, and the embedding table as the output layer</td><td>137.9 million</td></tr><tr><td>Llama 3.2 1B</td><td>The 16 blocks, and the embedding table as the output layer</td><td>1,236 million</td></tr><tr><td>Qwen3-4B</td><td>The 36 blocks, and the embedding table as the output layer</td><td>4,022 million</td></tr></table>
      <p class="mute">Chapter 6, section 5, "Which parameters count".</p>`,
    'bert-or-gpt': `<table><tr><th></th><th>BERT-base, classification</th><th>GPT-2 small</th></tr><tr><td>Multiplied by</td><td>The 12 blocks, and the pooler</td><td>The 12 blocks, and the output layer</td></tr><tr><td><i>N</i> for the rule</td><td>85.6 million</td><td>123.7 million</td></tr></table>
      <p>For GPT-2 small, 2 × 123.7 million is 247 million FLOPs for one token, forward.</p>
      <p class="mute">Chapter 6, section 5, "Which parameters count" and "One token, one sequence".</p>`,
    't5-worked': `<p>Training costs 6 FLOPs per parameter per token. With 512 tokens in and 128 out:</p>
      <div class="math">6 × (85.0 × 10<sup>6</sup> × 512 + 137.9 × 10<sup>6</sup> × 128) = 6 × (4.35 + 1.77) × 10<sup>10</sup> = 3.7 × 10<sup>11</sup></div>
      <p>With 128 in and 512 out:</p>
      <div class="math">6 × (1.09 + 7.06) × 10<sup>10</sup> = 4.9 × 10<sup>11</sup></div>
      <p class="mute">Chapter 6, section 5, "One token, one sequence".</p>`,
    'attention-share': `<p>Under a causal mask, the attention scores and the weighted sum add this share to the cost of the blocks:</p>
      <div class="math"><span class="frac"><span><i>n</i></span><span>12 <i>d</i><sub>model</sub></span></span></div>
      <p>With no causal mask it is <i>n</i> / (6 <i>d</i><sub>model</sub>), because each token attends to twice as many others.</p>
      <table><tr><th></th><th>Added to the blocks' cost</th></tr><tr><td>BERT-base</td><td>11% at 512 tokens</td></tr><tr><td>T5-base</td><td>11% in the encoder at 512</td></tr><tr><td>GPT-2 small</td><td>11% at 1,024 tokens</td></tr><tr><td>Llama 3.2 1B</td><td>7% at 2,048 tokens</td></tr><tr><td>Qwen3-4B</td><td>33% at 8,192 tokens</td></tr></table>
      <p class="mute">Chapter 6, section 5, "The part with no parameters".</p>`,
    'sequence-times': `<table><tr><th></th><th>One token, forward</th><th>One token, in training</th><th>The sequence</th><th>One sequence, in training</th><th>Time</th></tr><tr><td>BERT-base, pretraining</td><td>218 million</td><td>655 million</td><td>512</td><td>3.4 × 10<sup>11</sup></td><td>0.002 s</td></tr><tr><td>T5-base</td><td>170 million in the encoder, 276 million in the decoder</td><td>510 million, 828 million</td><td>512 in, 128 out</td><td>3.7 × 10<sup>11</sup></td><td>0.002 s</td></tr><tr><td>GPT-2 small</td><td>247 million</td><td>742 million</td><td>1,024</td><td>7.6 × 10<sup>11</sup></td><td>0.005 s</td></tr><tr><td>Llama 3.2 1B</td><td>2.5 billion</td><td>7.4 billion</td><td>2,048</td><td>1.5 × 10<sup>13</sup></td><td>0.09 s</td></tr><tr><td>Qwen3-4B</td><td>8.0 billion</td><td>24 billion</td><td>8,192</td><td>2.0 × 10<sup>14</sup></td><td>1.2 s</td></tr></table>
      <p>The accelerator has a peak of 400 TFLOP/s at 40% utilisation: 1.6 × 10<sup>14</sup> useful FLOPs a second.</p>
      <p class="mute">Chapter 6, section 5, "One token, one sequence".</p>`,
  },
});
