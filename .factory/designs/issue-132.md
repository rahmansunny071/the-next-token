# Script: The same block, three different sizes (#132)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch06_architecture_to_numbers.md, "The question" and section 3 "The parameters". The last column gives the lines in that file.
Story: `#count`, the third story of "Architecture to numbers".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. One block of GPT-2 small, in squares** | | 142-205 |
| 1 | A matrix of 768 by 768 holds 589,824 numbers. Take that square as the unit. | opens with the picture `block-in-squares`, unit |  |
| 2 | Attention has four matrices, for the queries, the keys, the values and the output. Each is one square. Attention is 4 squares. | attention |  |
| 3 | The feed-forward network has two matrices. Each joins a width of 768 to a width four times larger, so each is 4 squares. Together, 8. | forward |  |
| 4 | One block is 12 squares. Two thirds of it is the feed-forward network. Biases and norms add a tenth of a percent. | block |  |
| 5 | *Math:* To see the block counted one matrix at a time, press Show the math. | door: one-block |  |
| | **2. The whole of GPT-2 small** | | 207-243 |
| 6 | Twelve blocks hold 85.1 million parameters. | opens with the picture `gpt-whole`, blocks |  |
| 7 | The embedding table holds 38.6 million more: one row of 768 for each of 50,257 tokens. That is 31% of this small model. | table |  |
| 8 | The positions add 0.8 million. In all, 124 million. | rest |  |
| 9 | *Math:* To see the total to the last parameter, press Show the math. | door: gpt-total |  |
| | **3. BERT-base: the same block** | | 245-264 |
| 10 | A block of BERT is a block of GPT-2, the same number to the last digit. Its norms sit after each part and not before, and moving a norm does not change its size. | opens with the picture `bert-same-block`, block |  |
| 11 | *Guess:* BERT is 15 million parameters smaller. Where are they missing? | guess |  |
| 12 | In the vocabulary. BERT's table has 30,522 rows, and GPT-2's has 50,257. | table |  |
| 13 | *Math:* To see where every parameter of BERT is, press Show the math. | door: bert-total |  |
| | **4. T5-base: a second stack** | | 266-306 |
| 14 | An encoder block of T5 is 12 squares, like the others. | opens with the picture `t5-second-stack`, encoder |  |
| 15 | A decoder block has cross-attention as well: four more matrices. That makes 16 squares, a third larger. | decoder |  |
| 16 | 12 encoder blocks, 12 decoder blocks and one shared table make 223 million. T5 is twice BERT because it is two stacks, and a little more because of cross-attention. | whole |  |
| 17 | *Math:* To see both stacks counted, press Show the math. | door: t5-total |  |
| | **5. What hardly weighs anything** | | 352-366 |
| 18 | The blocks and the embedding table are the whole model. Everything else, positions, biases outside the blocks and final norms, is under 1%. | opens with the picture `hardly-weighs`, all |  |
| 19 | T5 spends 768 numbers on position. GPT-2 small spends 786,432. Neither changes the total much. | position |  |
| 20 | *Math:* To see the three totals side by side, press Show the math. | door: three-totals |  |
| 21 | *Say aloud:* Why does T5-base have twice the parameters of BERT-base? *Answer:* It has two stacks, and its decoder blocks have cross-attention as well. | recap |  |
| 22 | *What this leaves open:* Is a block of a current model still 12 squares? | open |  |
| | **6. Build the model yourself** | | 352-366 |
| 23 | *Math:* All the math of this story is under Show the math. | opens with the picture `count-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
The three totals in the last topic are counted from the squares and the table only, so BERT-base reads 108 million there and 110 million in the story; the caption says what is left out.
Left out: the head BERT has on top in pretraining, and the seven steps of GPT-2 small one by one (the machine tells them).
