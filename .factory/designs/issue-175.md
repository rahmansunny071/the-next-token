# Script: The loop: write, score, compare, update (#175)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch05_rl_alignment.md, section "The question". The last column gives the lines in that file.
Story: `#judge-loop`, the first story of "Post-training by judging".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. No answer key** | | 40 to 54 |
| 1 | After copying, the model answers in the right format. But one time the answer may be careful, and the next time careless. | opens with the picture `loop-nokey`, twice |  |
| 2 | Nobody can write the one correct reply to: explain what a mutex is. | nobody |  |
| 3 | But a person can say which of two answers is better in a few seconds. And a program can check whether a sum is right. | pick |  |
| 4 | So how does a judgement become an update to the weights? | turn |  |
| | **2. Two models** | | 56 to 67 |
| 5 | The policy is the model that writes the answers. It is the model being improved. It starts as the model that learned by copying. | opens with the picture `loop-models`, policy |  |
| 6 | The reward model is a second model. It reads a prompt and a finished answer, and gives one number: the reward. | reward |  |
| 7 | Only the policy is the product. The reward model exists to help train it. | product |  |
| | **3. Write, score, compare** | | 69 to 78 |
| 8 | The policy writes three answers to the same prompt. | opens with the picture `loop-score`, write |  |
| 9 | The reward model scores them: 4, 7 and 5. | score |  |
| 10 | What is usual for this prompt? The average, about 5.3. That number is the baseline. | usual |  |
| 11 | Compare each answer with the usual. The result is its advantage. | compare |  |
| 12 | *Math:* To see the three advantages, press Show the math. | door: advantage |  |
| | **4. The update** | | 79 to 94 |
| 13 | The loss of copying makes a text more likely. Take that same loss for each answer, and multiply it by the answer's advantage. | opens with the picture `loop-update`, sft |  |
| 14 | The answer above the usual becomes more likely. | up |  |
| 15 | The answer below the usual gets the same update with its sign flipped. It becomes less likely. | down |  |
| 16 | The answer near the usual is left almost alone. | still |  |
| 17 | Only the policy changes. The reward model does not. | who |  |
| 18 | *Math:* To see the strength of each update, press Show the math. | door: update |  |
| | **5. What goes wrong with this loop** | | 96 to 104 |
| 19 | Writing answers is the slow part. And after one update they are thrown away, because an older policy wrote them. | opens with the picture `loop-wrong`, thrown |  |
| 20 | *Guess:* The reward model likes longer answers a little too much. What happens after thousands of rounds? | guess |  |
| 21 | The policy learns to please the reward model, and not people. Answers grow long, flattering and padded, and their scores keep rising. This is reward hacking. | hack |  |
| 22 | And the usual is a rough guess, from three answers. | rough |  |
| 23 | *Say aloud:* How does a judgement train the policy? *Answer:* Write, score, compare with the usual, and make the better answers more likely. | recap |  |
| 24 | *What this leaves open:* Where does the reward model get its idea of better? | open |  |
| | **6. Be the reward model yourself** | | 69 to 104 |
| 25 | *Math:* All the math of this story is under Show the math. | opens with the picture `loop-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: the table of what PPO, DPO and GRPO keep, and the chart that chooses between them (the story that compares the methods shows them), and the reference and the value model (each is introduced by the story that needs it).
The third answer of the last topic, the padded one, is made up after the chapter's "long, flattering and padded". The other two are the chapter's.
