# Script: How a reward reaches the weights (#179)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch05_rl_alignment.md, section 2 "Learning from a score: the policy gradient". The last column gives the lines in that file.
Story: `#advantage`, after "Why a score cannot be pushed back".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. A multiplier on the loss** | | 376 to 382 |
| 1 | The policy wrote: use a mutex. Take the loss of copying for that answer, as if a person had written it. It is 2.63. | opens with the picture `adv-times`, loss |  |
| 2 | Now multiply it by the advantage: how much better this answer scored than the usual. | times |  |
| 3 | That is the whole change. It is copying, with one number in front. | one |  |
| 4 | *Math:* To see where 2.63 comes from, press Show the math. | door: times |  |
| | **2. Which way, and how hard** | | 384 to 388 |
| 5 | An answer above the usual, with an advantage of 1.7. It becomes more likely, as in copying, at 1.7 times the strength. | opens with the picture `adv-sign`, up |  |
| 6 | *Guess:* An answer below the usual has an advantage of minus 1.3. What happens? | ask |  |
| 7 | It becomes less likely. The sign has flipped, so it is copying run backwards. | down |  |
| 8 | With an advantage of zero there is no gradient. An ordinary answer is left alone. | zero |  |
| | **3. What moves, and what does not** | | 392 to 408 |
| 9 | Each token of the answer has its own loss, and the tokens of the prompt have none. The advantage is one number for the whole answer. | opens with the picture `adv-moves`, tokens |  |
| 10 | The gradient flows back through every block, so every weight of the policy moves. | weights |  |
| 11 | The reward model is frozen. The reward never enters the network. It is worked out on the outside, and used as a multiplier. | frozen |  |
| 12 | One weakness shows already. The weak tokens of a good answer are pushed up along with the good ones. | weak |  |
| | **4. Why compare with the usual** | | 410 to 426 |
| 13 | Three answers are scored 10.2, 10.9 and 10.5. Multiply by the reward itself, and all three are pushed up hard. | opens with the picture `adv-usual`, three |  |
| 14 | So subtract the average, 10.53. This number is called the baseline. | base |  |
| 15 | Now the second is pushed up, the first is pushed down, and the third is left almost alone. | left |  |
| 16 | *Math:* To see why the gradient stays correct, press Show the math. | door: base |  |
| | **5. One training step** | | 430 to 459 |
| 17 | Sample answers from the policy, with no gradients kept. | opens with the picture `adv-step`, sample |  |
| 18 | Score them, and subtract the baseline. | score |  |
| 19 | The policy reads each answer again, with gradients. Multiply each loss by its advantage, and update. | read |  |
| 20 | Then the answers are thrown away, after one update. This plain form is called REINFORCE. | gone |  |
| 21 | *Say aloud:* What decides the direction of the push, and what decides its strength? *Answer:* The sign of the advantage decides the direction, and its size decides the strength. | recap |  |
| 22 | *What this leaves open:* The step works. So why does nobody train a large model with it as it stands? | open |  |
| 23 | *Math:* To see the step written out, and where it comes from, press Show the math. | door: step |  |
| | **6. Set the rewards yourself** | | 410 to 426 |
| 24 | *Math:* The math of this story is under Show the math. | opens with the picture `adv-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: LoRA on the policy, the temperature near 1 while sampling, and the example with a checker in place of a reward model ("What is 17 + 26?"), which belongs to the story on rewards a program can check.
In the picture of one step, the answers and their scores 4, 7 and 5 are those of "The loop".
