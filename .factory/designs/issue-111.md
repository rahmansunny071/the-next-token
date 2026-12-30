# Script: How is RoPE stretched to a longer context? (#111)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch03_pretraining.md, section 10 "Context length", parts "RoPE's part: why a formula can be stretched and a table cannot" and "The two models". The last column gives the lines in that file.
Story: `#stretch`, the sixteenth story of "Pretraining".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. A row of clocks, fast to slow** | | 1566-1595 |
| 1 | RoPE turns each pair of numbers in a query or a key, by an angle that grows with the token's position. So each pair is a clock, with its own speed. | opens with the picture `clock-row`, turn |  |
| 2 | In a head with 64 pairs, the fastest goes once round in 6 positions. The slowest needs 54,410. | speeds |  |
| 3 | The fast ones give fine detail nearby. The slow ones give the rough distance far away. The model reads all of them together. | read |  |
| 4 | *Math:* To see the speed of each clock, press Show the math. | door: wavelengths |  |
| | **2. Angles the model has never seen** | | 1596-1607 |
| 5 | Say this head was trained on sequences of up to 4,096 tokens. The fast clocks went all the way round, many times. The model has seen every angle they can show. | opens with the picture `unseen-angles`, train |  |
| 6 | *Guess:* At a distance of 32,768, which clocks show something new? |  |  |
| 7 | The slow ones. In training, the slowest turned only 27 degrees. At a distance of 32,768, it has turned 217. | far |  |
| 8 | The weights never learned to read that angle. The score can come out very large, and pull attention to the wrong tokens. | wrong |  |
| 9 | *Math:* To see how many clocks have this problem, press Show the math. | door: first-turn |  |
| | **3. GPT-2 small has nothing to stretch** | | 1608-1610 |
| 10 | In GPT-2 small, position is a table of 1,024 rows, each learned separately. No formula connects the last row to a next one, so there is no speed to change. | opens with the picture `rows-or-formula`, rows |  |
| 11 | With RoPE, a position the model has never seen still gets an angle, from the same formula. The only question is whether that angle can be brought into the range the model has learned. | formula |  |
| | **4. Slow every clock** | | 1611-1628 |
| 12 | Position Interpolation multiplies every position by the trained length over the new length. From 4,096 tokens to 16,384, that is one quarter. | opens with the picture `slow-every-clock`, shrink |  |
| 13 | The slowest clock would have turned 108 degrees. Now it turns 27, and all of that was seen in training. | gain |  |
| 14 | The price is on the fast clocks. They were slowed too, so neighbouring tokens are four times harder to tell apart. The model needs a short extra training at the new length, a fine-tune. | price |  |
| 15 | *Math:* To see both clocks worked out, press Show the math. | door: interpolation |  |
| | **5. Slow only the slow ones** | | 1629-1632 |
| 16 | Only the slow clocks had a problem, so only they should be slowed. That is what the later methods do. | opens with the picture `slow-only-some`, only |  |
| 17 | NTK-aware scaling raises the base, the one constant in the formula. The first clock keeps its speed, and each later one is slowed a little more than the one before. | ntk |  |
| 18 | YaRN goes pair by pair. It leaves the fast clocks alone, interpolates the slow ones, and gives those between a blend. | yarn |  |
| 19 | *Math:* To see what each method changes, press Show the math. | door: methods |  |
| | **6. What stretching does not do** | | 1633-1662 |
| 20 | A larger base can also be chosen before pretraining, for example 1 million in place of 10,000. That is not an extension, but a design choice. | opens with the picture `what-stretching-leaves`, base |  |
| 21 | Either way, the angles are now in a range the model can read. That does not teach it to use a token 100,000 positions back. For that, it still has to train on long documents. | use |  |
| 22 | *Say aloud:* Past the trained length, which clocks fail? *Answer:* The slow ones. They move on to angles the model never saw in training. | recap |  |
| 23 | *Math:* To see what a larger base does to the slowest clock, press Show the math. | door: large-base |  |
| 24 | *What this leaves open:* You now know every part of a run. What do you check first when a run breaks? | next |  |
| | **7. Stretch it yourself** | | 1611-1632 |
| 25 | *Math:* All the math of this story is under Show the math. | opens with the picture `stretch-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
The heights of the bars that show how much each clock is slowed, and the attention scores, are drawn for the eye.
Left out: the memory table of the larger model and its newer relative.
