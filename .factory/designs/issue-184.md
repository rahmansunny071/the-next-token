# Script: One iteration of PPO, followed through one token (#184)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch05_rl_alignment.md, section 3 "RLHF with PPO". The last column gives the lines in that file.
Story: `#one-iteration`, after "Staying close".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Write and score** | | 869 to 877 |
| 1 | The prompt is: explain what a mutex is. The policy writes a sentence, and one of its tokens is lock. | opens with the picture `iter-write`, prompt |  |
| 2 | It gave lock a probability of 0.20. That number is stored. | store |  |
| 3 | The reward model reads the whole answer and gives 1.2. Its scores are centred on zero, so this is a good answer. | score |  |
| | **2. From the reward to the advantage** | | 879 to 883 |
| 4 | First the KL penalty comes off. The policy has already moved away from the reference, so 0.2 is taken, and 1.0 is left. | opens with the picture `iter-advantage`, start |  |
| 5 | Before the token lock, the value model expected 0.4. | predict |  |
| 6 | So the advantage of lock is 0.6. Things went better than usual, and lock should become more likely. | adv |  |
| 7 | *Math:* To see each number worked out, press Show the math. | door: trace |  |
| | **3. Train on it several times** | | 885 to 899 |
| 8 | In the first pass lock is at 0.20. The ratio is 1, and the update raises it. | opens with the picture `iter-train`, one |  |
| 9 | In the second pass it is at 0.23. The ratio is 1.15, still inside the clip. | two |  |
| 10 | *Guess:* In the third pass it is at 0.25, and the ratio is 1.25. What happens? | three |  |
| 11 | Nothing more. The clip counts the ratio as 1.2, so raising it further earns nothing. | stop |  |
| 12 | The value model also learns: next time it expects more here. Then the answer is thrown away, and the updated policy writes new ones. | throw |  |
| | **4. The four models** | | 905 to 917 |
| 13 | The policy writes the answers. It is trained. | opens with the picture `iter-four`, policy |  |
| 14 | The reward model gives the reward, and the reference gives the penalty. Both are frozen. | reward |  |
| 15 | The value model predicts the reward before each token. It is trained. | value |  |
| 16 | So there are two losses. Each one goes back through its own model only. | loss |  |
| 17 | *Math:* To see the two losses, press Show the math. | door: losses |  |
| | **5. What it costs** | | 918 to 926 |
| 18 | That is four models in memory at once. For GPT-2 small it is 4.5 gigabytes, against 2.0 for copying. | opens with the picture `iter-cost`, stack |  |
| 19 | And the writing is paid for again in every iteration. It is the most expensive method so far. | write |  |
| 20 | Here is how it fails. Asked if it is safe to eat rice left out overnight, a hacked policy writes five paragraphs, three warnings and a compliment. | rice |  |
| 21 | The person wanted one sentence. The penalty limits this. It does not remove it. | want |  |
| 22 | *Say aloud:* Which of the four models are trained, and which are frozen? *Answer:* The policy and the value model are trained. The reward model and the reference are frozen. | recap |  |
| 23 | *What this leaves open:* Can the same goal be reached with none of this machinery? | open |  |
| 24 | *Math:* To see how the 4.5 gigabytes add up, press Show the math. | door: memory |  |
| | **6. Switch parts off yourself** | | 885 to 895 |
| 25 | *Math:* The math of this story is under Show the math. | opens with the picture `iter-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: the bad token at 0.30, which is lowered to about 0.24 in the same way, the settings table, what to watch during a run, why other texts show one loss with all three parts added, and what people do to make it cheaper and steadier.
In the last topic a press moves "lock" as in the chapter's three passes. Beyond them, and with parts switched off, the size of a step grows with the advantage, which is drawn.
