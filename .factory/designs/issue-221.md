# Script: How others build them, and what goes wrong (#221)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch05b_rl_environments.md, section 6 "How the open tools and frontier teams do it"; section 7 "What goes wrong, and what it looks like". The last column gives the lines in that file.
Story: `#task-folder`, after "What the run bought, and why it stopped".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. A task is a folder** | | 814 to 856 |
| 1 | In the open tool Harbor, a task is a folder: the instruction, a recipe for the container, the limits, a solution, and the tests. | opens with the picture `oth-folder`, folder |  |
| 2 | The agent works on the instruction inside the container. The tests are not there, so it cannot read or edit them. | during |  |
| 3 | Only when it has stopped are the tests copied in. They write one number, the reward, and the container is deleted. | after |  |
| | **2. Tens of thousands of tasks** | | 880 to 922 |
| 4 | Nobody writes 20,000 tasks by hand. One agent proposes a task, one builds it, one attacks its grader, and a strong model tries it. | opens with the picture `oth-thousands`, hand |  |
| 5 | *Guess:* A sandbox crashes in the middle of an episode. What reward does the episode get? | crash |  |
| 6 | None. A zero would lower the mean of its group, and blame the policy for what the machine did. | none |  |
| 7 | And if a strong model scores zero on every attempt, usually the task is broken. One benchmark score went from 42% to 95% after the graders and the tasks were repaired. | zero |  |
| | **3. The same at every size** | | 925 to 935 |
| 8 | What stays the same at every size: the seven parts, the cheat tests, and the bound on every episode. | opens with the picture `oth-same`, same |  |
| 9 | And the rule that the policy learns exactly what is paid for. | paid |  |
| 10 | How the largest closed labs build their training environments is not public. | closed |  |
| | **4. What you see, and the likely cause** | | 944 to 963 |
| 11 | The reward rises, and the score on the tasks set aside does not. Then the policy found a hole in the grader, or memorised the tasks. | opens with the picture `oth-symptoms`, hole |  |
| 12 | Every episode scores the same from the first step. Then the tool calls are not being parsed, so no tool runs. | every |  |
| 13 | The policy stops improving while its weights keep changing. Then the server is writing with old weights. | old |  |
| 14 | *Say aloud:* The reward rises, and the score on the tasks set aside does not. What do you do first? *Answer:* Read twenty transcripts with a high reward. | recap |  |
| 15 | *What this leaves open:* The model is trained. What does it cost to use it? | open |  |
| | **5. Find the cause yourself** | | 944 to 963 |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: the second toolchain, the separate verifier, the counts of the published runs, and the symptoms that earlier stories already tell. The chapter says the counts were read through a summary, so no story quotes them.
The last topic has no math, so it has no math line.
