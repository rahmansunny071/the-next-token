# Script: Preference data: from a pick to a probability (#176)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch05_rl_alignment.md, section 1 "Preference data and reward models". The last column gives the lines in that file.
Story: `#preference`, after "The loop".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Comparing is easier than writing** | | 141 to 145 |
| 1 | Ask ten experts to write the ideal answer to a hard question. You get ten different answers, and a long wait. | opens with the picture `pref-easier`, ten |  |
| 2 | Show them two answers, and ask which is better. They answer in seconds, and mostly agree. | two |  |
| | **2. One row of preference data** | | 147 to 156 |
| 3 | One row holds a prompt, two answers, and which one won. The prompt is: explain what a mutex is. | opens with the picture `pref-row`, prompt |  |
| 4 | Answer A calls it a lock that lets only one thread at a time into a section of code. Answer B calls it a kind of variable used in programs. | both |  |
| 5 | A is preferred. A is the winner, and B is the loser. | won |  |
| | **3. How the rows are collected** | | 156 to 165 |
| 6 | Choose prompts that look like what users will send. | opens with the picture `pref-collect`, prompts |  |
| 7 | Sample two or more answers for each from the model that learned by copying. | sample |  |
| 8 | Several people compare the same pair, following written guidelines. | raters |  |
| 9 | If 2 of 3 people prefer A, the target can be 0.67 instead of 1. | soft |  |
| 10 | *Guess:* One person ranks four answers at once. How many pairs is that? | rank |  |
| 11 | Six pairs, for one read of the prompt. They are kept together in one batch, or the model would see the same answers again and again and memorise them. | pairs |  |
| 12 | *Math:* For the count of the pairs, press Show the math. | door: pairs |  |
| | **4. From a pick to a probability** | | 167 to 181 |
| 13 | Training needs a number to push on. So assume that every answer has a hidden score, its reward, and that people prefer the higher one, with some noise. | opens with the picture `pref-rule`, hidden |  |
| 14 | With equal scores, it is a coin flip. | even |  |
| 15 | One point higher, and it is preferred about three times in four. | one |  |
| 16 | With a difference of 1.5, about 82 of 100 people would pick the first. | more |  |
| 17 | *Math:* To see the rule, the Bradley-Terry model, press Show the math. | door: rule |  |
| | **5. Only the difference matters** | | 179 to 181 |
| 18 | Scores of 2.0 and 0.5 give 82 of 100. | opens with the picture `pref-shift`, low |  |
| 19 | Add a hundred to both, and it is still 82. | high |  |
| 20 | *Say aloud:* How does a pick become a number to train on? *Answer:* Each answer gets a hidden score. The difference of the two scores gives the probability of the pick. | recap |  |
| 21 | *What this leaves open:* But the score is hidden. Which model can learn it? | open |  |
| 22 | *Math:* To check that nothing changes, press Show the math. | door: shift |  |
| | **6. Move the scores yourself** | | 167 to 181 |
| 23 | *Math:* All the math of this story is under Show the math. | opens with the picture `pref-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: "about the same" as a third choice for a rater, sampling from different checkpoints, and dropping the pairs that raters disagree on (the story keeps the soft label).
