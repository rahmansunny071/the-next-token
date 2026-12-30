# Script: Which parameters do the work (#135)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch06_architecture_to_numbers.md, section 5 "The compute". The last column gives the lines in that file.
Story: `#work`, the sixth story of "Architecture to numbers".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. A parameter counts when it is multiplied** | | 426-440 |
| 1 | Each parameter costs 2 FLOPs per token in the forward pass. But it counts only if a token's vector is multiplied by it. | opens with the picture `lookup-or-multiply`, rule |  |
| 2 | At the input, the embedding table is only looked up. One row is read, and that is no arithmetic. | lookup |  |
| 3 | At the output layer, the same table is multiplied: every row, for every token that needs scores. | output |  |
| 4 | *Math:* To see which parts count in each model, press Show the math. | door: which-count |  |
| | **2. BERT leaves out the output layer** | | 428-440 |
| 5 | *Guess:* BERT and GPT-2 small have the same blocks. Which costs less per token? | opens with the picture `no-output-layer`, guess |  |
| 6 | BERT, classifying. It never multiplies by the vocabulary table. | bert |  |
| 7 | GPT-2 small does, at every position. The output layer is 31% of its forward pass. | gpt |  |
| 8 | *Math:* To see both counts, press Show the math. | door: bert-or-gpt |  |
| | **3. T5: the price depends on the side** | | 434-460 |
| 9 | In T5, a token in the encoder is multiplied by 85 million parameters, and a token in the decoder by 137.9 million. | opens with the picture `two-prices`, prices |  |
| 10 | Usually it reads 512 tokens and writes 128. The decoder is the larger stack, and does 29% of the work. | share |  |
| 11 | Turn it the other way, 128 in and 512 out. The same 640 tokens now cost a third more. | swap |  |
| 12 | *Math:* To see the sum for both, press Show the math. | door: t5-worked |  |
| | **4. The part with no parameters** | | 462-471 |
| 13 | The attention scores and the weighted sum cost arithmetic that no parameter count sees. | opens with the picture `no-parameters`, scores |  |
| 14 | For GPT-2 small, at 1,024 tokens, it adds 11% to the cost of the blocks. | share |  |
| 15 | BERT pays the same 11% at half the length. It has no causal mask, so each token attends to twice as many others. | both |  |
| 16 | *Math:* To see the share for all five models, press Show the math. | door: attention-share |  |
| | **5. One sequence through each model** | | 442-452 |
| 17 | A training step on one sequence takes the three small models a few thousandths of a second, on an accelerator that does 160 trillion useful FLOPs a second. | opens with the picture `one-sequence-each`, small |  |
| 18 | Llama 3.2 1B takes 0.09 seconds for 2,048 tokens. Qwen3-4B takes 1.2 seconds for 8,192. | large |  |
| 19 | *Math:* To see every step of that, press Show the math. | door: sequence-times |  |
| 20 | *Say aloud:* Why does BERT cost less per token than GPT-2 small when it classifies? *Answer:* It has no output layer to multiply by. | recap |  |
| 21 | *What this leaves open:* Every token that passes through is paid for. How many of them teach the model anything? | open |  |
| | **6. Move the tokens yourself** | | 454-460 |
| 22 | *Math:* All the math of this story is under Show the math. | opens with the picture `sides-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: the cost of T5 when it writes without reading, which the viewer can set at the end but the chapter does not count; the rest of the attention arithmetic, which pretraining tells.
