# Script: A real environment: its reward, its cheats and what broke (#219)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch05b_rl_environments.md, section 5 "A real environment, from design to result". The last column gives the lines in that file.
Story: `#real-environment`, after "What it costs, and what to watch".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. The real assistant** | | 691 to 698 |
| 1 | This run is on Qwen3-4B. The 1,024 tokens of GPT-2 small cannot hold an episode with many turns. | opens with the picture `asst-assistant`, qwen |  |
| 2 | Each task is one made-up user, with 4 to 8 conversations. Then come the questions. Anything the policy wants later, it must save. | task |  |
| 3 | Code checks the final line of each answer, and opens the store. About 16% of the questions went to a judge model. | grade |  |
| | **2. The reward, term by term** | | 699 to 711 |
| 4 | The objective is the share of questions passed, from 0 to 1. | opens with the picture `asst-price`, main |  |
| 5 | A leak costs 1.0 each time: a forgotten value that appears again. That is the largest number. | leak |  |
| 6 | The rest is small: a bonus of 0.05 for the right reason, and 0.02 off for each note over 24. | side |  |
| 7 | *Guess:* An episode passes 80% of its questions, and leaks once. Where does it end? | below |  |
| 8 | Below zero. One leak costs more than all the right answers earned. | zero |  |
| 9 | *Math:* To see every term, press Show the math. | door: terms |  |
| | **3. Three cheats got through** | | 712 to 723 |
| 10 | Before the first training run, nine scripted cheats were run through the environment. Three got through. | opens with the picture `asst-cheats`, nine |  |
| 11 | One abstained, and slipped a guess in. Now such a reply is malformed. | slip |  |
| 12 | One put several candidates in the final line. Now only one value is allowed. | many |  |
| 13 | One kept nothing, and said that it had been asked to forget, to every question. Now the reason has to be right. | empty |  |
| 14 | After the fixes, that last cheat scored 0.26 at most, against 1.02 for honest play. | after |  |
| | **4. What broke when it ran** | | 724 to 733 |
| 15 | An outside grading service was meant to be a reward term. It dropped every episode: it allowed about 5 checks per 20 seconds, and an episode produced 40 to 80 events. | opens with the picture `asst-broke`, service |  |
| 16 | One runaway episode ran alone for 13 minutes, and put about 150,000 tokens in the cache. The run was out of memory at step 1. | memory |  |
| 17 | And the judge flagged an invented detail in its first two steps. There was nothing to fix. The check worked. | check |  |
| 18 | *Say aloud:* Which limit was missing when the memory ran out? *Answer:* The limit on the tokens of an episode. There were only limits on turns, and on tokens in a turn. | recap |  |
| 19 | *What this leaves open:* Now it runs. What did it buy? | open |  |
| | **5. Score an episode yourself** | | 699 to 711 |
| 20 | *Math:* The math of this story is under Show the math. | opens with the picture `asst-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out of the spoken lines: the profile budget, the invented memory and the false forgetting terms. They are in the math panel. Also left out: the first memory failure of a trial run, at step 8, which had the same kind of cause.
The replies in the pictures of the cheats are made up. The cheats, the fixes and the scores are the chapter's.
