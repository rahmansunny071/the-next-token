# Script: What do you check when a run breaks? (#112)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch03_pretraining.md, section 11 "When a run breaks: the order to check". The last column gives the lines in that file.
Story: `#break`, the seventeenth story of "Pretraining".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Three ways a run can fail** | | 1676-1683 |
| 1 | A run can fail in three ways. It diverges: the loss shoots up, or becomes "not a number". It oscillates: the loss bounces without improving. Or it stalls long before the model is good. | opens with the picture `ways-to-fail`, diverges, oscillates, stalls |  |
| 2 | Do not start by changing the model. Check the data first, then the loss, then the first loss, then the optimiser, and the architecture last. | order |  |
| 3 | That order goes from cheap and likely to expensive and unlikely. Most failures are in the data. | reason |  |
| | **2. First, the data** | | 1684-1690 |
| 4 | Print the minimum, the maximum and the mean of a few batches. An infinity here means the problem is upstream of the model, and no tuning will fix it. | opens with the picture `check-the-data`, values |  |
| 5 | If the loss falls to nearly zero within a few steps, the answer is reaching the input. The causal mask is missing, or the targets were not shifted by one position, so the model only has to copy. | leak |  |
| 6 | Then turn a batch back into text, and read it. The target at each position must be the next token. | read |  |
| | **3. Then, the loss** | | 1691-1709 |
| 7 | The loss expects logits. If it is handed probabilities, it applies the softmax a second time. The loss still goes down, so the mistake is silent until evaluation. | opens with the picture `check-the-loss`, twice |  |
| 8 | And the log of zero is minus infinity. One probability that rounds to zero, and it spreads through the whole backward pass. | zero |  |
| 9 | The cure is to compute the loss from the logits in one operation, and never a softmax followed by a log. | fused |  |
| 10 | *Math:* To see every way to get "not a number", press Show the math. | door: nan-sources, door: clamping |  |
| | **4. The first loss is known** | | 1710-1718 |
| 11 | Before any learning, every token should get the same probability. For GPT-2 small, that is a first loss of 10.82. | opens with the picture `the-first-loss`, even |  |
| 12 | *Guess:* Your first loss is higher. What is the model doing? |  |  |
| 13 | It is confident and wrong before it has learned anything. Give the last layer smaller weights to start with, so that the logits start near zero. | higher |  |
| 14 | Lower is a warning too. Random weights have no way of knowing answers, so perhaps a checkpoint was loaded. | lower |  |
| 15 | Then print the spread of the activations at a few depths. It should stay within a factor of 2 or 3. If it dies out or explodes, the first weights are wrong, or a normalisation layer is missing. | spread |  |
| 16 | *Math:* To see where that first loss comes from, press Show the math. | door: first-loss-known |  |
| | **5. What the curve tells you** | | 1719-1729 |
| 17 | Wild swings in the first steps, then "not a number": the learning rate is too high. Divide it by 3 to 10. | opens with the picture `read-the-curve`, high |  |
| 18 | A straight line that never bends toward a plateau: the learning rate is too low. Multiply it by 3 to 10. | low |  |
| 19 | A transformer that diverges within the first 500 to 2,000 steps: there is no warm-up. Add it. | warm |  |
| 20 | A loss that goes down but stays jittery: the running average of each weight's gradient sizes has too short a memory. | jitter |  |
| 21 | *Math:* To see how long that memory is, press Show the math. | door: short-memory |  |
| | **6. Last, the architecture** | | 1730-1751 |
| 22 | The architecture comes last: a missing normalisation, missing residual connections, or a model too large for its data and compute. | opens with the picture `check-the-layers`, last |  |
| 23 | And a falling loss does not say which layers are learning. The last few can fit the data, while the early ones stay near their random starting values. | late |  |
| 24 | So for each layer, divide the size of the update by the size of the weights. A ratio of about 0.001 is healthy. | ratio |  |
| 25 | *Math:* To see what else to log, press Show the math. | door: numbers-to-log |  |
| | **7. One case, worked** | | 1752-1763 |
| 26 | Take a small network for a yes-or-no task. After 120 steps, its loss becomes "not a number". It has no clipping and no warm-up. | opens with the picture `one-case`, symptom |  |
| 27 | Check every batch for bad values. Check that the first loss is 0.69. Print the gradient norm at every step. Lower the learning rate. And only then change the optimiser. | checks |  |
| 28 | *Guess:* What is the most likely cause? |  |  |
| 29 | The log of zero. The network turns its logit into a probability. When the logit becomes large, that probability rounds to exactly 1, and the loss takes the log of 1 minus 1. | cause |  |
| 30 | The fix is a loss that takes the logit directly. | fix |  |
| 31 | *Math:* To see the case step by step, press Show the math. | door: the-case |  |
| 32 | *Say aloud:* Why is the data checked first? *Answer:* It is cheap to check, and most failures are there. | recap |  |
| 33 | *What this leaves open:* A pretrained model continues text. How does it learn to do what it is asked? | next |  |
| | **8. Break the loss yourself** | | 1691-1709 |
| 34 | *Math:* All the math of this story is under Show the math. | opens with the picture `break-the-loss` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
The loss curves, the bars of the first probabilities and the first losses above and below 10.82 are drawn for the eye.
"Turn a batch back into text" stands for the chapter's "decode a batch", because the inference story gives "decode" another meaning.
Left out: statistics computed on the wrong split, the list for a deep transformer, and the table "One training step, start to finish", whose rows are the stories before this one.
