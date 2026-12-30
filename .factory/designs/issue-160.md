# Script: The student, and data that a model writes (#160)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch04_post_training.md, section 4 "Distillation and synthetic data". The last column gives the lines in that file.
Story: `#student`, after "Soft labels".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. One step** | | 1514 to 1544 |
| 1 | The teacher reads a batch of text, and its scores are kept. The student reads the same text. | opens with the picture `student-step`, both |  |
| 2 | The loss has one part that pulls the student toward the teacher's distribution, and one part that ties it to the true next token. That matters where the teacher is wrong. | mix |  |
| 3 | The backward pass runs through the student only. | back |  |
| 4 | Both must have the same vocabulary, because their scores are compared token by token. | vocab |  |
| 5 | *Math:* To see the loss written out, press Show the math. | door: loss |  |
| | **2. Where the student comes from** | | 1546 to 1565 |
| 6 | A student can be a smaller model that was pretrained on its own. Or it can be the teacher, with blocks removed. | opens with the picture `student-origin`, ways |  |
| 7 | *Guess:* One such student is GPT-2 small with 6 of its 12 blocks. How much smaller is it? | guess |  |
| 8 | A third. The blocks are halved, but the embedding table does not shrink. 124.4 million parameters become 81.9 million. | third |  |
| 9 | *Math:* To count both models, press Show the math. | door: distil |  |
| | **3. What the teacher costs** | | 1566 to 1585 |
| 10 | The teacher runs forward only. For GPT-2 small and its student, that is 34 percent of the step. | opens with the picture `student-cost`, small |  |
| 11 | With a teacher of 4 billion parameters and a student of GPT-2 small's size, it is 92 percent. | large |  |
| 12 | But the teacher never changes. So it can run once, and its 20 largest probabilities are stored for every position. Little is lost. | store |  |
| 13 | *Math:* To see the arithmetic, and the storage, press Show the math. | door: cost |  |
| | **4. When the teacher shows only its text** | | 1587 to 1602 |
| 14 | Often there are no scores to be had. The teacher returns only text, or it has a different vocabulary. | opens with the picture `student-text`, api |  |
| 15 | Then the student is trained on the text the teacher wrote, with ordinary SFT. This is the most common form in practice. | plain |  |
| 16 | Each position now shows one choice, not a ranking. More text makes up for it. | more |  |
| | **5. A filter on a model's own attempts** | | 1603 to 1619 |
| 17 | The model that writes the data can even be the student itself. The filter is what makes it work. | opens with the picture `student-filter`, self |  |
| 18 | Take 1,000 problems whose answers a program can check. Sample 100 attempts for each. Suppose 12 in 100 pass. | tries |  |
| 19 | That leaves 12,000 verified solutions to train on. Nobody showed the model a correct answer. It found them by trying. | kept |  |
| 20 | *Math:* To see the count, press Show the math. | door: rejection |  |
| | **6. From a few prompts to a dataset** | | 1621 to 1634 |
| 21 | Start from real prompts, say 300. A model writes 20 variations of each. The numbers here are made up, to show the shape. | opens with the picture `student-pipe`, seed |  |
| 22 | A strong model writes 4 replies to each: 24,000 candidates. A check lets 9,000 pass. | answer |  |
| 23 | Then comes cleaning: remove near-duplicates, and cap how often one phrasing repeats. 7,500 are left. | clean |  |
| 24 | Train on them, and measure on real data, never on data that a model wrote. | measure |  |
| 25 | *Math:* To see every step with its count, press Show the math. | door: pipe |  |
| | **7. What goes wrong** | | 1636 to 1646 |
| 26 | The student repeats the mistakes of the teacher. It was trained to. | opens with the picture `student-wrong`, copies |  |
| 27 | A generator has habits, such as starting with Certainly. The student learns them, and more uniformly than the teacher had them. | habits |  |
| 28 | If models are trained again and again on the outputs of the last one, each round loses some of the rare cases. So keep real data in the mix. | rare |  |
| 29 | *Say aloud:* Why does a student need a filter on its own attempts? *Answer:* Without one, it can at best equal the model that wrote the data. With one, it is trained only on that model's best outputs. | recap |  |
| 30 | *What this leaves open:* A program could score those attempts. What if the score itself trained the model? | open |  |
| | **8. Run the pipeline yourself** | | 1621 to 1634 |
| 31 | *Math:* All the math of this story is under Show the math. | opens with the picture `student-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: feature distillation beyond its name in the last story, calibration (chapter 8 has it), the licence of a teacher, and prompt distillation, which the story of the real run already shows as the line that the student never sees.
