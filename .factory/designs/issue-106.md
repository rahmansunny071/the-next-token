# Script: What does a run cost? (#106)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch03_pretraining.md, section 6 "Counting compute". The last column gives the lines in that file.
Story: `#compute`, the eleventh story of "Pretraining".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Two operations for every weight** | | 1098 to 1100 |
| 1 | Multiply a vector of 3 numbers by a matrix of 6 weights. Each weight takes one multiplication. | opens with the picture `count-flops`, vector |  |
| 2 | The products are then added up, with about as many additions. So a matrix costs 2 operations for every weight. | adds |  |
| 3 | One operation on two decimal numbers, an add or a multiply, is called a FLOP. | flop |  |
| | **2. Every parameter, once per token** | | 1100 to 1104, 1148 to 1166 |
| 4 | Almost every parameter of a transformer sits in such a matrix, and is used exactly once per token. | opens with the picture `forward-cost`, stack |  |
| 5 | In GPT-2 small, 123.7 million parameters do arithmetic. One token, forward, costs 247 million FLOPs. | price |  |
| 6 | And 31% of that is the final linear layer, which scores the token against 50,257 vocabulary entries. | final |  |
| 7 | *Math:* To see which parameters do arithmetic, press Show the math. | door: arithmetic |  |
| | **3. Training costs three passes** | | 1106 to 1112, 1168 to 1172 |
| 8 | In training, there is the forward pass, and a backward pass that costs twice as much. | opens with the picture `three-passes`, forward |  |
| 9 | That makes three forward passes. So training costs six FLOPs, for every parameter and every token. | six |  |
| 10 | One token, in training, costs GPT-2 small 742 million FLOPs. | token |  |
| 11 | *Math:* To see the rule for a whole run, press Show the math. | door: six |  |
| | **4. From FLOPs to time** | | 1132 to 1134, 1174 to 1180 |
| 12 | An accelerator has a peak rate, and no real workload reaches it. Well-tuned large training runs reach 30% to 50% of it. | opens with the picture `peak-and-real`, peak |  |
| 13 | The rest goes to memory movement, communication between devices, data loading and waiting. | rest |  |
| 14 | The fraction achieved is called model FLOPs utilization, or MFU. | name |  |
| 15 | At 40% of 400 trillion a second, one training step of GPT-2 small, with 32 sequences of 1,024 tokens, takes 0.15 seconds. | step |  |
| 16 | *Math:* To see the seconds worked out, press Show the math. | door: step-time |  |
| | **5. The price of a whole run** | | 1182 to 1190, 1196 to 1212 |
| 17 | Take an example run of GPT-2 small, with 20 tokens per parameter. That is 2.5 billion tokens. It is not how GPT-2 was trained. | opens with the picture `whole-run`, tokens |  |
| 18 | *Guess:* How long does it take on one accelerator? |  |  |
| 19 | A little over 3 hours. | hours |  |
| 20 | Now take a model with 32 times the parameters. With the same tokens per parameter, it also trains on 32 times the tokens. | larger |  |
| 21 | So its run takes about 1,000 times the compute: 140 days on that accelerator, instead of 3 hours. | days |  |
| 22 | *Math:* To see both runs step by step, press Show the math. | door: whole-run |  |
| | **6. What the rule leaves out** | | 1116 to 1128 |
| 23 | Attention compares each token's query with the key of every earlier token. That is arithmetic with no parameters in it, so the rule misses it. | opens with the picture `attention-cost`, scores |  |
| 24 | It grows with the length of the sequence. In GPT-2 small, at 256 tokens, it adds 3% to the cost of the layers. | grows |  |
| 25 | At the full context of 1,024 tokens, it adds 11%. At a long context, it is no longer small. | full |  |
| 26 | *Math:* To see where the 11% comes from, press Show the math. | door: attention |  |
| 27 | *Say aloud:* How do you estimate the compute of a training run? *Answer:* Six, times the parameters, times the training tokens. | recap |  |
| 28 | *What this leaves open:* The model, the data and the price are known. How are all the other settings chosen? | next |  |
| | **7. Price a run yourself** | | 1106 to 1212 |
| 29 | *Math:* All the math of this story is under Show the math. | opens with the picture `price-a-run` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
The small matrix and its counts are the chapter's; the attention picture has eight tokens for the eye.
Left out: hardware FLOPs utilization, one feed-forward matrix counted on its own, and the count of one Qwen3-4B block.
