# Script: The reward: the policy learns what is paid for (#212)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch05b_rl_environments.md, section 2 "Designing one". The last column gives the lines in that file.
Story: `#reward-terms`, after "The world of an episode: start, tools and limits".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Look at what happened** | | 301 to 317 |
| 1 | Grade the outcome, not the claim. Open the note store. Run the tests. Read the database. | opens with the picture `rwd-look`, claim |  |
| 2 | A policy that is trained on its own reports learns to report success. | learn |  |
| 3 | Use code where code can check, a judge model where it cannot, and people to check the judge. | who |  |
| 4 | And do not grade the path. A policy may find a better route. | path |  |
| | **2. A reward is made of terms** | | 318 to 330 |
| 5 | The objective term says whether the task was done. Here it is the share of questions answered correctly, between 0 and 1. | opens with the picture `rwd-terms`, main |  |
| 6 | A penalty is for something that must not happen, such as a forgotten fact that appears again. | minus |  |
| 7 | A small bonus pays for the right reason. A small budget charges for too many notes. | small |  |
| 8 | And a veto removes all the credit, when a cheat was detected. | veto |  |
| 9 | *Math:* To see the terms written out, press Show the math. | door: terms |  |
| | **3. The largest number moves first** | | 331 to 337 |
| 10 | *Guess:* One term is worth 1.0, and another 0.05. Which behaviour changes first? | opens with the picture `rwd-largest`, two |  |
| 11 | The one worth 1.0. It can put two episodes of a group a whole point apart. So it moves the weights about twenty times as hard. | first |  |
| 12 | The sizes are a statement of priorities. A penalty of 1.0 for a leak says: no amount of good recall buys back one leak. | say |  |
| 13 | *Math:* To see why, press Show the math. | door: twenty |  |
| | **4. Paying for steps on the way** | | 339 to 339 |
| 14 | Shaping means paying for steps on the way. It gives signal early, when the policy rarely finishes the task. | opens with the picture `rwd-shaping`, shape |  |
| 15 | But pay 0.1 for each successful tool call, and the policy learns to call tools. | calls |  |
| 16 | So keep every shaping term small beside the objective, and cap it. | cap |  |
| | **5. Weigh it like the score you report** | | 341 to 341 |
| 17 | Say you report the average of five categories, and the reward is the share of all questions answered. | opens with the picture `rwd-weigh`, report |  |
| 18 | Then a category with few questions counts for little in training, and for a fifth in the report. Decide which one you mean, and make them the same. | few |  |
| 19 | *Say aloud:* What does the policy learn from a reward? *Answer:* Exactly what is paid for. And the term with the largest size changes first. | recap |  |
| 20 | *What this leaves open:* What if the reward can be collected without doing the task? | open |  |
| | **6. Set the terms yourself** | | 318 to 339 |
| 21 | *Math:* The math of this story is under Show the math. | opens with the picture `rwd-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: nothing of the six rules. The table of graders is told in one line, because the story of the program shows the layers.
The two bars of five categories, and the three episodes of the last topic, are made up to show the idea. The real shares come in the story of the real run.
