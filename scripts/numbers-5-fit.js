// Architecture to numbers, the fifth story: weights, training state, activations and logits of the five models, then a batch of 32.
// Every number is from chapter 6, "The question" and section 4, "The memory".
PLAY.add('numbers-5-fit', `
# Will it fit? The memory of each model | card: Will it fit? The memory of each model
source: ch06_architecture_to_numbers.md, "The question" and section 4 "The memory"

topic: A laptop: to run, or to train
> picture | laptop-question
~ run | @Qwen3-4B
Guide: To run, Qwen3-4B needs 8 gigabytes. To train, it needs 64 gigabytes, before any text is fed in. A laptop can run it, and cannot train it.
~ small | @GPT-2
Guide: The training state of GPT-2 small, BERT-base or T5-base is under 4 gigabytes. A single ordinary accelerator is enough.
~ between | @Llama
Guide: Llama 3.2 1B sits between: 2.5 gigabytes to run and 20 to train.
door: calculator | weights-and-state
math: To see the weights and the training state of all five, press Show the math.
topic: Activations: the length decides
> picture | length-decides
~ kept | @block
Guide: Training keeps what every block computed, for the backward pass. GPT-2 small keeps 170 megabytes for a sequence of 1,024 tokens.
~ half | @BERT
Guide: BERT has the same blocks and keeps half, 85 megabytes, because its sequence is half as long.
~ sides | @T5
Guide: T5 has two lengths. The encoder's activations grow with the input, and the decoder's with the output.
door: calculator | activations-each
math: To see the activations of all five, press Show the math.
topic: Logits: where the models differ most
> picture | who-writes-scores
~ rows | @logits
= The logits are one score for every token of the vocabulary. Which model produces them at every position it reads? | BERT, classifying | T5 | GPT-2 small
~ gpt | @GPT-2
Guide: GPT-2 small. For 1,024 tokens its logits take 206 megabytes.
~ others | @T5
Guide: T5 produces them only for the output it writes: 16 megabytes. BERT, classifying into two classes, produces two numbers for the whole sequence.
door: calculator | logits-each
math: To see the logits of all five, press Show the math.
topic: A batch of 32
> picture | batch-of-32
~ grow | @sequences
Guide: Now 32 sequences at once. The training state does not grow. The activations and the logits grow 32 times.
~ totals | @GPT-2
Guide: GPT-2 small then needs 14 gigabytes, and BERT, classifying, 4.5.
~ qwen | @Qwen3-4B
Guide: Qwen3-4B, with 32 sequences of 8,192 tokens, would need 823. That cannot be one batch on one device.
~ tools | @smaller
Guide: So the batch is made smaller, one or two sequences, with gradient accumulation, activation checkpointing, and the loss computed in chunks.
door: calculator | batch-totals
math: To see the totals of all five, press Show the math.
~ recap | @answer
say aloud: Which memory cost does not grow with the batch? || The training state. It is paid for every parameter, and not for every token.
~ open
leaves open: BERT classifies without logits. How much compute does that save?
topic: Raise the batch yourself
> picture | fit-yourself
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    'weights-and-state': `<p>For <i>N</i> parameters: <i>N</i> × 4 bytes at full precision, <i>N</i> × 2 at 16 bits, <i>N</i> × 16 to train.</p>
      <table><tr><th></th><th>BERT-base</th><th>T5-base</th><th>GPT-2 small</th><th>Llama 3.2 1B</th><th>Qwen3-4B</th></tr><tr><td>Parameters</td><td>109.5 million</td><td>222.9 million</td><td>124.4 million</td><td>1.24 billion</td><td>4.02 billion</td></tr><tr><td>At full precision</td><td>0.44 GB</td><td>0.89 GB</td><td>0.50 GB</td><td>4.9 GB</td><td>16.1 GB</td></tr><tr><td>At 16 bits, to run</td><td>0.22 GB</td><td>0.45 GB</td><td>0.25 GB</td><td>2.5 GB</td><td>8.0 GB</td></tr><tr><td>Training state</td><td>1.75 GB</td><td>3.57 GB</td><td>1.99 GB</td><td>19.8 GB</td><td>64.4 GB</td></tr></table>
      <p class="mute">Chapter 6, section 4, "Weights and training state".</p>`,
    'activations-each': `<p>For one sequence, at 2 bytes a number, at the length each model is usually trained at:</p>
      <table><tr><th></th><th>Sequence</th><th>One block</th><th>All blocks</th></tr><tr><td>BERT-base</td><td>512 tokens</td><td>7.1 MB</td><td>85 MB</td></tr><tr><td>T5-base</td><td>512 in, 128 out</td><td>7.1 MB in the encoder, 1.8 MB in the decoder</td><td>85 MB and 21 MB: 106 MB</td></tr><tr><td>GPT-2 small</td><td>1,024 tokens</td><td>14.2 MB</td><td>170 MB</td></tr><tr><td>Llama 3.2 1B</td><td>2,048 tokens</td><td>109 MB</td><td>1.7 GB</td></tr><tr><td>Qwen3-4B</td><td>8,192 tokens</td><td>520 MB</td><td>18.7 GB</td></tr></table>
      <p>The count leaves out the attention weights, which grow with the square of the length: at BERT's 512 tokens and 12 heads, 3.1 million numbers a block, 6 MB.</p>
      <p class="mute">Chapter 6, section 4, "Activations".</p>`,
    'logits-each': `<p>For one sequence, at 4 bytes a score:</p>
      <table><tr><th></th><th>Calculation</th><th>Size</th></tr><tr><td>BERT-base, pretraining</td><td>512 × 30,522 × 4</td><td>63 MB, or 9 MB for only the 77 hidden positions</td></tr><tr><td>BERT-base, classifying</td><td>None</td><td>Nothing</td></tr><tr><td>T5-base</td><td>128 × 32,128 × 4</td><td>16 MB</td></tr><tr><td>GPT-2 small</td><td>1,024 × 50,257 × 4</td><td>206 MB</td></tr><tr><td>Llama 3.2 1B</td><td>2,048 × 128,256 × 4</td><td>1.05 GB</td></tr><tr><td>Qwen3-4B</td><td>8,192 × 151,936 × 4</td><td>5.0 GB</td></tr></table>
      <p class="mute">Chapter 6, section 4, "Logits".</p>`,
    'batch-totals': `<p>For a batch of 32 of the sequences above:</p>
      <table><tr><th></th><th>BERT-base, classification</th><th>T5-base</th><th>GPT-2 small</th><th>Llama 3.2 1B</th><th>Qwen3-4B</th></tr><tr><td>Training state</td><td>1.75 GB</td><td>3.57 GB</td><td>1.99 GB</td><td>19.8 GB</td><td>64.4 GB</td></tr><tr><td>Activations</td><td>2.7 GB</td><td>3.4 GB</td><td>5.4 GB</td><td>56 GB</td><td>599 GB</td></tr><tr><td>Logits</td><td>About nothing</td><td>0.5 GB</td><td>6.6 GB</td><td>34 GB</td><td>159 GB</td></tr><tr><td><b>Total</b></td><td><b>4.5 GB</b></td><td><b>7.5 GB</b></td><td><b>14 GB</b></td><td><b>109 GB</b></td><td><b>823 GB</b></td></tr></table>
      <p class="mute">Chapter 6, section 4, "Raising the batch".</p>`,
  },
});
