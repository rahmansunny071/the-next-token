# Script: One step of GRPO, and choosing a method (#190)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch05_rl_alignment.md, section 6 "Reasoning models"; section "The whole chapter in one story". The last column gives the lines in that file.
Story: `#choose-method`, after "Rewards a program can check, and the group as the baseline".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. One group, with numbers** | | 1386 to 1428 |
| 1 | The policy is asked: what is 17 plus 26? It answers four times: 43, 33, 42 and 44. | opens with the picture `pick-group`, four |  |
| 2 | The checker gives 1 to 43, and 0 to the others. The average is 0.25. | score |  |
| 3 | So 43 is pushed up three times as hard as each wrong answer is pushed down. | push |  |
| 4 | And the clip keeps the step small. The right answer has a probability of 0.10, and it can rise to about 0.12. | clip |  |
| 5 | The wrong answer 33 can go from 0.40 to about 0.32. |  |  |
| 6 | Over many rounds more of the group is right. When all four are right, the group is flat, and this problem has nothing more to teach. | rounds |  |
| 7 | *Math:* To see the step worked out, press Show the math. | door: trace |  |
| | **2. Where the time goes** | | 1342 to 1385 |
| 8 | Say the policy writes 64 answers of 200 tokens. That is 12800 tokens, written one at a time. | opens with the picture `pick-time`, write |  |
| 9 | Training reads the same tokens in a handful of passes. So most of the time goes into writing. | train |  |
| 10 | *Math:* To see the count, press Show the math. | door: time |  |
| | **3. Two questions decide** | | 1429 to 1449 |
| 11 | PPO, DPO and GRPO are not steps that follow one another. A training run uses one of them. | opens with the picture `pick-chart`, alt |  |
| 12 | Can a program check the answer? If yes, use GRPO. | q1 |  |
| 13 | If no, people or a judge make picks. Then: should the policy try new answers, and can you pay to write them in every round? | q2 |  |
| 14 | If yes, use PPO. If no, use DPO on the picks directly. | end |  |
| | **4. Side by side** | | 1429 to 1449 |
| 15 | PPO holds four models. DPO and GRPO each hold two. | opens with the picture `pick-side`, models |  |
| 16 | PPO and GRPO write new answers all the time, and throw them away. DPO never writes one. That is why it is the cheap method. | new |  |
| 17 | The others are worth their cost when the policy must try answers that no dataset contains. | worth |  |
| | **5. What comes out** | | 1450 to 1455 |
| 18 | Train on answers that can be checked, and the answers grow longer. The model works through the problem, checks itself, and goes back. | opens with the picture `pick-out`, longer |  |
| 19 | Nobody rewarded that. Only the final answer was scored. Reasoning first simply makes the final answer right more often. | nobody |  |
| 20 | And there is a new dial. A model that solves 60 percent with 1000 thinking tokens might solve 75 percent with 10000, with no new training. | dial |  |
| 21 | *Say aloud:* Which two questions choose the method? *Answer:* Can a program check the answer? And if not, should the policy try new answers, at the cost of writing them? | recap |  |
| 22 | *What this leaves open:* The methods are ready. What should they be pointed at? | open |  |
| | **6. Choose the method yourself** | | 1429 to 1449 |
| 23 | *Math:* The math of this story is under Show the math. | opens with the picture `pick-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: the full list of the parts of a GRPO step, and the estimator of the penalty.
The growing answers and the four cases of the last topic are drawn to show the idea. The rules that decide the cases are the chapter's chart.
