# Script: The backward pass and a dead unit (#57)

Built from this script on the maintainer's word to go with the recommended choices.
Sources: `ch00_preliminaries.md`, sections 2, 3 and 5; GPT-2 small's size from `ch02_transformer.md`, section 10. The last column gives the line in chapter 0. "Joined" means that the words between the chapter's own phrases are mine.
Story: `#backward`, the third story of "How anything learns". It starts from the question the small network leaves open: which way should each weight move?

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. How wrong, as one number** | | |
| 1 | The small network said 1.1 and the right answer was 2. To improve it we need "how wrong" as a single number, the loss. | Both numbers on a line, and the gap between them. | 157 |
| 2 | For predicting a number, the usual choice is the squared error. Squaring makes the loss positive whichever side the error is on, and punishes large errors more than small ones. | A square grows on the gap, moves to the other side, shrinks and grows. | 159, 165 |
| 3 | Here the loss is 0.405. | The loss is written beside the square. | 168 |
| | **2. One slope at a time** | | |
| 4 | Gradient descent needs a slope for every weight. The obvious way to get one is to nudge that weight slightly, run the forward pass again, and see how much the loss moved. | 0.5 becomes 0.501, dots run forward, the loss becomes 0.4041. | 228, 302 |
| 5 | That is one forward pass per weight. GPT-2 small has about 124 million weights, so a single step of learning would cost about 124 million forward passes. | A count of forward passes. | 228, joined with GPT-2 small in place of the chapter's billion weights |
| 6 | Backpropagation gets all of the slopes for the cost of about one extra pass. | One run forward, one run back. | 230 |
| | **3. The error walks back** | | |
| 7 | Start at the loss and walk back. The output is 1.1 and should be 2. The slope there is minus 0.9: the output is too low, and raising it lowers the loss. | −0.9 appears at the output. | 254 to 262 |
| 8 | Each weight of the output neuron multiplies one hidden value, so its slope is minus 0.9 times that value. The first gets minus 1.8. The second hidden value was 0, so that weight gets 0. The bias gets minus 0.9. | Each slope lands beside its weight. | 264 to 268 |
| 9 | To keep going backward, the error is sent back through the same weights. Minus 0.9 times 0.5 is minus 0.45. Minus 0.9 times minus 1 is 0.9. | The error travels along each line. | 270 to 274, 340 |
| 10 | At ReLU, the error is multiplied by the slope of ReLU. The first unit was positive, so its slope is 1, and minus 0.45 passes. The second was negative, so its slope is 0, and its signal has been cut to zero. | × 1 and × 0; the second turns grey. | 276 to 282 |
| 11 | In the first layer, a weight's slope is the error that arrives at its neuron, times the input it multiplies. That gives minus 0.45 and minus 0.9. The second neuron's weights get 0 and 0. | The last slopes land. | 284 to 292 |
| 12 | That is every gradient, from one backward walk. | Every slope swells in turn. | 294 |
| | **4. Taking the step** | | |
| 13 | With a learning rate of 0.1, subtract a tenth of each gradient. | The slopes go, and the weights change. | 306 to 313 |
| 14 | *Guess:* Now run the forward pass on the new weights. The output was 1.1, and the right answer is 2. The new output is... (closer to 2 / no closer to 2) | | 315, joined |
| 15 | The output is 1.73, with a loss of 0.036, down from 0.405. | A run forward. | 315 |
| 16 | A second step brings the loss to 0.0002. | Another step and another run. | 315 |
| 17 | Notice also what did not change: the weights of the second neuron. Its unit was off for this example, so it learned nothing from it. | The second neuron and its weights swell. | 324 |
| | **5. A dead unit** | | |
| 18 | A unit whose input is negative has slope 0, passes nothing backward, and so receives no instruction to change. | A dot on the flat part of ReLU; the error reaches it and goes out. | 136 |
| 19 | If that is true for every training example, the unit is dead and stays dead. | Every example lands on the flat part. | 136 |
| 20 | *Say aloud:* Why did the weights of the second neuron get a gradient of zero? | | question 10 of "Check yourself", reworded |
| 21 | *Answer:* Its input was negative. ReLU has slope 0 there, so the signal was cut to zero. | The walk back through the second unit, again. | 276 to 282 |
| 22 | *What this leaves open:* Here the error came back through one hidden layer. What happens to it on the way back through many? | One layer, then many. Leads to #58. | 296, joined |
| | **6. Try one step.** No voice. The learning rates 0.01, 0.1, 0.3 and 1.0 of the chapter's table. | | 317 to 322 |

Doors: the squared error and the rules for any layer; every gradient by hand; the finite-difference check.

A number to know about: the exact loss after one step at 0.1 is 0.0355, which rounds to 0.035. The chapter says 0.036, which is the loss of the output once it is rounded to 1.73. The page shows the chapter's 0.036.
