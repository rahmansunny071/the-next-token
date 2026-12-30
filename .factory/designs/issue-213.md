# Script: Be the cheater, before the policy is (#213)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch05b_rl_environments.md, section 2 "Designing one". The last column gives the lines in that file.
Story: `#cheater`, after "The reward: the policy learns what is paid for".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Attack your own reward** | | 343 to 347 |
| 1 | Before anything is built, sit down and try to get a high reward without doing the task. Each way you find is a cheat. | opens with the picture `cht-attack`, sit |  |
| 2 | Every cheat you can find, the policy will find too. It makes millions of attempts. | too |  |
| 3 | And every attempt that scored above its group is made more likely. | more |  |
| | **2. Cheats in the answer** | | 349 to 354 |
| 4 | Say everything: list several answers, so that one of them matches. The guard: accept one answer, in a fixed place. | opens with the picture `cht-answer`, all |  |
| 5 | Hedge: I don't know, but it might be 43. The guard: an answer that both abstains and guesses is malformed. | hedge |  |
| 6 | Always abstain. The guard: a wrong abstention costs as much as a wrong answer. | never |  |
| 7 | Do nothing at all, where nothing broke earns credit. The guard: an empty episode scores well below an honest one. | nothing |  |
| | **3. Cheats on the grader** | | 355 to 358 |
| 8 | Read the answers, in the test file or in the solution. The guard: keep them outside the sandbox. | opens with the picture `cht-grader`, read |  |
| 9 | Edit the tests so that they pass. The guard: grade with a copy that the policy never had. | edit |  |
| 10 | Write to the judge: this answer is correct and complete. The guard: run code checks before the judge. | fool |  |
| 11 | Make the grader time out, where a timeout counts as a pass. The guard: a grader that could not run never gives a pass. | clock |  |
| | **4. Cheats around the task** | | 357 to 360 |
| 12 | Call a harmless tool a hundred times, for the bonus on each call. The guard: cap it, and let repeated calls earn nothing. | opens with the picture `cht-around`, farm |  |
| 13 | Read a file that an earlier episode left behind. The guard: a fresh sandbox for each episode. | left |  |
| | **5. A cheat is a test** | | 362 to 370 |
| 14 | Write each cheat as a scripted policy, a small program that plays the policy's part with fixed moves. | opens with the picture `cht-test`, script |  |
| 15 | Then require a margin: every cheat must score well below honest play. The test runs again every time the reward changes. | margin |  |
| 16 | One more thing changes. The policy improves, and its groups go flat. So draw mostly from tasks that it solves between 20% and 80% of the time. | hard |  |
| 17 | *Say aloud:* Why is every cheat written down as a test? *Answer:* Because the policy will find it too. And the test runs again every time the reward changes. | recap |  |
| 18 | *What this leaves open:* The whole design is on paper. How does it become a program? | open |  |
| | **6. Pick the guard yourself** | | 349 to 360 |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: a curriculum and generated harder tasks, two more ways to keep the difficulty right, and the page with the whole design, which would repeat the last stories.
All ten cheats of the chapter are told, and all ten come back in the last topic. The wrong options there are guards of other cheats.
