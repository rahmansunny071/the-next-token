# Script: What reaches the draw (#33)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch07_inference.md, section 8 "Sampling". The last column gives the lines in that file.
Story: `#sampler`, in "Inference", after "Four bits, in practice".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Temperature** | | 1023 to 1040 |
| 1 | The model has given its next token four choices: 64%, 24%, 9% and 3%. | opens with the picture `sa-heat`, bars |  |
| 2 | Before the draw, these can be reshaped. A low temperature makes the top token stronger: at one half, it has 87%. | cold |  |
| 3 | A high temperature makes them more alike: at two, the top token has 46%, and the last one gets 10%. | hot |  |
| 4 | The order never changes. Only the distances do. | order |  |
| 5 | Temperature zero means to take the top token, every time. | zero |  |
| 6 | *Math:* To see how temperature enters the formula, press Show the math. | door: temperature |  |
| | **2. The long tail** | | 1041 to 1067 |
| 7 | A real vocabulary has tens of thousands of tokens that are each almost impossible. Together, they are not. | opens with the picture `sa-tail`, many |  |
| 8 | Draw from that tail once in a long answer, and the text goes wrong from there. | once |  |
| | **3. Top-k** | | 1041 to 1067 |
| 9 | Top-k keeps the k most probable tokens, and the others get exactly zero. | opens with the picture `sa-topk`, keep |  |
| 10 | With two kept, their share grows until it is everything again: 73% and 27%. | grow |  |
| 11 | But k is fixed. After: The capital of France is, there is one sensible token. After: My favourite food is, there are hundreds. | fixed |  |
| 12 | *Math:* To see the share worked out, press Show the math. | door: topk |  |
| | **4. Top-p** | | 1041 to 1067 |
| 13 | Top-p adapts. It goes down the list, and adds up the probabilities. | opens with the picture `sa-topp`, add |  |
| 14 | It keeps a token as long as the ones before it add up to less than, say, 90%. | stop |  |
| 15 | *Guess:* Our tokens have 64%, 24%, 9% and 3%. How many are kept? | three |  |
| 16 | Three. Before the third there is 88%, which is still less. The fourth is dropped. | kept |  |
| 17 | *Math:* To see what comes before each token, press Show the math. | door: topp |  |
| | **5. The draw** | | 1041 to 1067 |
| 18 | One of the kept tokens is now picked, at random, in proportion to its probability. | opens with the picture `sa-draw`, line |  |
| 19 | With top-k and two tokens, a random number of 0.80 picks the second. | pick |  |
| 20 | So the same prompt can continue differently each time. Top-k and top-p only decide who may take part. | again |  |
| | **6. The order matters** | | 1088 to 1105 |
| 21 | The order is fixed: temperature first, then top-k, then top-p, then the draw. | opens with the picture `sa-order`, first |  |
| 22 | Take a top-p of 80%. At temperature one, two tokens are kept. | two |  |
| 23 | At temperature two the list is flatter, and a third one gets in. | hot |  |
| 24 | For code, the temperature is usually low, up to 0.3. For conversation it is about 0.7, and for stories about 1. | use |  |
| 25 | *Say aloud:* Why can top-p be better than top-k? *Answer:* The number of tokens it keeps adapts: one or two when the model is sure, and many when it is not. | recap |  |
| 26 | *What this leaves open:* Always taking the top token looks safe. Is it? | open |  |
| 27 | *Math:* To see both temperatures side by side, press Show the math. | door: order |  |
| | **7. Set the sampler yourself** | | 1007 to 1115 |
| 28 | *Math:* The math of this story is under Show the math. | opens with the picture `sa-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Building the sampler is a drill of the lab and is not shown.
