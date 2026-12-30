# Script: What it costs, and what to watch (#218)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch05b_rl_environments.md, section 4 "Using one in training". The last column gives the lines in that file.
Story: `#episode-cost`, after "One reward at the end, and a turn at the start".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Waiting for tools** | | 614 to 620 |
| 1 | Writing the episodes takes most of the time, and the tools add to it. | opens with the picture `cst-time`, write |  |
| 2 | Say a tool takes two seconds, and is called twenty times in each of 64 episodes. One after another, that is 43 minutes of waiting. | tool |  |
| 3 | So many workers run at the same time. | par |  |
| 4 | *Math:* To see the count, press Show the math. | door: time |  |
| | **2. Memory while writing** | | 621 to 650 |
| 5 | While it writes, the server keeps the keys and values of every token, so that it does not compute them again. That store is called the cache. | opens with the picture `cst-memory`, keep |  |
| 6 | For GPT-2 small that is 37 kilobytes per token. An episode that fills its context of 1,024 tokens takes 38 megabytes. | small |  |
| 7 | So memory is not the problem there. The context is: a whole episode, with every tool result, must fit in it. | room |  |
| 8 | For Qwen3-4B it is the other way round. Its context is 32,768 tokens, and 8 episodes of that length take 39 gigabytes. | big |  |
| 9 | *Math:* To see both counts, press Show the math. | door: cache |  |
| | **3. The longest, not the average** | | 640 to 650 |
| 10 | *Guess:* The average episode has 2,500 tokens. Which episode do you plan the memory for? | opens with the picture `cst-longest`, avg |  |
| 11 | The longest one. A single episode that runs to 150,000 tokens takes 22 gigabytes by itself. | long |  |
| 12 | So bound every episode in tokens, and compute the memory for the bound. | bound |  |
| | **4. What to watch** | | 652 to 669 |
| 13 | Watch the objective term by itself. If the total reward rises and the objective stays flat, the policy is collecting shaping. | opens with the picture `cst-watch`, terms |  |
| 14 | Watch the share of flat groups, and the share of episodes that are cut off. | flat |  |
| 15 | The training reward jumps up and down by more than the policy improves. So score saved checkpoints on the tasks that were set aside. | held |  |
| 16 | And read twenty episodes. Reward hacking is usually obvious to a person within a minute, and invisible in the averages. | read |  |
| | **5. The same environment as an evaluation** | | 671 to 678 |
| 17 | With the tasks that were set aside, and no update, the environment is an evaluation. | opens with the picture `cst-evaluation`, eval |  |
| 18 | But the policy may have learned the grader's blind spots. Keep one grader that is never used as a reward. | blind |  |
| 19 | *Say aloud:* Why is the memory planned for the longest episode? *Answer:* Because one long episode can fill it by itself, whatever the average is. | recap |  |
| 20 | *What this leaves open:* What does all of this look like in one real project? | open |  |
| | **6. Fill the memory yourself** | | 614 to 650 |
| 21 | *Math:* The math of this story is under Show the math. | opens with the picture `cst-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out of the spoken lines: the memory the trainer needs for the scores of one episode. It is in the math panel. The name "KV cache" comes with inference, so here the store is only called the cache.
In the last topic every size is computed from the 147 KB per token of Qwen3-4B.
