// Architecture to numbers, the seventh story: the graded share of a sequence, and what a billion tokens cost each model.
// Every number is from chapter 6, sections 2, "Five models, component by component", and 5, "The compute".
PLAY.add('numbers-7-teaches', `
# What a training token teaches | card: What a training token teaches
source: ch06_architecture_to_numbers.md, sections 2 "Five models, component by component" and 5 "The compute"

topic: Paid for, and graded
> picture | paid-and-graded
~ pay | @token
Guide: Compute is paid for every token that passes through the model. The loss is computed only on the graded ones.
~ gpt | @GPT-2
Guide: GPT-2 small predicts a next token at every position. It gets a training signal from every token it pays for.
topic: BERT and T5 pay for more than they learn from
> picture | graded-share
~ guess | @BERT
= BERT reads 512 tokens in pretraining. How many of them are graded? | 77 | 256 | 512
~ bert | @77
Guide: 77, the hidden ones: 15%. BERT pays for 512 tokens to learn from 77.
~ tfive | @T5
Guide: T5 is graded on the 128 tokens it writes, and pays for 640. That is 20%.
~ won | @reasons
Guide: This is one of the reasons that next-token prediction has won as a pretraining task.
door: calculator | graded-shares
math: To see the shares side by side, press Show the math.
topic: One billion tokens through each model
> picture | billion-each
~ small | @same
Guide: Give each model the same text, one billion tokens. On one accelerator BERT takes 1.1 hours, T5 1 hour, and GPT-2 small 1.3.
~ large | @Llama
Guide: Llama 3.2 1B takes 13 hours, and Qwen3-4B 42.
door: calculator | billion-tokens
math: To see the compute behind the hours, press Show the math.
topic: The largest of the three is the cheapest
> picture | largest-is-cheapest
~ size | @T5
Guide: T5 is the largest of the three small models, and the cheapest per token of text.
~ why | @Only
Guide: Only 20% of its tokens go through its expensive stack, the decoder. The other 80% are read by the encoder.
~ rule | @single
Guide: So the parameter count predicts the cost per token for a single stack. For two stacks it does not.
door: derivation | two-stack-price
math: To see T5's price for a billion tokens, press Show the math.
topic: The published runs
> picture | published-runs
~ bert | @BERT-base
Guide: BERT-base was trained on about 43 billion tokens. On that accelerator it would take two days.
~ tfive | @T5-base
Guide: T5-base read about 34 billion input tokens.
~ twenty | @20
Guide: With 20 tokens for every parameter, GPT-2 small takes 3 hours, and Qwen3-4B 140 days.
door: calculator | published-counts
math: To see how the tokens were counted, press Show the math.
~ recap | @answer
say aloud: T5-base has twice the parameters of BERT-base. Why do a billion tokens cost it less? || Most of its tokens go only through the encoder, the cheaper stack.
~ open
leaves open: Which choice in an architecture moves which of these numbers?
topic: Set the text yourself
> picture | teach-yourself
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    'graded-shares': `<table><tr><th></th><th>BERT</th><th>T5</th><th>GPT-2, Llama 3.2 1B and Qwen3-4B</th></tr><tr><td>Graded positions in one sequence</td><td>77 of 512</td><td>128 of 640</td><td>All of them</td></tr><tr><td>Share</td><td>15%</td><td>20%</td><td>100%</td></tr></table>
      <p class="mute">Chapter 6, section 5, "What a training token teaches".</p>`,
    'billion-tokens': `<p>For <i>D</i> tokens and the <i>N</i> parameters that a token is multiplied by:</p><div class="math"><i>C</i> ≈ 6 <i>N</i> <i>D</i></div>
      <table><tr><th></th><th>Compute for one billion tokens</th><th>Time on one accelerator</th></tr><tr><td>BERT-base</td><td>6.5 × 10<sup>17</sup></td><td>1.1 hours</td></tr><tr><td>T5-base</td><td>5.7 × 10<sup>17</sup></td><td>1.0 hour</td></tr><tr><td>GPT-2 small</td><td>7.4 × 10<sup>17</sup></td><td>1.3 hours</td></tr><tr><td>Llama 3.2 1B</td><td>7.4 × 10<sup>18</sup></td><td>13 hours</td></tr><tr><td>Qwen3-4B</td><td>2.4 × 10<sup>19</sup></td><td>42 hours</td></tr></table>
      <p>The accelerator does 1.6 × 10<sup>14</sup> useful FLOPs a second. For T5 the billion is split 80% read by the encoder and 20% written by the decoder.</p>
      <p class="mute">Chapter 6, section 5, "A whole pretraining run".</p>`,
    'two-stack-price': `<p>A token in the encoder is multiplied by 85.0 million parameters, a token in the decoder by 137.9 million. With 80% and 20% of the tokens:</p>
      <div class="math">6 × (85.0 × 10<sup>6</sup> × 80% + 137.9 × 10<sup>6</sup> × 20%) × one billion = 5.7 × 10<sup>17</sup></div>
      <p>BERT-base in pretraining is multiplied by 109.1 million for every token, and GPT-2 small by 123.7 million.</p>
      <p class="mute">Chapter 6, section 5, "Which parameters count" and "A whole pretraining run".</p>`,
    'published-counts': `<table><tr><th></th><th>The run</th><th>Tokens</th><th>Compute</th></tr><tr><td>BERT-base</td><td>One million steps on batches of 256 sequences, most of them 128 tokens long, and the last tenth of the steps at 512</td><td>About 43 billion</td><td>About 2.8 × 10<sup>19</sup></td></tr><tr><td>T5-base</td><td>524,288 steps on batches of 128 sequences of 512 input tokens</td><td>About 34 billion input tokens</td><td>About 2.4 × 10<sup>19</sup></td></tr></table>
      <p>For GPT-2 small and Qwen3-4B, the run is 20 tokens per parameter.</p>
      <p class="mute">Chapter 6, section 5, "A whole pretraining run".</p>`,
  },
});
