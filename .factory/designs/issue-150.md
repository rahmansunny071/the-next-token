# Script: What the mask does, and what it does not (#150)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch04_post_training.md, section 2 "Supervised fine-tuning". The last column gives the lines in that file.
Story: `#mask`, after "From a conversation to a training row".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. The question is still read** | | lines 299 to 306 |
| 1 | The mask is applied to the targets. Nothing is removed from what the model reads. | opens with the picture `still-read`, targets |  |
| 2 | At "Answer", the model has to say "Paris". Attention looks back at the question, and that is the only reason "Paris" can be predicted. | back |  |
| 3 | Without the question, it could not tell this row from one about Italy. | without |  |
| | **2. Two masks, two questions** | | lines 301 to 308 |
| 4 | The causal mask answers one question: what may this position look at? | opens with the picture `two-masks`, causal |  |
| 5 | The target mask answers another: is this position graded? | target |  |
| 6 | The loss at "Paris" also sends its gradient back through attention to the question. So the weights learn to read a question, and are not trained to write it. | through |  |
| | **3. Several answers in one pass** | | lines 310 to 329 |
| 7 | In a conversation with several turns, every assistant turn is graded in the same pass. Here that is six positions, three for each answer. | opens with the picture `six-graded`, two |  |
| 8 | The model can say "Rome" only because it can look back at the first exchange. | context |  |
| 9 | Two separate rows would cost two passes, and read the first exchange twice. | rows |  |
| | **4. A tool call is graded, its result is not** | | lines 333 to 351 |
| 10 | *Guess:* The model calls a tool to get the weather. Which part of this row is not graded? | opens with the picture `tool-row`, row |  |
| 11 | The result. A program writes it, and not the model. If it were graded, the model would be trained to make up results and not wait for real ones. | result |  |
| 12 | The call is graded token by token, and so is the end marker after it. That teaches the model to stop and wait. | call |  |
| 13 | So grade exactly the tokens that the model will have to produce itself. Everything that someone else supplies is context. | rule |  |
| | **5. The loss, on fewer positions** | | lines 360 to 385 |
| 14 | The loss is the average over the graded positions only. So SFT is pretraining with a mask. | opens with the picture `masked-loss`, costs |  |
| 15 | This model already knows the answer: "Paris" and the full stop cost it little. It has no idea that it should stop there, so the end marker costs 3. | paris |  |
| 16 | The loss is 1.21, and almost all of it comes from the end marker. So the first thing SFT teaches is the format. | mean |  |
| 17 | *Math:* To see the loss as a formula, and this row worked out, press Show the math. | door: sft-loss, door: row-loss |  |
| | **6. The same row without a mask** | | lines 358 to 384 |
| 18 | Nobody can guess that a question will begin with "Capital". The loss there is 9.10. | opens with the picture `unmasked-loss`, all |  |
| 19 | Without the mask, the loss would be the average of all seven, 3.63. Most of the training signal would be about guessing questions. | mean |  |
| 20 | And the model would learn to go on past its own answer, by inventing the user's next question. | next |  |
| 21 | *Math:* To see all seven losses, press Show the math. | door: all-seven |  |
| | **7. How the grading is switched off** | | lines 389 to 397 |
| 22 | In the forward pass, nothing is prevented. There is a loss at every position, and each one is multiplied by its mask value, one or zero. | opens with the picture `switched-off`, forward |  |
| 23 | In the backward pass, the zero carries through. Those positions ask for no change to any weight. | backward |  |
| 24 | Every weight is still updated, on every step. The mask changes only what the update is built from. | update |  |
| 25 | *Say aloud:* Why is the result of a tool not graded? *Answer:* A program writes it. If it were graded, the model would be trained to make up results. | recap |  |
| 26 | *What this leaves open:* This was one row. What does a whole run look like? | open |  |
| | **8. Switch the grading yourself** | | lines 370 to 384 |
| 27 | *Math:* All the math of this story is under Show the math. | opens with the picture `grading-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: the one case where only the last assistant turn is graded on purpose (line 331), that a system prompt is treated like the user text (line 352), and how the mask is passed in code (line 399). They answer questions that the story does not raise.
