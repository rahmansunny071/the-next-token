# Script: What is the best rule for a step? (#100)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch03_pretraining.md, section 3 "One training step". The last column gives the lines in that file.
Story: `#adamw`, the fifth story of "Pretraining".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. The gradient is an estimate** | | 614 to 630 |
| 1 | Gradient descent moves the weights the opposite way of the gradient. The learning rate is the stride length. | opens with the picture `estimate`, down |  |
| 2 | But the gradient is computed on one batch, and not on all the data. A different batch would have given a slightly different direction. | noise |  |
| 3 | The rule that turns a gradient into a step is called the optimiser. Plain gradient descent has two problems, and each one has its own fix. | names |  |
| 4 | *Math:* To see the simplest step as a formula, press Show the math. | door: descent |  |
| | **2. First problem: the step zigzags** | | 632 to 638 |
| 5 | The loss is usually steep in some directions and nearly flat in others, like a long narrow valley. | opens with the picture `valley`, walls |  |
| 6 | The steepest way down points almost straight at the opposite wall. So plain descent bounces from wall to wall, and creeps along the floor. | bounce |  |
| 7 | Most of the movement is wasted. | waste |  |
| | **3. Momentum remembers the direction** | | 640 to 652 |
| 8 | Say the gradient across the valley is plus 10, then minus 10, then plus 10. Along the valley it is a steady 1. | opens with the picture `averaging`, gradients |  |
| 9 | Momentum keeps a running average of the recent gradients, and steps along that. | average |  |
| 10 | Across the valley the values cancel, and settle at about 0.5. Along the valley the average climbs to 1. | cancel, stays |  |
| 11 | The step now points mostly down the valley. | follow |  |
| 12 | *Math:* To see the running average as a formula, press Show the math. | door: momentum |  |
| | **4. Second problem: one stride for every weight** | | 656 to 674 |
| 13 | The embedding of a common token is updated in almost every batch, and the embedding of a rare token only now and then. | opens with the picture `two-scales`, common, rare |  |
| 14 | Take one weight whose gradients are typically of size 100, and another whose gradients are typically 0.01. | sizes |  |
| 15 | With one stride for both, the second moves ten thousand times less. | moves |  |
| 16 | So keep a second running average, of the size of each weight's gradients, and divide each step by it. Now both weights move the same distance. | divide |  |
| 17 | *Math:* To see the stride of each weight, press Show the math. | door: scale |  |
| | **5. Adam uses both, and corrects the start** | | 676 to 705 |
| 18 | Adam uses both ideas: momentum for the direction, and a stride for each weight. The stride per weight, on its own, is called RMSProp. | opens with the picture `adam`, both |  |
| 19 | Both averages start at zero. That zero is a placeholder, and not a measurement, but it is blended in as if it were real. | zero |  |
| 20 | So the first step would be about three times too large, just when the model knows least. | large |  |
| 21 | Bias correction divides each average by the share of real history it has seen. As the steps go by, the correction fades away. | correct |  |
| 22 | *Math:* To see the first step worked out, press Show the math. | door: adam |  |
| | **6. Weight decay holds back overfitting** | | 707 to 715 |
| 23 | A model can push its training loss down by memorising the examples it was shown. Then it does worse on new text. This is called overfitting. | opens with the picture `decay`, memorise |  |
| 24 | A regulariser is anything added to training to hold that back. | regulariser |  |
| 25 | Memorising tends to need large weights. So weight decay shrinks every weight a little toward zero on every step. | large |  |
| 26 | A weight that the data keeps pushing up stays large. A weight that grew to fit a few examples drifts back down. | earn |  |
| | **7. Keep the decay outside** | | 717 to 733, 735 to 744 |
| 27 | The old way puts the decay inside the gradient. But Adam divides everything in the gradient by the size of that weight's gradients, and the decay with it. | opens with the picture `outside`, inside |  |
| 28 | So two equal weights can shrink at rates a hundred times apart. | apart |  |
| 29 | AdamW takes the Adam step first, and then shrinks the weight directly. Now every weight loses the same share of its value. | after |  |
| 30 | *Math:* To see both ways with numbers, press Show the math. | door: adamw |  |
| 31 | *Say aloud:* Which failure does each part of AdamW answer? *Answer:* Momentum answers the zigzag. The stride per weight answers the different scales. Bias correction answers the empty start. And the W keeps weight decay outside. | recap |  |
| 32 | *What this leaves open:* Adam keeps two extra numbers for every weight. How much memory does a training step need? | next |  |
| | **8. Switch each idea on yourself** | | computed in the page |
| 33 | *Math:* All the math of this story is under Show the math. | opens with the picture `valley-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
The valley is a loss that is steep across and nearly flat along; every path on it is computed with the rule of its optimiser, and momentum, scale and bias correction at the chapter's 0.9 and 0.999. The points under "Weight decay" are drawn for the eye.
Left out: Nesterov momentum, the other optimisers (SGD with momentum, Lion, Sophia, LARS and LAMB), and which weights decay is not applied to.
