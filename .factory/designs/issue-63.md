# Script: What a token may not see (#63)

Built from this script on the maintainer's word to go with the recommended choices.
Source: `ch02_transformer.md`, section 3, part "Masks"; the four scores are its "A worked example". The last column gives the line in that file. "Joined" means that the words between the chapter's own phrases are mine.
Story: `#masks`, the second story of "The transformer". It answers the question the first one leaves open.

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. No looking ahead** | | |
| 1 | A model is trained to predict the next token from the tokens up to this one. So it must not see that next token. | "cat" looks at "sat", and is stopped. | 459, 460 |
| 2 | But attention, so far, lets every position look at every other one. | Looking back above the words, looking ahead below. | 310, 311, joined |
| 3 | The causal mask forbids it. A position may look at itself and at what came before, and at nothing that comes after. | The lower paths go. | 460, 461 |
| | **2. The square of allowed positions** | | |
| 4 | Here is the causal mask as a square. Each row is one position, and each column is a position it may or may not look at. | A frame passes over the rows, then the columns. | 470, the figure |
| 5 | The first position sees only itself. The second sees the first and itself. The last one sees them all. | The square fills row by row. | 461, 475 |
| 6 | The first position has a single weight, and that weight is 1. So its output is exactly its own value. | | 475, 476 |
| | **3. Mask the scores** | | |
| 7 | The mask is applied to the scores, before the softmax. The score of every forbidden position is set to minus infinity. | Position 2's row of the worked example. | 463, 464 |
| 8 | The softmax gives those positions a weight of exactly zero, and the remaining weights still sum to 1. | 0.5, 0.5, 0, 0. | 464, 465 |
| | **4. After the softmax is too late** | | |
| 9 | *Guess:* What if we let the softmax run first, and then set the forbidden weights to zero? | The four weights without a mask. | 467, 468 |
| 10 | Then the row no longer sums to 1. The order matters: mask the scores, before the softmax. | The sum falls to 0.47. | 467, 468 |
| | **5. Padding** | | |
| 11 | There is a second mask. A GPU processes many sentences at once, by stacking them into one block of numbers, with one row per sentence. | Three sentences come together. | 454, 455 |
| 12 | Every row of the block must be the same length, and real sentences are not. So the shorter ones are filled out with a dummy token, called padding. It carries no meaning, and nothing should attend to it. | The padding fills in, then fades. | 455 to 458 |
| 13 | The padding mask forbids it. Both masks can be used together: a position is allowed only if both allow it. | Two squares make a third. | 472, 473 |
| 14 | *Say aloud:* Why is the mask applied before the softmax? | | 467 |
| 15 | *Answer:* So that the forbidden positions get a weight of exactly zero, and the remaining weights still sum to 1. | | 464, 465 |
| 16 | *What this leaves open:* Every position now has one set of weights. Is one set enough for a token that needs several things at once? | Leads to #64. | 482 to 488 |
| | **6. Mask it yourself.** No voice. Forbid positions, and put the mask before or after the softmax. | | 463 to 468 |

Door: why minus infinity gives a weight of zero.
Weights and sums are computed by the page. In the worked example the query belongs to no particular position; taking its row as position 2's is this story's choice, so that two positions are allowed and two are forbidden. The three short sentences are made for the picture.
