// Inference, the sixteenth story: attention in tiles, with two running totals. Chapter 7, section 10.
PLAY.add('infer-16-tiles', `
# Never write the table | card: FlashAttention
source: ch07_inference.md, section 10 "The arithmetic, worked end to end"

topic: A table for every head
> picture | fl-table
~ pair | @every
Guide: In prefill, every token of the prompt is compared with every other. The scores form a table: a row for each query, a column for each key.
~ big | @8,000
Guide: For 8,000 tokens that is 64 million scores, for each head.
~ layer | @Qwen3-4B
Guide: In Qwen3-4B, one layer's table takes 4.1 gigabytes. A prompt twice as long needs four times as much.
door: calculator | table
math: To see how the table grows, press Show the math.
topic: Four trips
> picture | fl-trips
~ small | @table
Guide: Such a table does not fit beside the arithmetic units. So the simple way sends it out to memory.
~ out | @back
Guide: The scores go out, and come back for the softmax. The weights go out, and come back to meet the values.
~ half | @nobody
Guide: The chip spends as long moving the table as computing it. And nobody needs the table. Only the result is used.
door: calculator | trips
math: To see the four trips in numbers, press Show the math.
topic: Tiles
> picture | fl-tiles
~ cut | @the
Guide: FlashAttention cuts the table into tiles that are small enough to stay on the chip.
~ use | @compute
Guide: For each tile: compute the scores, use them at once, and throw them away.
~ need | @The
= The softmax divides by the total of the whole row. Must the whole row be kept? | Yes | No
~ no | @No
Guide: No. The division can wait until the very end.
topic: Two running totals
> picture | fl-totals
~ four | @query
Guide: Take one query and four earlier tokens. Two totals are kept: one of the weights so far, and one of the weights times the values.
~ one | @first
Guide: The first tile adds two tokens to both totals, and its scores are thrown away.
~ two | @second
Guide: The second tile adds the other two.
~ end | @Now
Guide: Now divide one total by the other. The result is 30.8, exactly what the whole row gives.
door: derivation | totals
math: To follow the two totals, press Show the math.
topic: What it does not do
> picture | fl-not
~ square | @pair
Guide: Every pair of tokens is still compared. So the arithmetic is the same, and only the moving is saved: 1.2 gigabytes, and not 16.4.
~ cache | @cache
Guide: The KV cache is as large as before.
~ row | @decode
Guide: And it hardly helps decode. One new token has one row of scores, and that fits on the chip already.
~ train | @matters
Guide: It matters in the prefill of long prompts, and even more in training.
~ recap | @Is
say aloud: Is FlashAttention an approximation? || No. It adds up the same sums in a different order, and divides at the end. The answer is the same.
~ open
leaves open: The table is gone, and the answer is the same. What else could a model leave out?
door: calculator | saved
math: To see what is saved, press Show the math.
topic: Run the tiles yourself
> picture | fl-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    table: `<p>Qwen3-4B has 32 query heads, at 2 bytes a score.</p>
      <table><tr><th>Prompt</th><th>Score table, one layer</th></tr><tr><td>1,000 tokens</td><td>0.06 GB</td></tr><tr><td>8,000 tokens</td><td>4.1 GB</td></tr><tr><td>32,000 tokens</td><td>66 GB</td></tr></table>
      <p>The table grows with the square of the prompt.</p>
      <p class="mute">Chapter 7, section 10, "FlashAttention".</p>`,
    trips: `<ol><li>Compute the scores, and write the table out.</li><li>Read it back, apply the softmax, and write the weights out.</li><li>Read the weights back, and multiply them by the values.</li></ol>
      <p>That is 4 trips of 4.1 GB, 16.4 GB for one layer. At 3 TB/s the trips take 5.5 ms, and the comparisons themselves take 5.2 ms.</p>
      <p class="mute">Chapter 7, section 10, "FlashAttention".</p>`,
    totals: `<p>Scores 2, 1, 0 and 3, and values 10, 20, 30 and 40. For each query, keep the total of <i>e</i><sup>score</sup>, and the total of <i>e</i><sup>score</sup> × value.</p>
      <p>After tile 1:</p><div class="math">7.39 + 2.72 = 10.11 &nbsp;&nbsp; 7.39 × 10 + 2.72 × 20 = 128.3</div>
      <p>After tile 2:</p><div class="math">10.11 + 1.00 + 20.09 = 31.19 &nbsp;&nbsp; 128.3 + 1.00 × 30 + 20.09 × 40 = 961.7</div>
      <p>At the end:</p><div class="math">961.7 / 31.19 = 30.8</div>
      <p>With all four at once, the weights are 0.237, 0.087, 0.032 and 0.644, and the weighted sum is also 30.8.</p>
      <p class="mute">Chapter 7, section 10, "FlashAttention". The totals come from unrounded numbers.</p>`,
    saved: `<p>One layer, 8,000 tokens, all 32 heads:</p>
      <table><tr><th></th><th>Simple way</th><th>Tiles of 1,000 × 1,000</th></tr><tr><td>Comparisons per head</td><td>64 million</td><td>64 million</td></tr><tr><td>Held in main memory for it</td><td>4.1 GB</td><td>Nothing extra</td></tr><tr><td>Bytes moved</td><td>16.4 GB</td><td>About 1.2 GB</td></tr><tr><td>Time to move them</td><td>5.5 ms</td><td>0.4 ms</td></tr></table>
      <p>These are estimates from the bytes, not measurements.</p>
      <p class="mute">Chapter 7, section 10, "FlashAttention".</p>`,
  },
});
