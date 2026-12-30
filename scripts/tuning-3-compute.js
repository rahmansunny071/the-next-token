// Fine-tuning in numbers, the last story: the compute of the same job, and why LoRA saves less of it. Chapter 6, section 6.
PLAY.add('tuning-3-compute', `
# LoRA saves memory, and much less compute | card: How much compute LoRA saves
source: ch06_architecture_to_numbers.md, section 6 "Fine-tuning each of them"

topic: The same job on each
> picture | lcp-job
~ job | @Take
Guide: Take one job: 10,000 examples of about 100 tokens, and three passes. That is 3 million tokens.
~ times | @On
Guide: On one accelerator, GPT-2 small does it in 14 seconds, and Qwen3-4B in 7.5 minutes.
~ small | @Beside
Guide: Beside pretraining that is small: seconds and minutes, against hours and months.
~ cost | @So
Guide: So the arithmetic is almost never the cost of a fine-tune. The memory is, and the data.
door: calculator | job
math: To see the job on all five models, press Show the math.
topic: What a step is made of
> picture | lcp-step
~ three | @A
Guide: A training step is about three forward passes of work: one for the forward pass, and two for the backward pass.
~ two | @The
Guide: The backward pass has two jobs. It carries the error down through every layer. And at each matrix, it works out that matrix's gradient.
~ skip | @With
Guide: With LoRA, that second job is skipped for every frozen matrix.
~ stays | @The
Guide: The first one stays, because the error has to reach the adapters in the lowest block.
door: formula | step
math: To see this as a formula, press Show the math.
topic: How much it saves
> picture | lcp-saves
~ ask | @LoRA
= LoRA trains under 3% of the weights. How much of the compute does it save? | About 97% | About 30%
~ third | @About
Guide: About 30%. GPT-2 small still does 69% of the work, and Qwen3-4B 67%.
~ why | @Memory
Guide: Memory is paid for each parameter that is trained. Compute is paid for each parameter that the data passes through, frozen or not.
door: calculator | share
math: To see where the 69% comes from, press Show the math.
topic: When the model is used
> picture | lcp-use
~ apart | @Later
Guide: Later, when the model is used, an adapter kept separate costs a little on every token: 2.1% more for GPT-2 small, and 0.8% more for Qwen3-4B.
~ merged | @Merged
Guide: Merged, it costs nothing. The model is back to its original matrices, with different values in them.
~ recap | @Why
say aloud: Why does LoRA save so much memory, and so little compute? || Frozen weights need no training state. But the data still passes through them.
~ open
leaves open: The model can copy answers now. How does it learn which of two answers is better?
door: calculator | use
math: To see the cost of each token, press Show the math.
topic: Set up the job yourself
> picture | lcp-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    job: `<p>10,000 examples of about 100 tokens, three passes: 3 million tokens. For T5 the 100 tokens are 70 in and 30 out.</p>
      <table><tr><th></th><th>Parameters that are multiplied</th><th>FLOPs, all weights trained</th><th>Time on one accelerator</th></tr><tr><td>BERT-base</td><td>85.6 million</td><td>1.5 × 10¹⁵</td><td>10 seconds</td></tr><tr><td>T5-base</td><td>85.0 million for 2.1 million tokens, 137.9 million for 0.9 million</td><td>1.8 × 10¹⁵</td><td>11 seconds</td></tr><tr><td>GPT-2 small</td><td>123.7 million</td><td>2.2 × 10¹⁵</td><td>14 seconds</td></tr><tr><td>Llama 3.2 1B</td><td>1,236 million</td><td>2.2 × 10¹⁶</td><td>2.3 minutes</td></tr><tr><td>Qwen3-4B</td><td>4,022 million</td><td>7.2 × 10¹⁶</td><td>7.5 minutes</td></tr></table>
      <p class="mute">Chapter 6, section 6, "Compute: the same job on all five".</p>`,
    step: `<p>N is the number of parameters that are multiplied. One forward pass takes 2N FLOPs for each token.</p>
      <p class="f">full step: 6N</p><p class="f">LoRA step: 4N + 6N<sub>adapter</sub></p>
      <p>This is a rough count, not a measured figure.</p>
      <p class="mute">Chapter 6, section 6, "Compute with LoRA".</p>`,
    share: `<p>GPT-2 small, for each token:</p>
      <table><tr><th></th><th>FLOPs</th></tr><tr><td>All weights trained</td><td>6 × 123.7 million = 742 million</td></tr><tr><td>LoRA: the frozen model, forward and error</td><td>4 × 123.7 million = 495 million</td></tr><tr><td>LoRA: the adapter</td><td>6 × 2.65 million = 16 million</td></tr><tr><td>LoRA, total</td><td>511 million</td></tr></table>
      <p class="f">511 million / 742 million = 69%</p>
      <table><tr><th></th><th>LoRA as a share of full</th><th>Time with LoRA</th></tr><tr><td>BERT-base</td><td>70%</td><td>7 seconds</td></tr><tr><td>T5-base</td><td>73%</td><td>8 seconds</td></tr><tr><td>GPT-2 small</td><td>69%</td><td>10 seconds</td></tr><tr><td>Llama 3.2 1B</td><td>68%</td><td>1.6 minutes</td></tr><tr><td>Qwen3-4B</td><td>67%</td><td>5.1 minutes</td></tr></table>
      <p class="mute">Chapter 6, section 6, "Compute with LoRA".</p>`,
    use: `<table><tr><th></th><th>For each token</th><th>GPT-2 small</th><th>Qwen3-4B</th></tr><tr><td>The base model alone</td><td>2N</td><td>247 million FLOPs</td><td>8.04 billion</td></tr><tr><td>With the adapter kept separate</td><td>2N + 2N<sub>adapter</sub></td><td>253 million, 2.1% more</td><td>8.11 billion, 0.8% more</td></tr><tr><td>With the adapter merged</td><td>2N</td><td>247 million</td><td>8.04 billion</td></tr></table>
      <p class="mute">Chapter 6, section 6, "Compute with LoRA".</p>`,
  },
});
