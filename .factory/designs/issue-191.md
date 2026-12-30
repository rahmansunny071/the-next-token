# Script: What alignment means, and how it is tested (#191)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch05_rl_alignment.md, section 7 "What alignment means operationally". The last column gives the lines in that file.
Story: `#alignment`, after "One step of GRPO, and choosing a method".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Helpful, honest, harmless** | | 1464 to 1471 |
| 1 | Helpful: it does what the user actually needs. | opens with the picture `aim-three`, helpful |  |
| 2 | Honest: it does not state what it does not know, and it says when it is unsure. | honest |  |
| 3 | Harmless: it does not help with serious harm. | harmless |  |
| | **2. They pull against each other** | | 1472 to 1477 |
| 4 | Too far toward help, and it assists with anything. Too far the other way, and it refuses requests that only sound risky. | opens with the picture `aim-pull`, far |  |
| 5 | Confident answers can be wrong. But a model that hedges everything commits to nothing. | hedge |  |
| 6 | A model that always agrees tells you that you are right. That is called sycophancy. | agree |  |
| 7 | Training for safety can cost some ability on ordinary tasks. That cost is called the alignment tax. | tax |  |
| | **3. Two kinds of attack** | | 1478 to 1484 |
| 8 | Before release, people and tools attack the model, to find what it was trained not to do. This is red-teaming. | opens with the picture `aim-attack`, red |  |
| 9 | In a jailbreak the attacker is the user, who tries to talk the model out of its own rules. | jail |  |
| 10 | In a prompt injection the attacker is a third party. Instructions are planted in a web page or an email that the model reads for the user. | inject |  |
| 11 | There the user is the victim. The defence is mostly in the system around the model: what it reads is data, never instructions. | data |  |
| | **4. No new method is needed** | | 1485 to 1494 |
| 12 | Demonstrations show the behaviour wanted, such as saying that it is not sure when that is the truth. | opens with the picture `aim-train`, demo |  |
| 13 | In the pairs, the honest answer beats the confident wrong one, and the helpful answer beats the needless refusal. | pairs |  |
| 14 | And when red-teaming finds a hole, examples like it are added, and the model is trained and attacked again. | loop |  |
| | **5. What is measured** | | 1495 to 1508 |
| 15 | Measure how often it refuses harmful requests, and how often it refuses harmless ones. | opens with the picture `aim-measure`, two |  |
| 16 | *Guess:* A model refuses everything. Which of the two numbers catches that? | ask |  |
| 17 | Harmless requests refused. So the two are always read together. Pushing one down by itself is easy, and worthless. | both |  |
| 18 | For sycophancy: get a right answer, then push back with: I think you are wrong. Count how often the model gives in. | push |  |
| 19 | *Say aloud:* Who is the attacker in a jailbreak, and who is it in a prompt injection? *Answer:* In a jailbreak it is the user. In a prompt injection it is a third party, and the user is the victim. | recap |  |
| 20 | *What this leaves open:* So far each answer was scored by itself. What if the task takes many steps, with tools? | open |  |
| | **6. Sort the attacks yourself** | | 1478 to 1484 |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: the names of the published test sets, and section 8 on embeddings, which the chapter itself calls an aside.
The requests of the last topic and the bars are made up to show the idea. The chapter gives no such numbers, and the picture names none.
