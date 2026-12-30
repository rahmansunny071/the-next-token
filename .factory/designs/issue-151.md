# Script: One run of supervised fine-tuning (#151)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch04_post_training.md, section 2 "Supervised fine-tuning". The last column gives the lines in that file.
Story: `#sft-run`, after "What the mask does, and what it does not".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. One loss for the batch** | | lines 403 to 415 |
| 1 | A step takes a batch of rows and makes one update. Take every graded position in the batch, add their losses, and divide by how many there are. | opens with the picture `sft-batch-loss`, rows |  |
| 2 | The France row has 3 graded positions, with an average loss of 1.21. The other row has a reply of 200 tokens, with an average of about 1.5. | sum |  |
| 3 | Together the loss is 1.50, almost the same as the loss of the long row. Every graded token has one vote. | vote |  |
| 4 | *Math:* To see the sums, press Show the math. | door: batch-loss |  |
| | **2. Look at the first loss** | | lines 419 to 427 |
| 5 | *Guess:* An untrained GPT-2 small starts at a loss of 10.82. Where should this run start? | opens with the picture `sft-first-loss`, scale |  |
| 6 | Between about 1 and 3. The model already predicts most of the reply, and is mainly missing the format. | normal |  |
| 7 | Near 10.8, the pretrained weights were not loaded, or the tokens do not match the vocabulary. | high |  |
| 8 | Near 0, the answer is leaking, or almost nothing is being graded. Check the mask and the shift by one. | low |  |
| 9 | The loss will not fall far. A run that goes from 1.2 to 0.8 has worked. | fall |  |
| 10 | *Math:* To see where 10.82 comes from, press Show the math. | door: first-loss |  |
| | **3. Paid per token read** | | lines 429 to 439 |
| 11 | A row of 100 tokens with a reply of 30 costs a pass over all 100, and gives 30 graded positions. The graded share is 30%. | opens with the picture `sft-graded-share`, row |  |
| 12 | Take five exchanges. As one row they cost 500 tokens. As five rows, each with the turns before it, they cost 1,500, for the same 150 graded positions. | five |  |
| 13 | But never cut away context that the reply depends on. Then the model is trained to guess. | cut |  |
| 14 | *Math:* To see the two counts, press Show the math. | door: share |  |
| | **4. The step is the one from pretraining** | | lines 443 to 450 |
| 15 | Take a batch, set the learning rate, run the forward pass, the loss and the backward pass, clip the gradient, and update with AdamW. | opens with the picture `sft-step`, step |  |
| 16 | The only difference is in the targets: the blanked positions are skipped. | only |  |
| | **5. The run, with one exchange in each row** | | lines 452 to 480, and 498 |
| 17 | Take GPT-2 small and 10,000 conversations of about 100 tokens, with 30 of them graded. | opens with the picture `sft-run-single`, data |  |
| 18 | With 16 rows in a batch, one pass over the data is 625 steps. Three passes are 1,875 steps. | steps |  |
| 19 | The tokens processed come to 3 million, about 800 times fewer than in the pretraining run. So this takes minutes, where pretraining took days. | total |  |
| 20 | *Math:* To see every number of the run, press Show the math. | door: the-run |  |
| | **6. The same run, with five exchanges in each row** | | lines 460 to 478 |
| 21 | The number of steps is the same, because steps count rows, and there are still 10,000. | opens with the picture `sft-run-multi`, same |  |
| 22 | Each step is five times the work, and needs five times the memory for its batch. | work |  |
| 23 | But only this run teaches follow-ups. 40,000 of its 50,000 replies were written with earlier turns to look back at. | follow |  |
| 24 | *Math:* To see both runs side by side, press Show the math. | door: both-runs |  |
| | **7. Packing is not multi-turn** | | lines 482 to 496 |
| 25 | Packing puts whole, unrelated conversations into one row, until it is nearly full. Here about ten fit under 1,024, so the run takes ten times fewer steps. | opens with the picture `sft-packing`, pack |  |
| 26 | Looking back at the France exchange never helps to predict "Jupiter". So the model learns that what came before an end marker is a closed topic. | closed |  |
| 27 | In a multi-turn row, the later answer cannot be predicted without the earlier turns. Packing saves computation. Only multi-turn rows teach a model to hold a conversation. | turns |  |
| 28 | *Say aloud:* The first loss of your run is 10.8. What happened? *Answer:* The model behaves as if untrained. The pretrained weights were not loaded, or the tokens do not match the vocabulary. | recap |  |
| 29 | *What this leaves open:* What can such a run destroy, and how is that prevented? | open |  |
| 30 | *Math:* To see the packed run, press Show the math. | door: packed |  |
| | **8. Set up a run yourself** | | lines 452 to 482 |
| 31 | *Math:* All the math of this story is under Show the math. | opens with the picture `sft-run-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: the other sound and unsound ways to raise the graded share (short system prompts, grading the user), which the stories before this one cover, and the attention mask for packed rows, which is under Show the math.
