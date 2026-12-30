# Script: The reward model, and what it gets wrong (#177)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch05_rl_alignment.md, section 1 "Preference data and reward models". The last column gives the lines in that file.
Story: `#reward-model`, after "Preference data".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. A language model with one part swapped** | | 183 to 200 |
| 1 | The reward model starts as a copy of the model that learned by copying. So it already reads language. | opens with the picture `rew-build`, copy |  |
| 2 | The prompt and the answer go in as one sequence of tokens. Each position gets one hidden vector, 768 numbers in GPT-2 small. | read |  |
| 3 | The output layer is taken off. In its place is a small new layer that turns one vector into one number. | swap |  |
| 4 | It reads the last position, because only the last position has seen the whole prompt and the whole answer. | last |  |
| | **2. Training on a pair** | | 202 to 227 |
| 5 | The winner goes through, and then the loser goes through. That is one model, run twice. It gives two scores. | opens with the picture `rew-pair`, twice |  |
| 6 | If the winner has the higher score, the loss is small. | right |  |
| 7 | If the pair is ranked the wrong way round, the loss is four times larger. Training moves the two scores apart. | wrong |  |
| 8 | *Math:* To see the loss on both pairs, press Show the math. | door: loss |  |
| | **3. How the update reaches every weight** | | 229 to 250 |
| 9 | The loss reads only two numbers, one at the end of each sequence. | opens with the picture `rew-back`, start |  |
| 10 | But the last position was built by attending to all the positions before it. So the gradient spreads back over the whole sequence, and down through every block. | spread |  |
| 11 | The gradients of the two runs are added, and the one set of weights is updated once. | add |  |
| | **4. How good can it get?** | | 251 to 253 |
| 12 | Hold out some pairs, and count how often it ranks them as people did. A coin flip gives 50 percent. | opens with the picture `rew-good`, held |  |
| 13 | *Guess:* The raters disagree with each other on a quarter of the pairs. What is a good reward model? | guess |  |
| 14 | About 75 percent. That is already as good as a second rater. | ceiling |  |
| | **5. What it gets wrong** | | 267 to 280 |
| 15 | In the comparisons, the longer answer usually won. Length is the easiest feature to learn. So longer answers score higher, whatever they say. | opens with the picture `rew-flaws`, long |  |
| 16 | Confident or flattering text scores high too. It is easier to detect than correctness. | sure |  |
| 17 | On unusual answers its scores are wild. It never saw answers like them. | far |  |
| 18 | *Say aloud:* Why does the reward model read only the last position? *Answer:* It is the only position that has seen the whole prompt and the whole answer. | recap |  |
| 19 | *What this leaves open:* Now there is a judge. How can its score change the weights of the policy? | open |  |
| | **6. Be the raters yourself** | | 202 to 280 |
| 20 | *Math:* The math of this story is under Show the math. | opens with the picture `rew-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: how this differs from SFT line by line, the row "accuracy stuck near 60%", and the two defences (several reward models, fresh preference data).
In the last topic the reward model has two numbers, one for length and one for being right, and learns from the viewer's picks with the loss of the chapter. It is a toy, drawn to show the shortcut.
