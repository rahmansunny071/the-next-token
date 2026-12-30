# Script: Why a score cannot be pushed back, and the way round (#178)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch05_rl_alignment.md, section 2 "Learning from a score: the policy gradient". The last column gives the lines in that file.
Story: `#way-round`, after "The reward model".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. The obvious plan** | | 305 to 311 |
| 1 | The obvious plan is to train the policy as before, with the reward as the loss. Two things stop it. | opens with the picture `wall-plan`, plan |  |
| 2 | The first is that there is no correct answer. A reward of 7 does not say which token should have been different, or what it should have been. | target |  |
| 3 | The second is that the reward cannot be backpropagated into the policy. | block |  |
| | **2. What backpropagation needs** | | 313 to 325 |
| 4 | At each calculation, backpropagation asks: if the input moves by a tiny amount, by how much does the output move? | opens with the picture `wall-smooth`, smooth |  |
| 5 | Multiply 3 by 2.00, and then by 2.01. The output moves from 6.00 to 6.03, a little. A calculation like that is smooth. | yes |  |
| 6 | Everything inside a transformer is smooth. That is why copying works. | chain |  |
| | **3. Picking a token is a jump** | | 325 to 339 |
| 7 | Lay the probabilities end to end on a line. Mutex takes 0.20, lock takes 0.50, and thread takes 0.30. | opens with the picture `wall-jump`, lay |  |
| 8 | Draw one random number, say 0.15. It falls in the stretch of mutex, so mutex is picked. | draw |  |
| 9 | *Guess:* The probability of mutex shrinks from 0.20 to 0.16. What happens to the pick? | shrink |  |
| 10 | Nothing. The edge is still above 0.15. | still |  |
| 11 | At 0.12, the edge has crossed it. The pick is lock: a different answer, and a different reward. | jump |  |
| 12 | Flat, and then a sudden switch. The gradient cannot get through that. | flat |  |
| | **4. The way round** | | 341 to 345 |
| 13 | So stop trying. Take the answer as a fixed piece of text, as if it were a row of training data. | opens with the picture `wall-round`, fixed |  |
| 14 | And ask a question that is smooth: how likely was the policy to write exactly this text? | ask |  |
| | **5. Read the probabilities off** | | 345 to 374 |
| 15 | The question is: what stops two threads writing at once? The policy wrote: use a mutex. The reward model scored it. | opens with the picture `wall-read`, write |  |
| 16 | Now the policy reads the finished text in one forward pass, with gradients kept. Nothing is picked in this pass. | again |  |
| 17 | For each word of the answer, look up the probability it gave to that word: 0.40 for use, 0.90 for a, and 0.20 for mutex. | three |  |
| 18 | From these numbers back to the weights there is an unbroken chain of smooth calculations. | open3 |  |
| 19 | *Say aloud:* Why can no gradient go back through the picking of a token? *Answer:* The pick stays the same, and then it switches all at once. There is no slope to follow. | recap |  |
| 20 | *What this leaves open:* The three probabilities can now be pushed up or down. Which way, and how hard? | open |  |
| 21 | *Math:* To see the three lookups, press Show the math. | door: read |  |
| | **6. Move the edge yourself** | | 325 to 339 |
| 22 | *Math:* The math of this story is under Show the math. | opens with the picture `wall-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: the table of the two models' jobs (told in "The loop"), and the running of the policy at temperature near 1 (in the next story).
In the jump, lock and thread share what mutex loses in the proportion 5 to 3. The chapter only moves the edge of mutex.
