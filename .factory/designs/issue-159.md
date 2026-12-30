# Script: Soft labels: every token the teacher considered (#159)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch04_post_training.md, section 4 "Distillation and synthetic data". The last column gives the lines in that file.
Story: `#soft-labels`, after "The other ways to train something small".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. A student and a teacher** | | 1430 to 1451 |
| 1 | A large model gives better answers, and costs more on every token. A small model is cheap, and worse. | opens with the picture `soft-problem`, sizes |  |
| 2 | Distillation trains a small model, the student, to behave like a large one, the teacher, so that the student can be served in its place. | distil |  |
| 3 | The student can copy the teacher's text, its probabilities for the next token, or its hidden vectors. This story is about the probabilities. | three |  |
| 4 | *Math:* To compare the two sizes, press Show the math. | door: cost |  |
| | **2. A hard label and a soft label** | | 1453 to 1467 |
| 5 | The true next token is cat. Ordinary training puts all of the target on cat. That is a hard label. | opens with the picture `soft-label`, hard |  |
| 6 | A teacher gives cat 0.82, kitten 0.11, and dog 0.07. That is a soft label. | soft |  |
| 7 | Kitten is a reasonable second, and dog is a little less likely. The hard label never said that. | says |  |
| 8 | A real vocabulary has tens of thousands of entries. So one position ranks tens of thousands of tokens. | rank |  |
| 9 | *Math:* To see where 0.82 comes from, press Show the math. | door: label |  |
| | **3. How far is the student?** | | 1469 to 1488 |
| 10 | This student cannot yet tell cat from kitten. It gives both 0.47. | opens with the picture `soft-far`, student |  |
| 11 | The loss compares the two distributions, token by token. It is zero when they are identical, and grows as they move apart. | gap |  |
| 12 | This is the same loss as before, with a different target: the teacher's distribution, in place of a single correct token. | same |  |
| 13 | *Math:* To work it out for cat, kitten and dog, press Show the math. | door: far |  |
| | **4. The temperature** | | 1490 to 1502 |
| 14 | *Guess:* A confident teacher gives cat 0.997. How much does its soft label add? | opens with the picture `soft-temp`, sure |  |
| 15 | That soft label is almost a hard label. What it says about the alternatives is in the third decimal place. | hidden |  |
| 16 | So divide the scores of both models by a number, the temperature, before they become probabilities. | divide |  |
| 17 | The distribution becomes flatter. At temperature 4, cat has 0.47, kitten 0.28, and dog 0.25. | flat |  |
| 18 | The order never changes. But more of the target is on the alternatives. | order |  |
| 19 | *Math:* To see the scores being divided, press Show the math. | door: temp |  |
| | **5. What the temperature does to the loss** | | 1504 to 1512 |
| 20 | Flatter distributions are also more alike. So the loss shrinks, and with it the pull toward the teacher. | opens with the picture `soft-scale`, shrink |  |
| 21 | One factor on the loss puts it back. Without it, changing the temperature would quietly change how strongly the student is pulled. | back |  |
| 22 | *Say aloud:* What does a soft label say that a hard label does not? *Answer:* Which other tokens are nearly right, and how nearly. | recap |  |
| 23 | *What this leaves open:* How is one step done, and what if the teacher shows only its text? | open |  |
| 24 | *Math:* To see the factor, and the reason for it, press Show the math. | door: scale |  |
| | **6. Turn the temperature yourself** | | 1490 to 1512 |
| 25 | *Math:* All the math of this story is under Show the math. | opens with the picture `soft-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: how the internals of a teacher are matched (the next story names it), and the word "KL divergence" in the main stream. It is the name of a formula, so it is under "Show the math", and the main stream says "the loss compares the two distributions".
