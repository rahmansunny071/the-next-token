# Script: A gentle run, and where copying stops (#152)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch04_post_training.md, section 2 "Supervised fine-tuning". The last column gives the lines in that file.
Story: `#gentle`, after "One run of supervised fine-tuning".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Losing what it knew** | | line 502 |
| 1 | Pretraining begins from random weights, and wants to move far. SFT begins from weights that already hold everything the model knows. | opens with the picture `gentle-forget`, far |  |
| 2 | A careless run destroys it. Losing old abilities while learning a new one is called catastrophic forgetting. | lost |  |
| | **2. Smaller steps** | | lines 504 to 512 |
| 3 | *Guess:* When all the weights are trained, how large should the learning rate be? | opens with the picture `gentle-rate`, rate |  |
| 4 | Typically ten times lower. Large steps overwrite what pretraining stored. | low |  |
| 5 | The schedule, the optimizer and the clipping stay the same. The warm-up is shorter: a few percent of a short run. | same |  |
| 6 | *Math:* To see the settings beside those of pretraining, press Show the math. | door: rates |  |
| | **3. A few passes, and then stop** | | lines 508 to 515 |
| 7 | The dataset is small, so one pass is too few steps. Two to five are usual. | opens with the picture `gentle-passes`, passes |  |
| 8 | But then each row is seen several times, and the model starts to memorise. The training loss keeps falling, while the loss on held-out conversations turns upward. | curves |  |
| 9 | Hold out a few hundred conversations, measure the loss on them after each pass, and keep the checkpoint from the pass where it was lowest. | keep |  |
| | **4. Against memorising** | | lines 517 to 529 |
| 10 | In large pretraining each token is seen about once, so there is little to memorise. In SFT the regularisers come back. | opens with the picture `gentle-regularisers`, reads |  |
| 11 | Dropout comes back on small datasets, the weight decay is raised if the model memorises, and the low learning rate limits how far the weights move. | list |  |
| 12 | *Math:* To see the usual value of every setting, press Show the math. | door: levers |  |
| | **5. What goes wrong, and why** | | lines 546 to 562 |
| 13 | *Guess:* The first answer is good, but a follow-up is answered as if it were a new conversation. Why? | opens with the picture `gentle-symptoms`, first |  |
| 14 | The data is all single-turn. Nothing ever rewarded using an earlier turn. | single |  |
| 15 | A model that never stops had no end marker among its targets. A model that writes the user's next turn was trained without a mask. | more |  |
| 16 | Most of what goes wrong is about the data, and not about the training. | data |  |
| | **6. The faults in the rows are copied too** | | lines 540 to 561 |
| 17 | In one real run, a single reply was repeated 152 times. Removing the repeats raised the score on that kind of question, from 57.3 to 61.8. | opens with the picture `gentle-repeats`, repeat |  |
| 18 | A narrow dataset makes a model worse at everything else. The same run lowered a general score from 82.3 to 79.5. Mixing in 10% to 20% of general data protects against that. | narrow |  |
| | **7. Where copying stops** | | lines 576 to 581 |
| 19 | SFT is imitation. The model can be at most as good as the demonstrations, and it copies their habits and their mistakes. | opens with the picture `gentle-imitation`, habits |  |
| 20 | Say the demonstration for "explain recursion" is a decent paragraph. SFT tells the model to produce that paragraph. | one |  |
| 21 | It does not say that a short example would have made it better, or that a wrong claim would have made it much worse. | better |  |
| 22 | *Say aloud:* When do you stop such a run? *Answer:* When the loss on held-out conversations stops falling, usually after two to five passes. | recap |  |
| 23 | *What this leaves open:* To teach a preference, you need a different kind of data. But first: all weights were trained here. Must they be? | open |  |
| | **8. Find the cause yourself** | | lines 546 to 560 |
| 24 | *Math:* All the math of this story is under Show the math. | opens with the picture `gentle-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: grouping rows by length, freezing part of the model, noise on the embeddings, a lower rate for the lower blocks, continued pretraining first, and the summary table of the whole sequence, which the stories before this one have told step by step. LoRA has stories of its own.
