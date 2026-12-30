# Script: What happens in one training step? (#99)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch03_pretraining.md, section 3 "One training step". The last column gives the lines in that file.
Story: `#step`, the fourth story of "Pretraining".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Forward, backward, update** | | 352 to 360 |
| 1 | Forward: run the batch through the model, compute the loss, and keep what every layer computed, its activations. | opens with the picture `three-parts`, forward |  |
| 2 | Backward: go from the loss back to every weight. The result is one gradient number per weight. | backward |  |
| 3 | Update: move each weight a small step against its gradient. Then the next batch. | update |  |
| | **2. Backward costs twice as much** | | 362 |
| 4 | In one layer, the forward pass is one matrix product. | opens with the picture `step-cost`, once |  |
| 5 | The backward pass needs two: one for the gradient of the layer's own weights, and one to pass the gradient on to the layer below. | twice |  |
| 6 | So a full training step costs about three forward passes. | three |  |
| 7 | *Math:* To see both products written out, press Show the math. | door: products |  |
| | **3. The weights are there before the first step** | | 364 to 368 |
| 8 | Where do the weights come from? They are created before the loop starts. Building the model gives every weight its first value. | opens with the picture `before-the-loop`, build |  |
| 9 | Then the loop runs. Only the first forward pass runs before any update. | around |  |
| 10 | Every later one reads the weights that the last update left behind. | later |  |
| | **4. Always in this order** | | 370 to 378 |
| 11 | First, set the learning rate. Second, the forward pass and the loss. Third, zero the old gradients, then the backward pass. | opens with the picture `five-operations`, rate, pass, zero |  |
| 12 | Fourth, clip the gradient. Fifth, the optimiser step, which changes the weights. | clip, step |  |
| 13 | Getting the order wrong fails silently. Clipping after the optimiser step does nothing. | silent |  |
| | **5. Zero the old gradients** | | 378, 575 to 582 |
| 14 | Each new gradient is added to whatever is already stored for that weight. | opens with the picture `zero-first`, adds |  |
| 15 | *Guess:* What happens if the old gradients are never set to zero? |  |  |
| 16 | They add up forever. This step's gradient is added to the last step's, and no error appears. | forever |  |
| | **6. A gradient hundreds of times too large** | | 588 to 608 |
| 17 | In a normal batch the sequences are about different things. Their gradients point in different directions, and they partly cancel. | opens with the picture `outlier`, cancel |  |
| 18 | A page that is one token repeated 2,000 times is wrong in the same way at every position. Nothing cancels. | same |  |
| 19 | One such step can undo thousands of good ones. | undo |  |
| | **7. Cap the length, keep the direction** | | 610 to 627 |
| 20 | Take two weights with a gradient of 30 and 0.4. The length of that gradient is about 30, and the limit is 1. | opens with the picture `clipping`, long |  |
| 21 | Norm clipping divides both numbers by 30. The step is short, and it points the same way. | norm |  |
| 22 | Value clipping cuts only the first number. Now the step points somewhere else. So norm clipping is the standard choice. | value |  |
| 23 | *Math:* To see how the length is measured, press Show the math. | door: norm |  |
| 24 | *Say aloud:* Why is the gradient clipped after the backward pass and before the update? *Answer:* Before the backward pass there is no gradient, and after the update the damage is done. | recap |  |
| 25 | *What this leaves open:* The update turns a gradient into a change of the weights. What is the best rule for that? | next |  |
| | **8. Put a step in order yourself** | | 370 to 378 |
| 26 | *Math:* All the math of this story is under Show the math. | opens with the picture `order-a-step` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
The gradients of single sequences, the loss curve and the values in the weights are drawn for the eye.
Left out: activation checkpointing and gradient accumulation, which belong to the story on memory; dropout and label smoothing, which belong to the story on overfitting; the second cause of an outlier and the feedback loop.
