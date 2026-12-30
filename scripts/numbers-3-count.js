// Architecture to numbers, the third story: GPT-2 small counted in squares of its width, and BERT-base and T5-base compared with it.
// Every number is from chapter 6, "The question" and section 3, "The parameters".
PLAY.add('numbers-3-count', `
# The same block, three different sizes | card: The same block, three different sizes
source: ch06_architecture_to_numbers.md, "The question" and section 3 "The parameters"

topic: One block of GPT-2 small, in squares
> picture | block-in-squares
~ unit | @matrix
Guide: A matrix of 768 by 768 holds 589,824 numbers. Take that square as the unit.
~ attention | @Attention
Guide: Attention has four matrices, for the queries, the keys, the values and the output. Each is one square. Attention is 4 squares.
~ forward | @feed-forward
Guide: The feed-forward network has two matrices. Each joins a width of 768 to a width four times larger, so each is 4 squares. Together, 8.
~ block | @block
Guide: One block is 12 squares. Two thirds of it is the feed-forward network. Biases and norms add a tenth of a percent.
door: derivation | one-block
math: To see the block counted one matrix at a time, press Show the math.
topic: The whole of GPT-2 small
> picture | gpt-whole
~ blocks | @Twelve
Guide: Twelve blocks hold 85.1 million parameters.
~ table | @table
Guide: The embedding table holds 38.6 million more: one row of 768 for each of 50,257 tokens. That is 31% of this small model.
~ rest | @positions
Guide: The positions add 0.8 million. In all, 124 million.
door: calculator | gpt-total
math: To see the total to the last parameter, press Show the math.
topic: BERT-base: the same block
> picture | bert-same-block
~ block | @BERT
Guide: A block of BERT is a block of GPT-2, the same number to the last digit. Its norms sit after each part and not before, and moving a norm does not change its size.
~ guess | @smaller
= BERT is 15 million parameters smaller. Where are they missing? | In the blocks | In the vocabulary | In the positions
~ table | @vocabulary
Guide: In the vocabulary. BERT's table has 30,522 rows, and GPT-2's has 50,257.
door: calculator | bert-total
math: To see where every parameter of BERT is, press Show the math.
topic: T5-base: a second stack
> picture | t5-second-stack
~ encoder | @encoder
Guide: An encoder block of T5 is 12 squares, like the others.
~ decoder | @decoder
Guide: A decoder block has cross-attention as well: four more matrices. That makes 16 squares, a third larger.
~ whole | @encoder
Guide: 12 encoder blocks, 12 decoder blocks and one shared table make 223 million. T5 is twice BERT because it is two stacks, and a little more because of cross-attention.
door: calculator | t5-total
math: To see both stacks counted, press Show the math.
topic: What hardly weighs anything
> picture | hardly-weighs
~ all | @blocks
Guide: The blocks and the embedding table are the whole model. Everything else, positions, biases outside the blocks and final norms, is under 1%.
~ position | @position
Guide: T5 spends 768 numbers on position. GPT-2 small spends 786,432. Neither changes the total much.
door: calculator | three-totals
math: To see the three totals side by side, press Show the math.
~ recap | @answer
say aloud: Why does T5-base have twice the parameters of BERT-base? || It has two stacks, and its decoder blocks have cross-attention as well.
~ open
leaves open: Is a block of a current model still 12 squares?
topic: Build the model yourself
> picture | count-yourself
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    'one-block': `<p>A matrix of shape <i>a</i> × <i>b</i> holds <i>a</i> × <i>b</i> numbers.</p>
      <table><tr><th>Part</th><th>Calculation</th><th>Parameters</th></tr><tr><td>Attention</td><td>4 × 589,824, plus 3,072 of bias</td><td>2,362,368</td></tr><tr><td>Feed-forward</td><td>2 × 768 × 3,072, plus 3,840 of bias</td><td>4,722,432</td></tr><tr><td>Two norms</td><td>2 × 1,536</td><td>3,072</td></tr><tr><td><b>One block</b></td><td></td><td><b>7,087,872</b></td></tr></table>
      <p>The matrices of attention are square because the 12 heads of 64 are stored side by side:</p>
      <div class="math">768 × (12 × 64) = 768 × 768 = 589,824</div>
      <p>In units of <i>d</i><sub>model</sub><sup>2</sup> the matrices are 4 + 8 = 12. The biases and norms add 9,984 numbers.</p>
      <p class="mute">Chapter 6, section 3, "GPT-2 small, as the reference".</p>`,
    'gpt-total': `<table><tr><th>Part</th><th>Calculation</th><th>Parameters</th></tr><tr><td>12 blocks</td><td>12 × 7,087,872</td><td>85,054,464</td></tr><tr><td>Token embedding table</td><td>50,257 × 768</td><td>38,597,376</td></tr><tr><td>Position vectors</td><td>1,024 × 768</td><td>786,432</td></tr><tr><td>Final norm</td><td></td><td>1,536</td></tr><tr><td><b>Total</b></td><td></td><td><b>124,439,808</b></td></tr></table>
      <p>The output layer is the same table, so it adds nothing.</p>
      <p class="mute">Chapter 6, section 3, "GPT-2 small, as the reference".</p>`,
    'bert-total': `<table><tr><th>Part</th><th>Calculation</th><th>Parameters</th></tr><tr><td>12 blocks</td><td>12 × 7,087,872</td><td>85,054,464</td></tr><tr><td>Token embedding table</td><td>30,522 × 768</td><td>23,440,896</td></tr><tr><td>Position vectors</td><td>512 × 768</td><td>393,216</td></tr><tr><td>Segment vectors, which mark "first sentence" and "second sentence"</td><td>2 × 768</td><td>1,536</td></tr><tr><td>Norm on the embeddings</td><td></td><td>1,536</td></tr><tr><td>Pooler: one layer on the first token's vector, used for classification</td><td>589,824 + 768</td><td>590,592</td></tr><tr><td><b>Total</b></td><td></td><td><b>109,482,240</b></td></tr></table>
      <p>The smaller vocabulary is 15.2 million fewer numbers. Half as many position vectors, and the pooler, nearly cancel.</p>
      <p class="mute">Chapter 6, section 3, "BERT-base".</p>`,
    't5-total': `<table><tr><th>Part</th><th>Encoder block</th><th>Decoder block</th></tr><tr><td>Self-attention</td><td>2,359,296</td><td>2,359,296</td></tr><tr><td>Cross-attention</td><td></td><td>2,359,296</td></tr><tr><td>Feed-forward</td><td>4,718,592</td><td>4,718,592</td></tr><tr><td>Norms</td><td>1,536</td><td>2,304</td></tr><tr><td><b>One block</b></td><td><b>7,079,424</b></td><td><b>9,439,488</b></td></tr><tr><td>12 blocks</td><td>84,953,088</td><td>113,273,856</td></tr></table>
      <p>With the shared embedding table, 32,128 × 768 = 24,674,304, the position biases and the final norms, the total is <b>222,903,552</b>. T5 has no bias terms, and its norm has a scale and no shift.</p>
      <p class="mute">Chapter 6, section 3, "T5-base".</p>`,
    'three-totals': `<table><tr><th></th><th>BERT-base</th><th>T5-base</th><th>GPT-2 small</th></tr><tr><td>One block, in units of <i>d</i><sub>model</sub><sup>2</sup></td><td>12</td><td>12 and 16</td><td>12</td></tr><tr><td>All blocks</td><td>85.1 million</td><td>198.2 million</td><td>85.1 million</td></tr><tr><td>Embedding table</td><td>23.4 million</td><td>24.7 million</td><td>38.6 million</td></tr><tr><td>Share in the embedding table</td><td>21%</td><td>11%</td><td>31%</td></tr><tr><td>Everything else</td><td>1.0 million</td><td>0.002 million</td><td>0.8 million</td></tr><tr><td><b>Total</b></td><td><b>109.5 million</b></td><td><b>222.9 million</b></td><td><b>124.4 million</b></td></tr></table>
      <p class="mute">Chapter 6, section 3, "The five side by side".</p>`,
  },
});
