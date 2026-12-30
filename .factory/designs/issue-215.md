# Script: Test it before any GPU (#215)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch05b_rl_environments.md, section 3 "Building one". The last column gives the lines in that file.
Story: `#before-gpu`, after "From paper to a program: the sandbox and the grader".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Scripts in place of the model** | | 495 to 503 |
| 1 | The honest script does the task correctly. It must get the highest reward. If it does not, the grader is wrong. | opens with the picture `tst-scripts`, honest |  |
| 2 | The do-nothing script ends at once. It must get a low reward. | idle |  |
| 3 | Each cheat has a script too. It must score below honest play, by a fixed margin. | cheats |  |
| | **2. The world itself** | | 504 to 508 |
| 4 | Run two episodes, one after the other. The second must see nothing of the first. | opens with the picture `tst-world`, two |  |
| 5 | Run the same task with the same seed twice. The observations and the reward must be the same. | same |  |
| 6 | Run a script that never stops. It must be cut off. | stop |  |
| 7 | And send garbage text as a turn. Back comes a readable error, and no crash. | junk |  |
| | **3. Then a real model** | | 510 to 513 |
| 8 | Now run a strong model on 20 tasks, and read every transcript. This finds what scripts cannot. | opens with the picture `tst-model`, read |  |
| 9 | *Guess:* The strong model fails one task on every attempt. What is more likely? | fails |  |
| 10 | The task is broken. Perhaps it has two right answers, or a tool that nobody could follow. | broken |  |
| 11 | Then run the starting policy on a few hundred tasks. If it solves almost none, or almost all, the task set needs changing. | share |  |
| | **4. One package for two uses** | | 515 to 528 |
| 12 | The same environment should serve evaluation and training. So it is packaged: a task set, a way to run one episode, and a grader. | opens with the picture `tst-package`, pack |  |
| 13 | *Say aloud:* What must the honest script score, and what must each cheat score? *Answer:* The honest script gets the highest reward. Each cheat scores below it, by a fixed margin. | recap |  |
| 14 | *What this leaves open:* The environment passes its tests, and nothing has been trained. What happens beside the GPU? | open |  |
| | **5. Find the fault yourself** | | 495 to 508 |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: hand-made final states with known scores, and the four public libraries, which are a table of names. One of them, Harbor, comes in the last story.
The rewards in the pictures and in the last topic are made up to show the idea. The real ones come in the story of the real run.
