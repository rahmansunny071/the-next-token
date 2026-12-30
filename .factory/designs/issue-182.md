# Script: The value model: what is usual for this prompt (#182)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch05_rl_alignment.md, section 3.5 "Addition 2: a baseline for each prompt, the value model". The last column gives the lines in that file.
Story: `#value-model`, after "Using a batch again".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. One average is unfair** | | 686 to 692 |
| 1 | An easy prompt scores 0.9 on every attempt. A hard one scores 0.3 on every attempt. The average is 0.6. | opens with the picture `value-unfair`, two |  |
| 2 | Against 0.6, every answer to the easy prompt looks good, and every answer to the hard one looks bad. | judge |  |
| 3 | What is wanted is a baseline for each prompt. The value model reads the prompt and predicts the reward. | own |  |
| | **2. Not a second reward model** | | 694 to 710 |
| 4 | The reward model asks: how good is this finished answer? It is frozen. | opens with the picture `value-two`, rm |  |
| 5 | The value model asks: what does this policy usually score here? It speaks at every token, and it keeps learning. | vm |  |
| 6 | An answer scores 0.9 where the policy usually scores 0.9. That is ordinary. | easy |  |
| 7 | The same 0.9, where it usually scores 0.3, is a real improvement. The reward model alone cannot tell those two apart. | hard |  |
| 8 | *Math:* To compare the two line by line, press Show the math. | door: compare |  |
| | **3. How it learns** | | 712 to 733 |
| 9 | Before use it predicts 0.6, before a it predicts 0.7, and before mutex it predicts 0.8. | opens with the picture `value-learn`, predict |  |
| 10 | The finished answer is scored 0.9. That is the target at all three positions. | target |  |
| 11 | Its loss is the squared error. That gradient goes back into the value model only. | loss |  |
| 12 | The policy has a loss of its own, and it changes only the policy. So two models learn at the same time, and two stay frozen. | policy |  |
| 13 | *Math:* To see the three errors, press Show the math. | door: learn |  |
| | **4. One reward, at the end** | | 735 to 747 |
| 14 | The reward arrives at the last token. When use and a are written, nothing has been scored yet. | opens with the picture `value-end`, late |  |
| 15 | But they helped to earn it. So a token gets the reward that followed it, minus what was predicted just before it. | earned |  |
| 16 | The plain loop gave every token the same multiplier. Now each token has its own. | own |  |
| | **5. Who gets the credit** | | 749 to 769 |
| 17 | Here the prediction starts at 0.5, rises to 0.6 and then to 0.9. The answer turns out correct, so the reward is 1. | opens with the picture `value-credit`, rise |  |
| 18 | *Guess:* Look one token ahead: how far did the prediction move? Which token gets the most credit? | ask |  |
| 19 | The second. The prediction jumped there, by 0.3. This is steady, but it is wrong wherever the value model is wrong. | one |  |
| 20 | Or wait for the real outcome. Then the first token gets the most, 0.5. This is correct on average, and noisy. | all |  |
| 21 | A method called GAE blends the two. The usual setting trusts mostly the real outcome. | blend |  |
| 22 | *Say aloud:* The reward model says what an answer got. What does the value model say? *Answer:* What was expected: the usual score of this policy on this prompt. | recap |  |
| 23 | *What this leaves open:* One problem of the plain loop is left. What stops the policy from learning the mistakes of the reward model? | open |  |
| 24 | *Math:* To see the blend written out, press Show the math. | door: gae, door: credit |  |
| | **6. Blend the credit yourself** | | 749 to 769 |
| 25 | *Math:* The math of this story is under Show the math. | opens with the picture `value-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: that the value model is commonly started as a copy of the reward model, why the reward model is not used for "usual" as well (8 answers for every prompt), and the discount, which is set to 1.
The two prompts of the first topic are drawn with four attempts each.
