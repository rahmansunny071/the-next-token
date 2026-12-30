# Script: What does a training step hold in memory? (#101)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch03_pretraining.md, section 3 "One training step". The last column gives the lines in that file.
Story: `#memory`, the sixth story of "Pretraining".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Four numbers for every weight** | | 466 to 478, 495 to 503 |
| 1 | For every weight, training holds the weight itself, Adam's two averages, and the gradient. | opens with the picture `four-numbers`, weight, averages, gradient |  |
| 2 | Each of them takes 4 bytes, so that is 16 bytes per weight, before a single activation. | bytes |  |
| 3 | For the 124 million weights of GPT-2 small that is 2.0 gigabytes. Running the model needs only 0.25. | total |  |
| 4 | *Math:* To see the training state counted, press Show the math. | door: state |  |
| | **2. The scores for every position** | | 505 to 511 |
| 5 | The model's output is one score for every entry of the vocabulary, at every position. | opens with the picture `score-sheet`, sheet |  |
| 6 | For one sequence of 1,024 tokens that is 206 megabytes, nearly as large as the whole model's weights. | size |  |
| 7 | The vocabulary is the reason: 50,257 numbers per position, where the others have 768 or 3,072. | why |  |
| 8 | *Math:* To see the scores counted, press Show the math. | door: logits |  |
| | **3. What every block keeps** | | 513 to 521 |
| 9 | The backward pass needs what each block computed, so all of it is kept. | opens with the picture `kept-blocks`, keep |  |
| 10 | One block of GPT-2 small keeps at least 14 megabytes for one sequence. All 12 blocks keep about 170. | block |  |
| 11 | When the model is only running there is no backward pass, so one copy is overwritten on the way up. | running |  |
| 12 | *Math:* To see one block counted, press Show the math. | door: blocks |  |
| | **4. Now a batch of 32** | | 523 to 531 |
| 13 | With one sequence, the step holds 2.4 gigabytes, and most of it is the training state. | opens with the picture `grow-the-batch`, one |  |
| 14 | *Guess:* With a batch of 32, what grows? |  |  |
| 15 | Only the scores and the activations grow. The training state scales with the model, and they scale with the data. | many |  |
| 16 | So the step now holds 14 gigabytes. | sum |  |
| 17 | *Math:* To see each part at both batches, press Show the math. | door: batch |  |
| | **5. Compute it again, or keep it** | | 554 to 558 |
| 18 | What if the step does not fit? Activation checkpointing keeps only the input of each block, and throws away what is inside. | opens with the picture `recompute`, inputs |  |
| 19 | On the way back, a block's inside is recomputed from its saved input, just when it is needed. | again |  |
| 20 | That is about one third more compute, in exchange for most of the activation memory. | price |  |
| 21 | *Math:* To see how much memory is left, press Show the math. | door: checkpointing |  |
| | **6. A big batch in small parts** | | 569 to 571, 466 to 478 |
| 22 | The first thing to try is another one. If a batch of 64 sequences does not fit, run 8 micro-batches of 8. | opens with the picture `micro-batches`, parts |  |
| 23 | After each one, do not update, and do not zero the gradients. They add up in place. | add |  |
| 24 | Then take one optimiser step. The result is mathematically the same step as with the big batch. It only takes longer. | update |  |
| 25 | *Say aloud:* Why does training a model need so much more memory than running it? *Answer:* It also holds a gradient and two averages for every weight, and it keeps the activations of every block for the backward pass. | recap |  |
| 26 | *What this leaves open:* Weight decay was one way to hold back overfitting. What else can a training step do about it? | next |  |
| | **7. Fill the memory yourself** | | 495 to 545 |
| 27 | *Math:* All the math of this story is under Show the math. | opens with the picture `memory-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Every size in the last picture is computed with the chapter's count: 16 bytes for each weight, 4 for each score, 2 for each activation, with Qwen3-4B's three wide tensors. The colours of the single scores are drawn for the eye.
Left out: which numbers are in memory at which moment of the first steps ("The whole loop").
