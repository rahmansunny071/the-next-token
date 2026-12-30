# Script: Rewards a program can check, and the group as the baseline (#189)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch05_rl_alignment.md, section 6 "Reasoning models". The last column gives the lines in that file.
Story: `#grpo`, after "A model in place of the raters, and a constitution".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. A program as the judge** | | 1255 to 1262 |
| 1 | An answer in maths matches the key, or it does not. Code passes its tests, or it does not. | opens with the picture `ckr-program`, match |  |
| 2 | So the reward can be 1 if the checker accepts the answer, and 0 if it does not. | one |  |
| 3 | Now there is no reward model whose mistakes can be learned. What is left to exploit is the checker. | exact |  |
| 4 | *Math:* To see this reward written out, press Show the math. | door: reward |  |
| | **2. How a checker is cheated** | | 1263 to 1271 |
| 5 | A checker that looks for the right number anywhere in the answer will pay a model that lists every number. | opens with the picture `ckr-cheat`, list |  |
| 6 | A checker that looks only at the format will pay well-formatted nonsense. | format |  |
| 7 | So write down every way to score without solving the task, and test the checker on them before training starts. | tests |  |
| | **3. What GRPO keeps** | | 1272 to 1287 |
| 8 | GRPO is the method built for this. It is PPO with two of its models removed. | opens with the picture `ckr-keeps`, from |  |
| 9 | A checker program replaces the reward model. A group of answers replaces the value model. | out |  |
| 10 | The clip and the reference with its penalty stay. | stay |  |
| | **4. The group is the baseline** | | 1288 to 1303 |
| 11 | The policy writes a group of 8 answers to one prompt. Here 2 are right and 6 are wrong. | opens with the picture `ckr-group`, eight |  |
| 12 | The average is 0.25. That is what the policy usually gets on this prompt. | mean |  |
| 13 | Each right answer gets an advantage of 1.73, and each wrong one gets minus 0.58. They add up to zero. | push |  |
| 14 | *Math:* To see the group worked out, press Show the math. | door: group, door: grpo |  |
| | **5. A flat group teaches nothing** | | 1288 to 1303 |
| 15 | *Guess:* Say that all 8 answers are wrong. What does the group teach? | opens with the picture `ckr-flat`, ask |  |
| 16 | Nothing. Every reward equals the average, so every advantage is zero. The same happens when all 8 are right. | zero |  |
| 17 | So progress comes from problems at the edge of what the policy can do. | edge |  |
| 18 | *Say aloud:* Where does GRPO get its baseline from? *Answer:* From the group. It is the average reward of several answers to the same prompt. | recap |  |
| 19 | *What this leaves open:* Three methods are on the table now. How do you choose between them? | open |  |
| | **6. Set the group yourself** | | 1288 to 1303 |
| 20 | *Math:* The math of this story is under Show the math. | opens with the picture `ckr-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: the loss, the estimator of the penalty, and the two biases with Dr. GRPO, which are under no story yet.
The bad answers shown to the checker are drawn from the chapter's own list of ways to cheat it.
