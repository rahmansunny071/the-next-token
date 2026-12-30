// Pretraining, the fifteenth story: who decides how long a sequence may be, and what a longer one costs.
// Every number is from chapter 3, section 10, "Context length".
PLAY.add('pretraining-15-context', `
# How long can a sequence be? | card: Context length
source: ch03_pretraining.md, section 10 "Context length"

topic: A decision, not a discovery
> picture | one-window
~ window | @largest
Guide: The context length is the largest number of tokens the model can take in one sequence. In GPT-2 small, it is 1,024.
~ share | @share
Guide: The prompt and the reply share it. A 900-token prompt leaves room for 124 tokens of reply.
~ decide | @choose
Guide: Nothing in the mathematics of attention sets it. The people building the model choose it, and then train the model at that length.
topic: Where the limit sits
> picture | shapes-and-length
~ shapes | @weights
Guide: Almost none of the model's shapes contain the length. A longer text is more rows, passing through the same weights.
~ table | @table
Guide: The exception, in GPT-2 small, is the table of positions. It has 1,024 rows. Token 1,025 has no row, and the code fails.
~ rope | @RoPE
Guide: With RoPE, the position comes from a formula, so there is no table to run out of. But the model has only learned to read the distances it was trained on. The limit has moved into the training.
door: calculator | position-table
math: To see the parameters in that table, press Show the math.
topic: One tensor grows with the square
> picture | square-growth
~ eight | @8
Guide: Make a sequence 8 times longer. The block activations and the logits take 8 times the memory.
= And the attention weights? | 8 times the memory | 64 times the memory
~ square | @64
Guide: 64 times. There is one number for every pair of tokens, and the pairs grow with the square of the length.
~ numbers | @302
Guide: For one sequence of GPT-2 small, they go from 302 megabytes at 1,024 tokens to 19 gigabytes at 8,192.
door: calculator | memory-by-length
math: To see all three tensors at every length, press Show the math.
topic: Fewer sequences, each longer
> picture | trade-for-length
~ trade | @longer
Guide: The batch is counted in tokens. So when sequences get longer, take fewer of them, and keep the tokens per step the same.
~ left | @attention
Guide: Then only the attention weights still grow. They double each time the length doubles.
topic: When one sequence is too large
> picture | one-too-large
~ batch | @batch
Guide: A smaller batch does not help: it stops at one sequence. Gradient accumulation and data parallelism do not help either. Their smallest piece is still a whole sequence.
~ tiles | @attention
Guide: What helps is attention computed in small tiles, which never stores the whole table of weights. The answer is exactly the same.
~ others | @Recomputing
Guide: Recomputing activations cuts the block activations. Computing the loss in chunks cuts the logits. And context parallelism spreads one sequence over devices.
topic: The documents must be long too
> picture | long-documents
~ short | @short
Guide: If the documents are short, a sequence of 8,192 tokens holds twenty or thirty unrelated ones. The loss gives the model no reward for looking far back, so it does not learn to.
~ long | @books
Guide: So a long context needs long documents in which the far past matters: books, long reports, code, long conversations.
~ stages | @nobody
Guide: And nobody trains at full length from the first step. The usual way is to pretrain at a moderate length, and to extend the context in a shorter stage near the end.
topic: Advertised and effective
> picture | effective-length
~ two | @advertised
Guide: The advertised length is the longest input the model accepts. The effective length is how far back it can reliably use what it was given.
~ hide | @hides
Guide: The standard measurement hides one fact in a long filler text, and asks for it. Facts in the middle are retrieved less reliably than facts near the start or the end.
~ recap | @answer
say aloud: Why do the attention weights grow so fast with the length? || There is one number for every pair of tokens, so twice the length makes four times as many.
~ next
leaves open: Position in RoPE comes from a formula. How is that formula stretched to a longer context?
topic: Choose a length yourself
> picture | choose-a-length
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    'position-table': `<p>The table of positions in GPT-2 small has one row of 768 numbers for each position:</p>
      <div class="math">1,024 × 768 = 786,432 parameters</div>
      <p>That is 0.6% of the model. To raise the context to 2,048, you would add 1,024 new rows, and they would start untrained.</p>
      <p>No other weight has the length in its shape. The query matrix, for example, is 768 × 768 whether the text has 10 tokens or 1,000.</p>
      <p class="mute">Chapter 3, section 10, "What the context length changes in the model, and what it does not".</p>`,
    'memory-by-length': `<p>For one sequence of length <i>n</i>, the activations and the logits grow with <i>n</i>, and the attention weights with <i>n</i><sup>2</sup>. In GPT-2 small, if it could be given a longer context:</p>
      <table><tr><th>Tokens</th><th>Block activations</th><th>Logits</th><th>Attention weights</th></tr><tr><td>1,024</td><td>170 MB</td><td>206 MB</td><td>302 MB</td></tr><tr><td>2,048</td><td>340 MB</td><td>412 MB</td><td>1.2 GB</td></tr><tr><td>4,096</td><td>680 MB</td><td>823 MB</td><td>4.8 GB</td></tr><tr><td>8,192</td><td>1.4 GB</td><td>1.6 GB</td><td>19 GB</td></tr></table>
      <p>With the tokens per step fixed at 32,768, the attention weights go from 9.7 GB to 19, 39 and 77 GB, while the others stay at 5.4 GB and 6.6 GB.</p>
      <p>Compute grows too: attention adds 11% to the cost of the layers at 1,024 tokens, 44% at 4,096 and 89% at 8,192.</p>
      <p class="mute">Chapter 3, section 10, "What a longer context costs in training" and "Keeping the tokens per step fixed".</p>`,
  },
});
