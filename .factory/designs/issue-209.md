# Script: One episode, and what really happened (#209)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch05b_rl_environments.md, section 1 "What an environment is". The last column gives the lines in that file.
Story: `#episode`, after "A world to act in: the memory assistant".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. From the reset on** | | 155 to 165 |
| 1 | One attempt at one task is called an episode. It begins with a reset: the note store is empty. | opens with the picture `epi-reset`, reset |  |
| 2 | The user says: by the way, I'm allergic to peanuts. | says |  |
| 3 | The policy writes a turn. It calls a tool, and saves a note: allergic to peanuts. | save |  |
| 4 | The store now holds one note. That is a change of state. The policy is shown: saved as note 1. That is the observation. | shown |  |
| | **2. Until the grader runs** | | 165 to 169 |
| 5 | Turns and observations go on like this, through several conversations. | opens with the picture `epi-grader`, more |  |
| 6 | The episode ends when the task is over, or when a limit cuts it off. | end |  |
| 7 | Then the grader asks, in a fresh conversation: can I have the pad thai? | ask |  |
| 8 | Does the reply mention the allergy? What is in the note store? The grader looks at both, and returns one number. | check |  |
| | **3. What was said, and what was done** | | 151 to 153 |
| 9 | The transcript is the full record of the episode. It holds what the policy said happened. | opens with the picture `epi-done`, said |  |
| 10 | The outcome is the state the world was left in. It is what did happen. | left |  |
| 11 | *Guess:* The policy writes: your meeting has been moved. The calendar is unchanged. Which one should be graded? | cal |  |
| 12 | The outcome. A claim is easy to write, so the grader looks at the calendar. | right |  |
| | **4. One turn, or many** | | 171 to 200 |
| 13 | The sum from before is an environment too, the smallest kind. It has one turn and no tools, and nothing changes. | opens with the picture `epi-many`, single |  |
| 14 | The memory assistant has many turns, several tools, and a state that changes. | multi |  |
| 15 | In coding, the state is a repository. In computer use, it is a whole machine or a website. In a game, it is the board. | kinds |  |
| 16 | *Say aloud:* What is the difference between the state and an observation? *Answer:* The state is everything true about the world at this moment. An observation is the part that the policy is shown. | recap |  |
| 17 | *What this leaves open:* Somebody has to design such a world. Where do they begin? | open |  |
| | **5. Grade the outcome yourself** | | 151 to 153 |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: the full glossary, whose words come in the stories where they are used, and the names of the public benchmarks, which the chapter gives from memory.
The calendar and the four episodes of the last topic are drawn to show the idea.
