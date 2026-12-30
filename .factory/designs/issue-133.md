# Script: What the newer block is made of (#133)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch06_architecture_to_numbers.md, "The question" and section 3 "The parameters". The last column gives the lines in that file.
Story: `#newer-block`, the fourth story of "Architecture to numbers".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. The rule of thumb: 12 squares a block** | | 207, 364 |
| 1 | Four squares of attention and eight of feed-forward: the rule of thumb says 12 squares for every block. | opens with the picture `rule-of-twelve`, rule |  |
| 2 | For GPT-2 small and BERT-base the rule gives 84.9 million, and the blocks hold 85.1 million. It is right to a quarter of a percent. | right |  |
| 3 | *Math:* To see the rule, press Show the math. | door: rule-of-twelve |  |
| | **2. Llama's attention: fewer keys and values** | | 308-331 |
| 4 | Llama 3.2 1B is 2,048 wide, so its square is larger. What counts here is how many squares a block has. | opens with the picture `shared-keys-values`, width |  |
| 5 | Its 32 query heads share 8 sets of keys and values. The key matrix and the value matrix are a quarter of the size. | share |  |
| 6 | So attention goes from 4 squares to 2.5. | sum |  |
| 7 | *Math:* To see where 2.5 comes from, press Show the math. | door: llama-attention |  |
| | **3. Llama's feed-forward: a third matrix** | | 308-331 |
| 8 | *Guess:* Attention shrank. Is the whole block smaller? | opens with the picture `third-matrix`, guess |  |
| 9 | No. The gated feed-forward network has three matrices where there were two. It goes from 8 squares to 12. | third |  |
| 10 | The block grew to 14.5 squares, and it grew in the feed-forward network. | grew |  |
| 11 | *Math:* To see the whole of Llama counted, press Show the math. | door: llama-block |  |
| | **4. Qwen3-4B: queries wider than the model** | | 333-350 |
| 12 | Qwen3-4B shares its keys and values too. But its queries are wider than the model: 32 heads of 128 make 4,096 numbers, on a width of 2,560. | opens with the picture `wider-queries`, wide |  |
| 13 | So its attention is back at 4 squares. The feed-forward network is 11.4, and the block is 15.4. | sum |  |
| 14 | *Math:* To see the whole of Qwen counted, press Show the math. | door: qwen-block |  |
| | **5. The rule on a current model** | | 364-366 |
| 15 | The blocks of Llama hold 973 million parameters. The rule of 12 squares is 17% too low. | opens with the picture `rule-too-low`, llama |  |
| 16 | For Qwen it is 22% too low. | qwen |  |
| 17 | For a current decoder, use 15 in place of 12. | fifteen |  |
| 18 | *Math:* To see the rule checked on all five models, press Show the math. | door: rule-checked |  |
| 19 | *Say aloud:* What made the newer block larger? *Answer:* A third matrix in the feed-forward network. | recap |  |
| 20 | *What this leaves open:* The sizes are counted. Which of the models fit on a laptop, and which only to run? | open |  |
| | **6. Change the block yourself** | | 308-350 |
| 21 | *Math:* All the math of this story is under Show the math. | opens with the picture `block-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: why models share keys and values, and what a gated network does, which the machine tells; the rule on T5 is only under "Show the math", because the story before tells its two stacks.
