# Script: A world to act in: the memory assistant (#208)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch05b_rl_environments.md, section "The whole chapter in one story"; section 1 "What an environment is". The last column gives the lines in that file.
Story: `#memory-assistant`, the first story of the new place "RL environments".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. When the task takes thirty steps** | | 37 to 48 |
| 1 | For 17 plus 26, the prompt, the answer and the score are all easy. | opens with the picture `env-steps`, sum |  |
| 2 | Fixing a bug takes thirty steps: read files, run tests, edit, run again. | bug |  |
| 3 | So what is the prompt? What does the policy act on, and what does it see back? When is the attempt over, and who says whether it went well? | ask |  |
| 4 | Somebody has to build the answers to these questions. What they build is called an environment. | world |  |
| | **2. The memory assistant** | | 50 to 54 |
| 5 | A made-up user talks to an assistant in several separate conversations. The assistant never sees an earlier one again. | opens with the picture `env-assistant`, talk |  |
| 6 | What it has instead is a note store, with tools: save a note, search the notes, forget a note. | store |  |
| 7 | Afterwards it is asked questions, each in a fresh conversation. | ask |  |
| | **3. Five kinds of question** | | 56 to 62 |
| 8 | Recall: the user said a fact once, and the assistant answers with it. | opens with the picture `env-kinds`, recall |  |
| 9 | Updating: the user has moved to Leeds. The old city is now the wrong answer. | update |  |
| 10 | Forgetting: the user asked for a fact to be forgotten. So it is gone from the store, and never appears again. | forget |  |
| 11 | Volunteering: asked about pad thai, the assistant brings up the peanut allergy without being asked. | volunteer |  |
| 12 | Abstaining: the user never said it. So the right answer is: you haven't told me. | abstain |  |
| | **4. The seven parts** | | 110 to 122 |
| 13 | The task set is the collection of tasks: here, 2,000 made-up users. The starting state is an empty note store. | opens with the picture `env-parts`, tasks |  |
| 14 | The actions are what the policy may do: use a tool, or reply. The observations are what it is shown after each action. | acts |  |
| 15 | The limits say when an attempt is cut off. The grader turns a finished attempt into a number, the reward. | end |  |
| 16 | And the sandbox is the sealed place where the tools run. | box |  |
| | **5. Only the policy learns** | | 124 to 126 |
| 17 | Everything else is written by people, and stays fixed during training. | opens with the picture `env-learns`, fixed |  |
| 18 | *Guess:* By mistake, the grader pays for a long answer. What does the policy learn? | mistake |  |
| 19 | To write long answers. A mistake in the environment is learned as if it were the task. | long |  |
| 20 | *Say aloud:* What is an environment? *Answer:* Everything in the training loop that is not the policy. | recap |  |
| 21 | *What this leaves open:* The parts are named. What happens in one attempt? | open |  |
| | **6. Sort the parts yourself** | | 110 to 122 |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: the glossary's other names for the same words, which would only add names, and the Markdown figures.
The home page gets a new place, "RL environments", under Feedback, after "Post-training by judging". `pictures/world.js` also holds the small kit that the other pictures of this lane use.
