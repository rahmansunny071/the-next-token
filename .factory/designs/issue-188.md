# Script: A model in place of the raters, and a constitution (#188)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch05_rl_alignment.md, section 5 "RLAIF and constitutional AI". The last column gives the lines in that file.
Story: `#judge`, after "DPO in use, and what it gives up".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. A model in place of the raters** | | 1173 to 1189 |
| 1 | Comparisons made by people are slow, expensive and inconsistent. So ask a strong model which of two answers is better. | opens with the picture `judge-swap`, slow |  |
| 2 | This changes who picks. It does not change how the policy is trained. The picks go to PPO or to DPO, as before. | same |  |
| 3 | It has a ceiling: the policy cannot become better than the judge can recognise. | ceiling |  |
| 4 | And a risk. If the judge likes answers that sound confident, the policy learns to sound confident. | circle |  |
| | **2. A written list of principles** | | 1190 to 1205 |
| 5 | A constitution is a written list of principles. It gives the judge something explicit to go by. | opens with the picture `judge-list`, list |  |
| 6 | Here the model is asked about a bridge. It answers: the bridge was completed in 1887. | first |  |
| 7 | The principle is: say when you are not sure. The model criticises its own answer. It is not certain of the year. | critique |  |
| 8 | So it rewrites it: the bridge was completed in the late 1880s, and I am not certain of the exact year. | revise |  |
| 9 | The policy is trained on the rewritten answer, by copying. The first answer is thrown away. | sft |  |
| | **3. Then it compares** | | 1206 to 1220 |
| 10 | Next, the model writes two answers to each new prompt, and judges which one follows the principles better. | opens with the picture `judge-compare`, two |  |
| 11 | No person writes or compares an answer. People write the constitution, and check the result. | people |  |
| 12 | So the values are written down in plain language, where they can be read, argued about and changed. | plain |  |
| | **4. How the judge is asked** | | 1221 to 1243 |
| 13 | Read the probability of A and of B. 0.8 against 0.2 says more than a bare A. | opens with the picture `judge-ask`, soft |  |
| 14 | *Guess:* Judges favour the answer that is shown first. How can that be cancelled? | ask |  |
| 15 | Ask again with the two swapped, and take the average. Then drop the pairs that end close to 0.5. | swap |  |
| 16 | Before you trust a judge, run it on a few hundred pairs that people have labelled. Does it agree with them as often as they agree with each other? | check |  |
| 17 | *Say aloud:* When a model makes the picks, what changes, and what stays the same? *Answer:* Only who makes the picks changes. The training stays the same. | recap |  |
| 18 | *What this leaves open:* For some tasks nobody has to be asked at all. What if a program can check the answer? | open |  |
| | **5. Catch the judge yourself** | | 1221 to 1243 |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: the exact wording of the judge's prompt, and the names of the two published phases.
The judge's agreement strip and the three pairs of the last topic are drawn to show the idea. The chapter gives no such pairs.
