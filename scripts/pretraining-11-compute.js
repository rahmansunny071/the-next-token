// Pretraining, the eleventh story: how many operations a run takes, and what that is in hours.
// Every number is from chapter 3, section 6, "Counting compute".
PLAY.add('pretraining-11-compute', `
# What does a run cost? | card: Counting compute
source: ch03_pretraining.md, section 6 "Counting compute"

topic: Two operations for every weight
> picture | count-flops
~ vector | @vector
Guide: Multiply a vector of 3 numbers by a matrix of 6 weights. Each weight takes one multiplication.
~ adds | @additions
Guide: The products are then added up, with about as many additions. So a matrix costs 2 operations for every weight.
~ flop | @FLOP
Guide: One operation on two decimal numbers, an add or a multiply, is called a FLOP.
topic: Every parameter, once per token
> picture | forward-cost
~ stack | @matrix
Guide: Almost every parameter of a transformer sits in such a matrix, and is used exactly once per token.
~ price | @247
Guide: In GPT-2 small, 123.7 million parameters do arithmetic. One token, forward, costs 247 million FLOPs.
~ final | @that
Guide: And 31% of that is the final linear layer, which scores the token against 50,257 vocabulary entries.
door: calculator | arithmetic
math: To see which parameters do arithmetic, press Show the math.
topic: Training costs three passes
> picture | three-passes
~ forward | @training
Guide: In training, there is the forward pass, and a backward pass that costs twice as much.
~ six | @six
Guide: That makes three forward passes. So training costs six FLOPs, for every parameter and every token.
~ token | @742
Guide: One token, in training, costs GPT-2 small 742 million FLOPs.
door: formula | six
math: To see the rule for a whole run, press Show the math.
topic: From FLOPs to time
> picture | peak-and-real
~ peak | @peak
Guide: An accelerator has a peak rate, and no real workload reaches it. Well-tuned large training runs reach 30% to 50% of it.
~ rest | @rest
Guide: The rest goes to memory movement, communication between devices, data loading and waiting.
~ name | @utilization
Guide: The fraction achieved is called model FLOPs utilization, or MFU.
~ step | @trillion
Guide: At 40% of 400 trillion a second, one training step of GPT-2 small, with 32 sequences of 1,024 tokens, takes 0.15 seconds.
door: calculator | step-time
math: To see the seconds worked out, press Show the math.
topic: The price of a whole run
> picture | whole-run
~ tokens | @example
Guide: Take an example run of GPT-2 small, with 20 tokens per parameter. That is 2.5 billion tokens. It is not how GPT-2 was trained.
= How long does it take on one accelerator? | about 3 hours | about 3 weeks
~ hours | @3
Guide: A little over 3 hours.
~ larger | @32
Guide: Now take a model with 32 times the parameters. With the same tokens per parameter, it also trains on 32 times the tokens.
~ days | @140
Guide: So its run takes about 1,000 times the compute: 140 days on that accelerator, instead of 3 hours.
door: calculator | whole-run
math: To see both runs step by step, press Show the math.
topic: What the rule leaves out
> picture | attention-cost
~ scores | @query
Guide: Attention compares each token's query with the key of every earlier token. That is arithmetic with no parameters in it, so the rule misses it.
~ grows | @grows
Guide: It grows with the length of the sequence. In GPT-2 small, at 256 tokens, it adds 3% to the cost of the layers.
~ full | @1,024
Guide: At the full context of 1,024 tokens, it adds 11%. At a long context, it is no longer small.
door: derivation | attention
math: To see where the 11% comes from, press Show the math.
~ recap | @answer
say aloud: How do you estimate the compute of a training run? || Six, times the parameters, times the training tokens.
~ next
leaves open: The model, the data and the price are known. How are all the other settings chosen?
topic: Price a run yourself
> picture | price-a-run
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    arithmetic: `<p>A 3 × 2 matrix has 6 weights. Its 2 outputs are each 3 products added together: 6 multiplications and 4 additions, about 12 operations.</p>
      <p>A parameter of GPT-2 small counts only if it is multiplied once per token:</p>
      <table><tr><th>Part</th><th>Parameters</th><th>Multiplied, per token?</th></tr><tr><td>12 layers</td><td>85,054,464</td><td>Yes</td></tr><tr><td>Embedding table, on the way in</td><td>38,597,376</td><td>No, a lookup reads one row</td></tr><tr><td>The same table, as the final linear layer</td><td>shared</td><td>Yes</td></tr><tr><td>Position vectors</td><td>786,432</td><td>No, a lookup</td></tr></table>
      <div class="math"><i>N</i> = 85,054,464 + 38,597,376 = 123.7 million</div>
      <div class="math">2 × 123.7 million = 247 million FLOPs</div>
      <p>Of that, the 12 layers are 170 million and the final linear layer is 77 million, which is 31%.</p>
      <p class="mute">Chapter 3, section 6, "The rule applied: GPT-2 small, then Qwen3-4B".</p>`,
    six: `<p>The forward pass costs 2 FLOPs per parameter per token, and the backward pass twice that:</p>
      <div class="math">2<i>N</i> + 4<i>N</i> = 6<i>N</i></div>
      <p>With <i>D</i> training tokens, the compute of a run is</p>
      <div class="math"><i>C</i> ≈ 6 <i>N</i> <i>D</i></div>
      <p>For one token of GPT-2 small: 6 × 123.7 million = 742 million FLOPs.</p>
      <p class="mute">Chapter 3, section 6, "Two FLOPs per parameter per token".</p>`,
    'step-time': `<p>A batch of 32 sequences of 1,024 tokens is 32,768 tokens:</p>
      <div class="math">32,768 × 742 × 10<sup>6</sup> = 2.4 × 10<sup>13</sup> FLOPs</div>
      <p>An accelerator with a peak of 4 × 10<sup>14</sup> FLOPs per second, at 40% MFU, delivers 1.6 × 10<sup>14</sup> useful ones:</p>
      <div class="math"><span class="frac"><span>2.4 × 10<sup>13</sup></span><span>1.6 × 10<sup>14</sup></span></span> = 0.15 seconds</div>
      <p>The same count for the Chinchilla model, with 70 × 10<sup>9</sup> parameters and 1.4 × 10<sup>12</sup> tokens, gives 5.9 × 10<sup>23</sup> FLOPs: around six weeks on a thousand accelerators.</p>
      <p class="mute">Chapter 3, section 6, "From FLOPs to time and money".</p>`,
    'whole-run': `<table><tr><th>Step</th><th>GPT-2 small</th><th>Qwen3-4B</th></tr><tr><td>Parameters that do arithmetic</td><td>123.7 million</td><td>4.02 billion</td></tr><tr><td>One token, forward</td><td>247 million FLOPs</td><td>8.0 billion FLOPs</td></tr><tr><td>One token, in training</td><td>742 million FLOPs</td><td>24 billion FLOPs</td></tr><tr><td>Tokens, at 20 per parameter</td><td>2.5 billion</td><td>80 billion</td></tr><tr><td>The run</td><td>1.8 × 10<sup>18</sup> FLOPs</td><td>1.9 × 10<sup>21</sup> FLOPs</td></tr><tr><td>Time on one accelerator</td><td>3 hours</td><td>140 days</td></tr></table>
      <p>For GPT-2 small, 1.8 × 10<sup>18</sup> divided by 1.6 × 10<sup>14</sup> per second is 11,500 seconds, a little over 3 hours.</p>
      <div class="math">32 × 32 ≈ 1,000</div>
      <p class="mute">Chapter 3, section 6, "The rule applied: GPT-2 small, then Qwen3-4B".</p>`,
    attention: `<p>In a sequence of <i>n</i> tokens, a token has on average <i>n</i>/2 earlier ones. The scores cost <i>d</i><sub>model</sub> <i>n</i> FLOPs per layer, and the weighted sum of the values costs another <i>d</i><sub>model</sub> <i>n</i>. The parameters of one layer cost 24 <i>d</i><sub>model</sub><sup>2</sup>. So the extra is</p>
      <div class="math"><span class="frac"><span>2 <i>d</i><sub>model</sub> <i>n</i></span><span>24 <i>d</i><sub>model</sub><sup>2</sup></span></span> = <span class="frac"><span><i>n</i></span><span>12 <i>d</i><sub>model</sub></span></span></div>
      <p>In GPT-2 small, with <i>d</i><sub>model</sub> = 768, that is <i>n</i>/9,216:</p>
      <table><tr><th>Tokens</th><th>Extra in the layers</th></tr><tr><td>256</td><td>3%</td></tr><tr><td>1,024</td><td>11%</td></tr></table>
      <p>In Qwen3-4B it adds 33% at 8,192 tokens, and 133% at 32,768 tokens.</p>
      <p class="mute">Chapter 3, section 6, "The attention term".</p>`,
  },
});
