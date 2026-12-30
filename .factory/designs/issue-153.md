# Script: What a low-rank change is (#153)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch04_post_training.md, section 3 "Parameter-efficient tuning: LoRA". The last column gives the lines in that file.
Story: `#rank`, after "A gentle run, and where copying stops".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Training every weight costs twice** | | lines 646 to 661 |
| 1 | Training holds four numbers for each weight: the weight, its gradient, and the two averages of Adam. That makes 16 bytes. | opens with the picture `rank-costs`, memory |  |
| 2 | GPT-2 small runs in a quarter of a gigabyte, and needs 2 gigabytes to train. A model of 4 billion weights runs in 8, and needs 64. | sizes |  |
| 3 | And every fine-tuned version is a whole model. Ten tasks are ten full files. | copies |  |
| 4 | So leave the pretrained weights frozen, and train a small number of new parameters beside them. | frozen |  |
| 5 | *Math:* To see both costs, press Show the math. | door: two-costs |  |
| | **2. What fine-tuning does to one matrix** | | lines 667 to 697 |
| 6 | Take one matrix of GPT-2 small, the query matrix. It has 768 rows of 768 numbers, 589,824 in all. | opens with the picture `rank-delta`, before |  |
| 7 | Fine-tuning moves every one of them a little. Write all the movements into a matrix of their own, the change. | change |  |
| 8 | The change is as large as the matrix itself. Does it really need that many numbers? | need |  |
| 9 | *Math:* To see the change as a formula, press Show the math. | door: the-change |  |
| | **3. What rank measures** | | lines 699 to 725 |
| 10 | Look at the rows. The second is the first times 2, and the third is the first times 3. One row is really there: rank 1. | opens with the picture `rank-three`, one |  |
| 11 | *Guess:* Here the third row is the first plus the second. What is the rank? | two |  |
| 12 | Two. Two rows carry information, and the third is built from them. | built |  |
| 13 | Here no row can be built from the others: rank 3, full rank. A matrix whose rank is much smaller than its size is low rank. | three |  |
| 14 | *Math:* To see the three matrices, press Show the math. | door: three-matrices |  |
| | **4. A low-rank matrix fits in fewer numbers** | | lines 725 to 767 |
| 15 | The rank 1 matrix has nine numbers. Six are enough to rebuild it: the one row that is really there, and three multipliers that say how large each row is. | opens with the picture `rank-store`, pair |  |
| 16 | At rank 2, keep the two real rows, and for each row of the matrix two multipliers. | two |  |
| 17 | The saving comes when the matrix is large. The matrix of 768 by 768 takes 589,824 numbers. At rank 8, the two smaller matrices take 12,288. | large |  |
| 18 | *Math:* To see both matrices rebuilt, and the count, press Show the math. | door: two-smaller |  |
| | **5. The one job of a rank 1 change** | | lines 769 to 788 |
| 19 | A rank 1 change does exactly one job. It checks the input for one pattern, and adds one fixed vector to the output, in proportion to how strongly the pattern is there. | opens with the picture `rank-job`, check |  |
| 20 | Whatever the input is, the output moves in the same direction. Only the size varies. | inputs |  |
| 21 | An input that does not match the pattern at all is left unchanged. | none |  |
| 22 | *Math:* To see the formula, and four inputs worked out, press Show the math. | door: one-job |  |
| | **6. The bet** | | lines 790 to 794 |
| 23 | A change of a higher rank does several of these jobs, each with its own pattern and its own vector. A full change to this matrix could hold 768. | opens with the picture `rank-bet`, many |  |
| 24 | LoRA bets that a new task needs only a few, perhaps 8 or 16. The model already knows the language and most of what the task needs. | few |  |
| 25 | The bet usually holds for teaching a format or a habit. It is weaker for a large body of new facts. | weaker |  |
| 26 | *Say aloud:* What does a rank 1 change do to an input? *Answer:* It checks for one pattern, and adds one fixed vector in proportion to the match. | recap |  |
| 27 | *What this leaves open:* How is such a change stored beside a frozen matrix, and how does it start? | open |  |
| | **7. Send an input through yourself** | | lines 769 to 788 |
| 28 | *Math:* All the math of this story is under Show the math. | opens with the picture `rank-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: the table of what each matrix of a block takes in and gives back (the stories on attention and the feed-forward network tell it), and the count at rank 1 is only under Show the math.
