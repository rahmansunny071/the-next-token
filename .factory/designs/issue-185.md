# Script: DPO: winner up, loser down (#185)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch05_rl_alignment.md, section 4 "Direct preference optimisation". The last column gives the lines in that file.
Story: `#dpo`, after "One iteration of PPO".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. What can be left out** | | 947 to 964 |
| 1 | PPO holds four models, and writes new answers in every iteration. | opens with the picture `dpo-out`, four |  |
| 2 | DPO leaves out the reward model, the value model, and all the writing. It is an alternative to PPO, not a step after it. | drop |  |
| 3 | It keeps the policy, the frozen reference, and the pairs that people compared. So it runs like copying, row by row. | keep |  |
| | **2. The gap** | | 966 to 984 |
| 4 | For each answer of a pair, DPO asks: how much more likely has the policy made it, compared with the reference? | opens with the picture `dpo-gap`, ask |  |
| 5 | Here the winner has moved up by 2, and the loser has moved down by 1. The gap between them is 3. | moves |  |
| 6 | The loss is small when the gap is large. So training raises the winner and lowers the loser. | loss |  |
| 7 | *Math:* To see the loss worked out, press Show the math. | door: gap |  |
| | **3. The first step** | | 1018 to 1030 |
| 8 | At the start the policy is an exact copy of the reference. Nothing has moved, and the gap is zero. | opens with the picture `dpo-first`, same |  |
| 9 | So the first loss is 0.693. If it is not, then the policy or the reference is not what you think it is. | check |  |
| 10 | *Guess:* By the raw numbers, the loser is far more likely than the winner. Why? | raw |  |
| 11 | It is shorter. Every extra token lowers the number. Subtracting the reference removes the effect of length. | short |  |
| | **4. One training step** | | 996 to 1014 |
| 12 | The reference reads both answers, and the policy reads both answers. Nothing is written. | opens with the picture `dpo-step`, read |  |
| 13 | The gradient goes from the loss into both readings of the policy, and none goes into the reference. | back |  |
| 14 | On the winner it is copying. On the loser it is copying run backwards. | both |  |
| 15 | DPO spends its effort on the pairs that the policy still ranks the wrong way round. | wrong |  |
| | **5. The same loss can hide a problem** | | 1032 to 1058 |
| 16 | Some steps later the winner is up by 4, and the loser is down by 3. The gap is 7, and the loss is 0.40. | opens with the picture `dpo-hide`, good |  |
| 17 | Suppose instead that both went down: the winner by 2, and the loser by 12. The gap is 10, and the loss is even lower, 0.31. | bad |  |
| 18 | But the policy is now worse at writing the winner. The loss sees only the gap. So watch the two numbers separately. | worse |  |
| 19 | *Say aloud:* What is the reference for, inside the loss of DPO? *Answer:* It holds the policy close to where it started, and it removes the effect of length. | recap |  |
| 20 | *What this leaves open:* What does this cost, and what is lost when no new answers are written? | open |  |
| 21 | *Math:* To see the three tables of this pair, press Show the math. | door: pair |  |
| | **6. Move the pair yourself** | | 966 to 984 |
| 22 | *Math:* The math of this story is under Show the math. | opens with the picture `dpo-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: the clipping of the gradient, "sequence_logprob" (a drill), and the comparison of DPO with the procedure row by row.
In the first step the squares under each answer are its words, 18 and 10. How hard a pair pushes is drawn in "One training step"; in the last topic it is worked out with β = 0.1.
