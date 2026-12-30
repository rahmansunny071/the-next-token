# Script: Staying close: reward hacking and the KL penalty (#183)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch05_rl_alignment.md, section 3.6 "Addition 3: staying close, the reference and the KL penalty". The last column gives the lines in that file.
Story: `#kl-penalty`, after "The value model".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. The score goes up, the answers get worse** | | 771 to 783 |
| 1 | Nothing in the loop asks whether an answer is better for a person. It asks only: did the score go up? | opens with the picture `close-hack`, ask |  |
| 2 | Here is an illustration. In round 1 the answers are normal. The longer ones score a little higher. | first |  |
| 3 | By round 500 the answers are clearly longer, and more assertive. | mid |  |
| 4 | By round 5000 they are padded, repetitive, and confidently wrong. The reward model gives them its highest score. | last |  |
| 5 | The policy has learned to please the reward model, not people. | please |  |
| | **2. Distance is the thing to limit** | | 785 to 787 |
| 6 | Near its start, the policy writes the kind of text that the reward model was trained on. There the scores can be trusted. | opens with the picture `close-distance`, near |  |
| 7 | The further it drifts, the more it writes text that the reward model never saw. There the scores mean nothing. | far |  |
| 8 | So there is a charge for distance from the starting point. | charge |  |
| | **3. The price of moving away** | | 787 to 797 |
| 9 | Keep a frozen copy of the policy from before this stage. That is the reference. | opens with the picture `close-price`, ref |  |
| 10 | Take one token. The reference gave it 0.3, and the current policy gives it 0.6. It likes this token twice as much. | token |  |
| 11 | That takes about 0.07 off the reward of this token. | fee |  |
| 12 | A token that it likes exactly as much as the reference did costs nothing. | free |  |
| 13 | If the penalty is strong, the policy barely moves. If it is weak, the policy is free to exploit the reward model. | strength |  |
| 14 | *Math:* To see where 0.07 comes from, press Show the math. | door: price, door: goal |  |
| | **4. Two ratios, not one** | | 799 to 806 |
| 15 | The ratio of the clip compares with the old policy. It asks: how stale is this batch? | opens with the picture `close-two`, clip |  |
| 16 | The ratio in the KL penalty compares with the reference. It asks: how far has the policy drifted over the whole run? | kl |  |
| 17 | The first multiplies the advantage. The second is a charge, taken off the reward. | use |  |
| 18 | *Say aloud:* Why does a penalty on distance protect against reward hacking? *Answer:* Far from the start, the policy writes text that the reward model never saw. There its scores cannot be trusted. | recap |  |
| 19 | *What this leaves open:* All the parts of PPO are here. What do they do together, to one token? | open |  |
| 20 | *Math:* To compare the two ratios line by line, press Show the math. | door: two |  |
| | **5. Set the penalty yourself** | | 785 to 795 |
| 21 | *Math:* The math of this story is under Show the math. | opens with the picture `close-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: that the KL divergence was used in distillation too, and the name "KL penalty strength" in the stream (it is under Show the math).
The curves of the score and of the answers are drawn to show the idea. The chapter gives no numbers for them.
