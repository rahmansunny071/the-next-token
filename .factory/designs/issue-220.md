# Script: What the run bought, and why it stopped (#220)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch05b_rl_environments.md, section 5 "A real environment, from design to result". The last column gives the lines in that file.
Story: `#what-it-bought`, after "A real environment: its reward, its cheats and what broke".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. The score** | | 735 to 757 |
| 1 | The headline score is the average of the five categories, on 300 tasks that were set aside. The model started at 52.9. | opens with the picture `bot-score`, start |  |
| 2 | After 50 steps it had 54.5. After 150 steps, 56.4. After 300 steps, 57.7. | rise |  |
| 3 | *Guess:* Up to step 150, which category gained more? | where |  |
| 4 | Forgetting. It rose 18 points. A leak was priced at 1.0, the largest number in the reward. Recall did not move. | forget |  |
| | **2. Paid one way, reported another** | | 758 to 770 |
| 5 | The reward counted the share of all questions. Forgetting was 15% of them, and volunteering 11%. | opens with the picture `bot-weigh`, all |  |
| 6 | In the headline score, each of the five categories is 20%. | fifth |  |
| 7 | So both versions were run for 50 more steps. One reached 56.7, and the other 57.2. | both |  |
| 8 | But two runs that differ only in their random draws can differ by about 1.5 points. So a gap of 0.5 does not show which version is better. | noise |  |
| 9 | *Math:* To see both rewards on one episode, press Show the math. | door: weigh |  |
| | **3. Why the score stopped rising** | | 771 to 777 |
| 10 | From step 200 to step 300 the score rose only half a point. | opens with the picture `bot-stopped`, half |  |
| 11 | Searches missed a note that had been saved, 26% to 50% of the time. If none of the 8 attempts finds it, the group is flat. | miss |  |
| 12 | And the policy became too careful. Under this reward, I don't know is safe. | careful |  |
| | **4. A tool did more** | | 779 to 789 |
| 13 | Search tools that find more lifted the score from 51.8 to 57.9, on the development tasks, with no training at all. | opens with the picture `bot-tool`, tool |  |
| 14 | That is more than 300 steps of reinforcement learning bought. | more |  |
| 15 | So look at the tools before training the model. It is often the cheapest place to fix a failure. | look |  |
| 16 | *Say aloud:* Why could more steps not fix the searches? *Answer:* No attempt found the note, so all 8 scored the same. A flat group teaches nothing. | recap |  |
| 17 | *What this leaves open:* This was one small run. What changes at a larger scale? | open |  |
| | **5. Read the run yourself** | | 737 to 757 |
| 18 | *Math:* The math of this story is under Show the math. | opens with the picture `bot-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: the settings of the run, which belong to the stories of the training step, and its cost in dollars. The scores of the two versions are in the math panel.
The gains 6.1 and 4.8 in the picture of the tools are the differences of the chapter's scores.
