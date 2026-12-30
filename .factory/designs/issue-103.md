# Script: How much should one step see? (#103)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch03_pretraining.md, section 4 "Batch size, learning rate, warm-up". The last column gives the lines in that file.
Story: `#batch`, the eighth story of "Pretraining".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Count the batch in tokens** | | 830 to 832 |
| 1 | Every position is a training example. So a batch is measured in tokens, and not in sequences. | opens with the picture `batch-tokens`, rows |  |
| 2 | A batch of 512 sequences of 4,096 tokens is about 2.1 million tokens, and that is the number to quote. | count |  |
| | **2. A larger batch is less noisy** | | 834 |
| 3 | The gradient from a batch is an estimate of the gradient over all the data. | opens with the picture `noisy-batches`, small |  |
| 4 | A batch 4 times larger has half the noise. | four |  |
| 5 | A batch 100 times larger has a tenth. So each step can be larger, and fewer steps are needed. | hundred |  |
| 6 | *Math:* To see how the noise falls, press Show the math. | door: noise |  |
| | **3. The critical batch size** | | 836 to 848 |
| 7 | Take a run with made-up numbers. From 1 million tokens per batch to 2 and to 4, the steps halve each time, and the compute stays the same. | opens with the picture `critical-batch`, halves |  |
| 8 | *Guess:* The next batch has 8 million tokens. What happens to the steps? |  |  |
| 9 | They barely fall. The estimate is already good enough, so the run spends 60% more compute for the same loss. | barely |  |
| 10 | The size where this turns is called the critical batch size. Here it is about 4 million tokens. | name |  |
| 11 | *Math:* To see the whole table, press Show the math. | door: critical |  |
| | **4. Batch size and learning rate move together** | | 894 to 896 |
| 12 | The linear scaling rule says: when the batch is multiplied by 4, multiply the learning rate by 4 as well. | opens with the picture `scale-together`, both |  |
| 13 | A more reliable gradient can be trusted with a larger step. | trust |  |
| 14 | Leave the learning rate alone, and each step costs 4 times the compute and moves the weights the same distance. | alone |  |
| 15 | *Math:* To see the rule with numbers, press Show the math. | door: linear |  |
| | **5. Start small: the warm-up** | | 900 to 916 |
| 16 | The learning rate is never held constant. For the first few thousand steps it rises from zero to its peak. | opens with the picture `warm-up`, rise |  |
| 17 | Why? At the first step, Adam's averages have seen one batch. Every weight would move a full learning rate, in the direction that one batch suggested. | first |  |
| 18 | A transformer's weights also live at very different scales, and a new network has large, erratic gradients. | fragile |  |
| 19 | While the rate is small, a bad update does little damage. Without warm-up, training often diverges. | damage |  |
| | **6. Then fall along a cosine** | | 918 to 938 |
| 20 | After the warm-up the rate falls along half a cosine wave, to about a tenth of its peak. | opens with the picture `cosine-fall`, fall |  |
| 21 | Early, large steps make fast progress. Late, the model is near a good region, and smaller steps are needed to settle. | early, late |  |
| 22 | In a run of 100,000 steps, the warm-up takes 2,000, and the fall takes the rest. | run |  |
| 23 | *Math:* To see the schedule as a formula, press Show the math. | door: cosine |  |
| | **7. The number of steps is not free** | | 852 to 867 |
| 24 | The compute you can afford sets the number of training tokens. Divide it by the tokens in a batch, and you have the steps. | opens with the picture `steps-from-budget`, budget |  |
| 25 | For GPT-2 small, 2.5 billion tokens in batches of 32 sequences of 1,024 make about 76,000 steps. | small |  |
| 26 | Decide it before training starts, because the schedule is timed to reach its floor on the last step. | before |  |
| 27 | *Math:* To see the steps of two models, press Show the math. | door: steps |  |
| 28 | *Say aloud:* Why does the learning rate rise first and fall later? *Answer:* At the start nothing is known well enough to trust a full step. At the end only small steps can settle. | recap |  |
| 29 | *What this leaves open:* The budget sets the number of tokens. How should a budget be split between a larger model and more text? | next |  |
| | **8. Plan a run yourself** | | 856 to 862, 894 to 896, 918 to 938 |
| 30 | *Math:* All the math of this story is under Show the math. | opens with the picture `plan-a-run` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
The arrows of single batches and the loss curves with and without warm-up are drawn for the eye; the critical batch size uses the chapter's made-up numbers and says so.
Left out: full-batch and stochastic descent, steps and epochs (the story on data has them), the other schedules, and why the linear rule breaks for very large batches.
