# Script: One reward at the end, and a turn at the start (#217)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch05b_rl_environments.md, section 4 "Using one in training". The last column gives the lines in that file.
Story: `#delayed-credit`, after "Four programs and one training step".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. An episode as one row** | | 593 to 612 |
| 1 | An episode is one long sequence: the instructions, then the policy's turns and the observations in alternation. | opens with the picture `crd-row`, row |  |
| 2 | Only the tokens the policy wrote are trained. A mask marks them, like the one used in copying. | mask |  |
| 3 | The episode has one reward, so it has one advantage. That number is copied to every marked token. | adv |  |
| 4 | *Math:* To see the loss of the row, press Show the math. | door: row |  |
| | **2. Why the save gets credit** | | 593 to 612 |
| 5 | In conversation 1 the user mentions a peanut allergy, and the policy saves a note. Nothing rewards that at the time. | opens with the picture `crd-save`, save |  |
| 6 | Four conversations later the grader asks about pad thai. The reply is right only because the note exists. | later |  |
| 7 | So the reward is high, and every token the policy wrote in that episode becomes more likely. That includes the save. | all |  |
| 8 | Nobody wrote the rule: save allergies. The attempts that saved it answered more questions correctly. | rule |  |
| | **3. The useless turns** | | 593 to 612 |
| 9 | *Guess:* In conversation 3 there was also a pointless search. Does it get credit? | opens with the picture `crd-useless`, ask |  |
| 10 | Yes. One episode cannot tell the helpful turns from the rest. | same |  |
| 11 | Many episodes can. The pointless search appears in good and bad episodes alike, so its pushes up and down cancel. The save appears mostly in good ones. | many |  |
| 12 | That is why training needs groups, many tasks and small steps. | why |  |
| 13 | *Say aloud:* How does a save become more likely, when nothing rewarded it? *Answer:* It gets the advantage of its whole episode. And it appears mostly in the good ones. | recap |  |
| 14 | *What this leaves open:* This takes many episodes, and long ones. What does that cost? | open |  |
| | **4. Add up the episodes yourself** | | 593 to 612 |
| 15 | *Math:* The math of this story is under Show the math. | opens with the picture `crd-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: how the trainer cuts a long row into parts, which is a detail of the software.
The advantage, the attempts and the good and bad episodes in the pictures are made up to show the idea, and the last topic says so.
