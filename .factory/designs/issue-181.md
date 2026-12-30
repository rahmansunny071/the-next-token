# Script: Using a batch again: the ratio and the clip (#181)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch05_rl_alignment.md, section 3.4 "Addition 1: reusing a batch, with the ratio and the clip". The last column gives the lines in that file.
Story: `#clip`, after "What the plain loop costs".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. What we would like** | | 602 to 613 |
| 1 | The plain loop writes 64 answers, takes one gradient step, and throws the 64 away. | opens with the picture `clip-reuse`, plain |  |
| 2 | We would like several gradient steps on the same 64. | like |  |
| 3 | But after the first step the policy has changed. The 64 answers were written by the old one, so they are stale. | stale |  |
| | **2. Count the old batch again** | | 615 to 633 |
| 4 | The old policy gave mutex 0.20. The current policy gives it 0.40. A new batch would have it twice as often. | opens with the picture `clip-count`, under |  |
| 5 | So count each mutex in the old batch twice. | twice |  |
| 6 | *Guess:* If its probability fell from 0.50 to 0.25, how is each one counted? | ask |  |
| 7 | At half. A new batch would have it half as often. | half |  |
| 8 | This correction factor is the probability ratio: the current probability, divided by the old one. | name |  |
| 9 | *Math:* To see the ratio written out, press Show the math. | door: ratio |  |
| | **3. What the ratio does not say** | | 635 to 660 |
| 10 | The ratio does not say that a token is good. That is still the job of the advantage. | opens with the picture `clip-says`, good |  |
| 11 | Each token contributes its ratio times its advantage. With an advantage of 1.7 and a ratio of 2, that is 3.4. | both |  |
| 12 | At the first step every ratio is 1, because the policy that wrote the batch is the one being updated. | steps |  |
| 13 | After one step it may be 1.1, and after two steps 1.15. The batch grows stale, and the ratio corrects for it. | away |  |
| | **4. The clip** | | 662 to 684 |
| 14 | A token that the old policy gave 0.01 and the current one gives 0.30 would be counted 30 times. | opens with the picture `clip-clip`, run |  |
| 15 | So PPO clips the ratio. It is held between 0.8 and 1.2. | hold |  |
| 16 | Once a good token is 20 percent more likely, there is nothing more to gain from this batch. | flat |  |
| 17 | But a move in the wrong direction is never clipped. The full penalty stays. | back |  |
| 18 | *Say aloud:* What does the clip take away, and what does it never take away? *Answer:* The reason to keep moving in a direction that already looks good. Never the penalty for moving in a bad one. | recap |  |
| 19 | *What this leaves open:* The ratio is settled. But what is the usual score, when one prompt is easy and another is hard? | open |  |
| 20 | *Math:* To see the clip written out, press Show the math. | door: clip, door: cases |  |
| | **5. Take the steps yourself** | | 652 to 684 |
| 21 | *Math:* The math of this story is under Show the math. | opens with the picture `clip-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: the word "pessimistic estimate", and that 16 gradient steps are taken on one batch in the chapter's example (in the story of one iteration).
In the last topic one press adds 0.02 to the probability of mutex. The size of a step is drawn. The ratio and the clip are the chapter's.
