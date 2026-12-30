// Architecture to numbers, the fourth story: the block of Llama 3.2 1B and Qwen3-4B, and the rule of thumb checked.
// Every number is from chapter 6, "The question" and section 3, "The parameters".
PLAY.add('numbers-4-newer', `
# What the newer block is made of | card: What the newer block is made of
source: ch06_architecture_to_numbers.md, "The question" and section 3 "The parameters"

topic: The rule of thumb: 12 squares a block
> picture | rule-of-twelve
~ rule | @squares
Guide: Four squares of attention and eight of feed-forward: the rule of thumb says 12 squares for every block.
~ right | @GPT-2
Guide: For GPT-2 small and BERT-base the rule gives 84.9 million, and the blocks hold 85.1 million. It is right to a quarter of a percent.
door: calculator | rule-of-twelve
math: To see the rule, press Show the math.
topic: Llama's attention: fewer keys and values
> picture | shared-keys-values
~ width | @3.2
Guide: Llama 3.2 1B is 2,048 wide, so its square is larger. What counts here is how many squares a block has.
~ share | @query
Guide: Its 32 query heads share 8 sets of keys and values. The key matrix and the value matrix are a quarter of the size.
~ sum | @squares
Guide: So attention goes from 4 squares to 2.5.
door: derivation | llama-attention
math: To see where 2.5 comes from, press Show the math.
topic: Llama's feed-forward: a third matrix
> picture | third-matrix
~ guess | @Attention
= Attention shrank. Is the whole block smaller? | Yes | No
~ third | @network
Guide: No. The gated feed-forward network has three matrices where there were two. It goes from 8 squares to 12.
~ grew | @block
Guide: The block grew to 14.5 squares, and it grew in the feed-forward network.
door: calculator | llama-block
math: To see the whole of Llama counted, press Show the math.
topic: Qwen3-4B: queries wider than the model
> picture | wider-queries
~ wide | @keys
Guide: Qwen3-4B shares its keys and values too. But its queries are wider than the model: 32 heads of 128 make 4,096 numbers, on a width of 2,560.
~ sum | @attention
Guide: So its attention is back at 4 squares. The feed-forward network is 11.4, and the block is 15.4.
door: calculator | qwen-block
math: To see the whole of Qwen counted, press Show the math.
topic: The rule on a current model
> picture | rule-too-low
~ llama | @blocks
Guide: The blocks of Llama hold 973 million parameters. The rule of 12 squares is 17% too low.
~ qwen | @Qwen
Guide: For Qwen it is 22% too low.
~ fifteen | @current
Guide: For a current decoder, use 15 in place of 12.
door: calculator | rule-checked
math: To see the rule checked on all five models, press Show the math.
~ recap | @answer
say aloud: What made the newer block larger? || A third matrix in the feed-forward network.
~ open
leaves open: The sizes are counted. Which of the models fit on a laptop, and which only to run?
topic: Change the block yourself
> picture | block-yourself
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    'rule-of-twelve': `<p>The blocks hold about</p><div class="math">12 × <i>d</i><sub>model</sub><sup>2</sup> × <i>L</i></div>
      <p>For a width of 768 and 12 blocks: 12 × 589,824 × 12 = 84.9 million. The biases and norms make the rest of the 85.1 million.</p>
      <p>For T5 the rule is applied to each stack, 12 for the encoder and 16 for the decoder:</p>
      <div class="math">(12 + 16) × 589,824 × 12 = 198.2 million</div>
      <p class="mute">Chapter 6, section 3, "The five side by side".</p>`,
    'llama-attention': `<p>The unit is <i>d</i><sub>model</sub><sup>2</sup> = 2,048<sup>2</sup> = 4,194,304.</p>
      <table><tr><th>Matrix</th><th>Shape</th><th>In units</th></tr><tr><td>Queries</td><td>2,048 × 2,048</td><td>1</td></tr><tr><td>Keys</td><td>2,048 × 512</td><td>0.25</td></tr><tr><td>Values</td><td>2,048 × 512</td><td>0.25</td></tr><tr><td>Output</td><td>2,048 × 2,048</td><td>1</td></tr></table>
      <div class="math">1 + 0.25 + 0.25 + 1 = 2.5</div>
      <p class="mute">Chapter 6, section 3, "Llama 3.2 1B".</p>`,
    'llama-block': `<table><tr><th>Part</th><th>Calculation</th><th>Parameters</th></tr><tr><td>Attention</td><td>2 × 4,194,304 + 2 × 1,048,576</td><td>10,485,760</td></tr><tr><td>Feed-forward</td><td>3 × 2,048 × 8,192</td><td>50,331,648</td></tr><tr><td>Two norms</td><td>2 × 2,048</td><td>4,096</td></tr><tr><td><b>One block</b></td><td></td><td><b>60,821,504</b></td></tr><tr><td>16 blocks</td><td>16 × 60,821,504</td><td>973,144,064</td></tr><tr><td>Embedding table</td><td>128,256 × 2,048</td><td>262,668,288</td></tr><tr><td>Final norm</td><td></td><td>2,048</td></tr><tr><td><b>Total</b></td><td></td><td><b>1,235,814,400</b></td></tr></table>
      <p>The embedding table is 21% of this model: a large vocabulary on a narrow model.</p>
      <p class="mute">Chapter 6, section 3, "Llama 3.2 1B".</p>`,
    'qwen-block': `<p>The unit is <i>d</i><sub>model</sub><sup>2</sup> = 2,560<sup>2</sup> = 6,553,600.</p>
      <table><tr><th>Part</th><th>Calculation</th><th>Parameters</th></tr><tr><td>Attention: queries and output at 2,560 × 4,096, keys and values at 2,560 × 1,024</td><td>2 × 10,485,760 + 2 × 2,621,440</td><td>26,214,400</td></tr><tr><td>Feed-forward</td><td>3 × 2,560 × 9,728</td><td>74,711,040</td></tr><tr><td>Norms, with one each on the queries and keys</td><td>2 × 2,560 + 2 × 128</td><td>5,376</td></tr><tr><td><b>One block</b></td><td></td><td><b>100,930,816</b></td></tr><tr><td>36 blocks</td><td>36 × 100,930,816</td><td>3,633,509,376</td></tr><tr><td>Embedding table</td><td>151,936 × 2,560</td><td>388,956,160</td></tr><tr><td>Final norm</td><td></td><td>2,560</td></tr><tr><td><b>Total</b></td><td></td><td><b>4,022,468,096</b></td></tr></table>
      <p>The feed-forward width is 3.8 times the model's width.</p>
      <p class="mute">Chapter 6, section 3, "Qwen3-4B".</p>`,
    'rule-checked': `<table><tr><th></th><th>Units a block</th><th>The rule with 12</th><th>The blocks</th></tr><tr><td>BERT-base and GPT-2 small</td><td>12</td><td>84.9 million</td><td>85.1 million</td></tr><tr><td>T5-base</td><td>12 and 16</td><td>198.2 million, with 16 for the decoder</td><td>198.2 million</td></tr><tr><td>Llama 3.2 1B</td><td>14.5</td><td>805 million</td><td>973 million</td></tr><tr><td>Qwen3-4B</td><td>15.4</td><td>2.83 billion</td><td>3.63 billion</td></tr></table>
      <p class="mute">Chapter 6, section 3, "The five side by side".</p>`,
  },
});
