# Script: What the plain loop costs, and what PPO adds (#180)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch05_rl_alignment.md, section 3 "RLHF with PPO". The last column gives the lines in that file.
Story: `#ppo-adds`, after "How a reward reaches the weights".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. What is wrong with the plain loop** | | 504 to 516 |
| 1 | The gradient is noisy. A few samples are a thin estimate, and one number is shared by every token. | opens with the picture `ppo-wrong`, noisy |  |
| 2 | One update makes the policy slightly different. So the old batch is now a sample from the wrong policy. | once |  |
| 3 | Writing 64 answers means running the policy once per token of every answer. All of that writing buys one update. | write |  |
| 4 | The average over a batch treats an easy prompt and a hard prompt as the same. | crude |  |
| 5 | Nothing stops the policy from learning the mistakes of the reward model. That is called reward hacking. | hack |  |
| | **2. The three stages** | | 535 to 545 |
| 6 | First, copying. Demonstrations go in, and a model that answers in the right form comes out. That is the starting policy. | opens with the picture `ppo-stages`, sft |  |
| 7 | Second, the reward model. People compare pairs, and a scorer comes out. | rm |  |
| 8 | Third, reinforcement learning. Only prompts go in. No answers, and no people. | rl |  |
| 9 | The whole pipeline is called RLHF, reinforcement learning from human feedback. | name |  |
| | **3. There is no right answer** | | 547 to 561 |
| 10 | There is no right answer anywhere in the third stage. The policy moves toward whichever of its own attempts scored best. | opens with the picture `ppo-climb`, tries |  |
| 11 | The next round samples from the improved policy. Some attempts are better still, and those are pushed up in turn. | next |  |
| 12 | But it can only reinforce what it happens to try. If it never writes a good answer, there is nothing good to push up. | never |  |
| | **4. Three additions** | | 563 to 584 |
| 13 | PPO reuses a batch for several updates. A probability ratio corrects for the reuse, and a clip limits it. | opens with the picture `ppo-adds`, clip |  |
| 14 | A value model predicts the usual reward for each prompt. It takes the place of the plain average. | value |  |
| 15 | And a frozen reference, with a penalty for moving away from it. That penalty is called the KL penalty. | ref |  |
| | **5. Three policies** | | 586 to 598 |
| 16 | The current policy is the model being trained. It changes at every update. | opens with the picture `ppo-three`, current |  |
| 17 | The old policy is the current policy as it was when this batch was written. It is only stored probabilities, not a second model. | old |  |
| 18 | The reference is the policy as it was before reinforcement learning started. It never changes. | refer |  |
| 19 | So there are two limits. The clip says: not far in one iteration. The KL penalty says: not far over the whole run. | limits |  |
| 20 | *Say aloud:* Which two of the three policies are frozen copies, and when was each one taken? *Answer:* The old policy, when this batch was written. And the reference, before reinforcement learning started. | recap |  |
| 21 | *What this leaves open:* How can a batch from the old policy still teach the current one? | open |  |
| | **6. Match them yourself** | | 565 to 571 |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: what GRPO and DPO do about each problem (told in their own stories), the temperature near 1, and the shape of PPO's loss, which the stories on the ratio and on the value model build up.
The story says "copying", "scoring" and "judging" beside the chapter's names of the three stages in the picture. The points on the hill are drawn to show the idea.
