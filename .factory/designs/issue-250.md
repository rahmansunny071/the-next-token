# Script: Never write the table (#250)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch07_inference.md, section 10 "The arithmetic, worked end to end". The last column gives the lines in that file.
Story: `#tiles`, in "Inference", after "Guess first, then check".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. A table for every head** | | 1268 to 1325 |
| 1 | In prefill, every token of the prompt is compared with every other. The scores form a table: a row for each query, a column for each key. | opens with the picture `fl-table`, pair |  |
| 2 | For 8,000 tokens that is 64 million scores, for each head. | big |  |
| 3 | In Qwen3-4B, one layer's table takes 4.1 gigabytes. A prompt twice as long needs four times as much. | layer |  |
| 4 | *Math:* To see how the table grows, press Show the math. | door: table |  |
| | **2. Four trips** | | 1268 to 1325 |
| 5 | Such a table does not fit beside the arithmetic units. So the simple way sends it out to memory. | opens with the picture `fl-trips`, small |  |
| 6 | The scores go out, and come back for the softmax. The weights go out, and come back to meet the values. | out |  |
| 7 | The chip spends as long moving the table as computing it. And nobody needs the table. Only the result is used. | half |  |
| 8 | *Math:* To see the four trips in numbers, press Show the math. | door: trips |  |
| | **3. Tiles** | | 1268 to 1325 |
| 9 | FlashAttention cuts the table into tiles that are small enough to stay on the chip. | opens with the picture `fl-tiles`, cut |  |
| 10 | For each tile: compute the scores, use them at once, and throw them away. | use |  |
| 11 | *Guess:* The softmax divides by the total of the whole row. Must the whole row be kept? | need |  |
| 12 | No. The division can wait until the very end. | no |  |
| | **4. Two running totals** | | 1268 to 1325 |
| 13 | Take one query and four earlier tokens. Two totals are kept: one of the weights so far, and one of the weights times the values. | opens with the picture `fl-totals`, four |  |
| 14 | The first tile adds two tokens to both totals, and its scores are thrown away. | one |  |
| 15 | The second tile adds the other two. | two |  |
| 16 | Now divide one total by the other. The result is 30.8, exactly what the whole row gives. | end |  |
| 17 | *Math:* To follow the two totals, press Show the math. | door: totals |  |
| | **5. What it does not do** | | 1268 to 1325 |
| 18 | Every pair of tokens is still compared. So the arithmetic is the same, and only the moving is saved: 1.2 gigabytes, and not 16.4. | opens with the picture `fl-not`, square |  |
| 19 | The KV cache is as large as before. | cache |  |
| 20 | And it hardly helps decode. One new token has one row of scores, and that fits on the chip already. | row |  |
| 21 | It matters in the prefill of long prompts, and even more in training. | train |  |
| 22 | *Say aloud:* Is FlashAttention an approximation? *Answer:* No. It adds up the same sums in a different order, and divides at the end. The answer is the same. | recap |  |
| 23 | *What this leaves open:* The table is gone, and the answer is the same. What else could a model leave out? | open |  |
| 24 | *Math:* To see what is saved, press Show the math. | door: saved |  |
| | **6. Run the tiles yourself** | | 1268 to 1325 |
| 25 | *Math:* The math of this story is under Show the math. | opens with the picture `fl-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
The byte counts of the four trips are in the math panel.
