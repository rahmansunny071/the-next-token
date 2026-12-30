# Script: Should this be reinforcement learning at all, and which tasks (#210)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch05b_rl_environments.md, section "The whole chapter in one story"; section 2 "Designing one". The last column gives the lines in that file.
Story: `#worth-building`, after "One episode, and what really happened".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Five stages, and one of them trains** | | 73 to 87 |
| 1 | An environment is designed, built and tested. Then it is used to train, and to evaluate. | opens with the picture `fix-stages`, five |  |
| 2 | Only the fourth stage trains anything, and only the policy. The first three use no GPU. | one |  |
| 3 | Most of what goes wrong in training could have been caught in the third stage, for free. | free |  |
| | **2. Where is it cheapest to fix?** | | 227 to 238 |
| 4 | A model does something wrong. First look at the prompt. Perhaps it was not asked clearly. That takes minutes to fix. | opens with the picture `fix-cheapest`, prompt |  |
| 5 | Then look at the tools. A search that never finds the note cannot be fixed by training. That takes hours. | tools |  |
| 6 | Then examples. If you can write the right behaviour, the model can copy it. That takes days. | sft |  |
| 7 | Reinforcement learning in an environment comes last. It takes weeks, and GPU time for every step. | rl |  |
| | **3. When it is worth it** | | 240 to 240 |
| 8 | It is worth its cost when the right actions cannot be written down, and the result can be checked. | opens with the picture `fix-worth`, when |  |
| 9 | The memory assistant is such a case. No rule says when to save a note. But a program can check whether the fact was remembered. | mem |  |
| | **4. Tasks that are solved sometimes** | | 242 to 255 |
| 10 | Tasks come from a dataset with answers, from a program, from a model whose tasks are then filtered, or from real use. | opens with the picture `fix-sometimes`, from |  |
| 11 | *Guess:* The policy tries one task 8 times. When does the group teach something? | some |  |
| 12 | When some succeed and some fail. A task that is always solved, or never, gives a flat group. It teaches nothing. | flat |  |
| | **5. A good set of tasks** | | 256 to 259 |
| 13 | Cover every behaviour you care about, in the proportions you care about. | opens with the picture `fix-good`, cover |  |
| 14 | Vary them. A thousand tasks that differ only in the numbers teach one trick. | vary |  |
| 15 | And set some aside that the policy never trains on. On the others, the reward can rise by memorising them. | held |  |
| 16 | *Say aloud:* When is reinforcement learning the right place for a fix? *Answer:* When nobody can write the right behaviour, but a program can tell whether it happened. | recap |  |
| 17 | *What this leaves open:* The tasks are chosen. What can the policy do in them, and when does it have to stop? | open |  |
| | **6. Choose where to fix it yourself** | | 227 to 240 |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: the advice to have one right answer, or a grader that accepts all the right ones, which the story of the tests tells.
The four cases of the last topic are made up from the "When it fits" column of the chapter's table.
