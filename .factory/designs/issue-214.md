# Script: From paper to a program: the sandbox and the grader (#214)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch05b_rl_environments.md, section 3 "Building one". The last column gives the lines in that file.
Story: `#sandbox`, after "Be the cheater, before the policy is".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Five pieces** | | 400 to 411 |
| 1 | The task loader reads or generates the tasks. The environment class holds the state of one episode. | opens with the picture `bld-pieces`, load |  |
| 2 | Each tool is a function. It takes arguments, changes the state, and returns text. | tools |  |
| 3 | The parser turns the policy's text into: this tool, these arguments. Or it returns a readable error. | parse |  |
| 4 | And the grader returns the reward, with the value of each term separately. | grade |  |
| | **2. The sandbox** | | 446 to 461 |
| 5 | The tools may run code that the policy wrote. And the policy is rewarded for finding shortcuts. | opens with the picture `bld-sandbox`, run |  |
| 6 | So each episode gets a container of its own: no secrets inside, no network, and limits on memory, disk and time. | seal |  |
| 7 | *Guess:* A repository is copied in, from just before a bug was fixed, with its whole history. What can the policy read there? | hist |  |
| 8 | The fix. It is still there, one commit later. | fix |  |
| | **3. Who plays the user?** | | 463 to 473 |
| 9 | A fixed script is free, and the same every time. But it cannot react to what the policy says. | opens with the picture `bld-user`, script |  |
| 10 | A model reacts naturally. But it costs a call per turn, and sometimes it gives the answer away. | model |  |
| 11 | Recorded conversations are realistic. But the policy's replies do not change what the user says next. | real |  |
| | **4. The grader, in layers** | | 475 to 484 |
| 12 | Cheap and certain checks run first. Is there a final answer, in the required place? If not, scoring stops. | opens with the picture `bld-layers`, form |  |
| 13 | Then the outcome. Does the answer match? Is the forgotten fact gone from the store? | out |  |
| 14 | Then the checks before the judge: no list of guesses, and no forbidden value. | pre |  |
| 15 | Only what code cannot decide goes to the judge model. | judge |  |
| | **5. When a grader fails** | | 486 to 493 |
| 16 | A judge is a network call, and network calls fail. Decide beforehand what a missing score means. | opens with the picture `bld-fails`, net |  |
| 17 | If the failed term carries the main signal, drop the episode. A made-up zero would teach the wrong thing. | drop |  |
| 18 | If it is only a side check, count the term as zero. The episode trains on its other terms. | side |  |
| 19 | *Say aloud:* Why does the judge model run last? *Answer:* Because the checks in code are cheap and certain, and the judge is expensive and uncertain. | recap |  |
| 20 | *What this leaves open:* The program is written. How do you know that it is right? | open |  |
| | **6. Send an answer through yourself** | | 475 to 484 |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: the Python skeleton, whose pieces the first picture shows as boxes, and the property table of the sandbox beyond what is said.
The five answers of the last topic are made up. Which layer ends each of them follows the chapter's list of layers.
