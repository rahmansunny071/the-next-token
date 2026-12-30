# Script: DPO in use, and what it gives up (#186)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch05_rl_alignment.md, section 4 "Direct preference optimisation". The last column gives the lines in that file.
Story: `#offline`, after "DPO: winner up, loser down".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. What it costs** | | 1060 to 1077 |
| 1 | DPO trains one model and reads one frozen reference. For GPT-2 small that is 2.0 gigabytes and 0.25. | opens with the picture `off-cost`, two |  |
| 2 | The reference never changes. So its two numbers for each pair can be computed once, before training, and stored. | store |  |
| 3 | With LoRA, the starting weights stay frozen inside the policy. Switch the adapter off, and that is the reference. | lora |  |
| 4 | *Math:* To see the memory added up, press Show the math. | door: cost |  |
| | **2. What to watch** | | 1079 to 1092 |
| 5 | The loss starts at 0.693 and falls. The share of pairs with a positive gap starts near 50 percent and rises. | opens with the picture `off-watch`, start |  |
| 6 | Watch the winner and the loser separately. If the winner also becomes less likely, the policy is getting worse. | apart |  |
| 7 | *Guess:* The loss barely moves. What are the pairs like? | easy |  |
| 8 | Too easy. The policy already ranks them correctly, so they push very little. | why |  |
| | **3. What goes wrong** | | 1093 to 1094 |
| 9 | If the winners are usually longer than the losers, DPO learns the length. | opens with the picture `off-wrong`, length |  |
| 10 | And some labels are mistakes. The loss can still fall, by pushing the gap wider on pairs that the raters got wrong. | noise |  |
| | **4. Where the loss comes from** | | 1096 to 1161 |
| 11 | The goal is the same as for PPO: a high reward, minus a penalty for moving away from the reference. | opens with the picture `off-from`, same |  |
| 12 | For that goal the best policy can be written down exactly. It is the reference, with good answers multiplied up and bad ones multiplied down. | best |  |
| 13 | Turn that around, and the reward can be read off the policy: it is how far the policy has moved from the reference. | turn |  |
| 14 | So no reward model has to be built. The picks train the policy directly. | none |  |
| 15 | *Math:* To see the derivation in four steps, press Show the math. | door: loss |  |
| | **5. What it gives up** | | 1163 to 1169 |
| 16 | Offline means learning from a fixed set, and never seeing your own answers. On-policy means training on what the model has just written. | opens with the picture `off-gives`, offline |  |
| 17 | Say that every pair compares two short answers. If the policy starts to write long ones, no pair says whether those are good. | short |  |
| 18 | PPO would write the long answers, score them, and be corrected. | ppo |  |
| 19 | In practice people repeat: train with DPO, write with the new model, collect picks on those answers, and train again. | again |  |
| 20 | *Say aloud:* What does DPO learn from, and what does it never see? *Answer:* It learns from a fixed set of pairs. It never sees its own answers. | recap |  |
| 21 | *What this leaves open:* Collecting picks from people is slow. Can a model make them? | open |  |
| | **6. Read a run yourself** | | 1079 to 1092 |
| 22 | *Math:* The math of this story is under Show the math. | opens with the picture `off-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: the learning rate, the row "the first loss is not 0.693" (told in the story before), and the variant IPO.
The curves of the run, and the three runs of the last topic, are drawn to show the idea. The chapter gives no curves.
