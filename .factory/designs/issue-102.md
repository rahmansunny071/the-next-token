# Script: How is overfitting held back? (#102)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch03_pretraining.md, section 3 "One training step" · ch03_pretraining.md, section 4 "Batch size, learning rate, warm-up". The last column gives the lines in that file.
Story: `#overfitting`, the seventh story of "Pretraining".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. The gap tells** | | 771 to 779 |
| 1 | Measure the loss twice: on the training data, and on data held out from training. A low training loss and a much higher held-out loss mean overfitting. | opens with the picture `two-losses`, over |  |
| 2 | If both are high, the model is held back too much, or it is too small. This is called underfitting. | under |  |
| 3 | If both are close and acceptable, leave it. | good |  |
| | **2. Dropout: do not trust any single unit** | | 391 to 407, 415 |
| 4 | A network that fits its training data too closely does it in fragile ways. One unit learns to correct another's mistake on a few examples. | opens with the picture `drop-units`, pair |  |
| 5 | Dropout picks a random share of the activations on each step, and sets them to zero. Here 2, 4, 6 and 8 lose the second and the fourth. | drop |  |
| 6 | The ones that are left are doubled, so that the layer above still sees about the same total. | scale |  |
| 7 | On the next step a different pair is dropped. So each unit has to be useful on its own. | again |  |
| 8 | *Math:* To see the scaling worked out, press Show the math. | door: dropout |  |
| | **3. Where GPT-2 small drops values** | | 417 to 425 |
| 9 | GPT-2 small drops one value in ten: on the embeddings, on the attention weights, and on the output of each part before it joins the stream. | opens with the picture `dropout-places`, embed, attention, outputs |  |
| 10 | In its 12 blocks that makes 37 places. When the model is used, all 37 are switched off. | count |  |
| 11 | A large pretraining run usually sets dropout to 0. It sees each token about once, and a model cannot memorise what it sees only once. | large |  |
| | **4. A target that asks for certainty** | | 427 to 445 |
| 12 | The usual target puts all the probability on the true token. | opens with the picture `certain-target`, hard |  |
| 13 | Then more confidence always lowers the loss, at 0.9 and at 0.99. The model is never told that it is sure enough. | falls |  |
| 14 | Label smoothing takes a little off the true token and shares it among the others. With four tokens, the target can be 0.9 and three times 0.033. | smooth |  |
| 15 | *Math:* To see the smoothed target as a formula, press Show the math. | door: smoothing |  |
| | **5. Now there is a best place to stop** | | 447 to 464 |
| 16 | With the usual target, more confidence always lowers the loss. | opens with the picture `smoothed-loss`, hard |  |
| 17 | *Guess:* With the smoothed target, which probability on the true token gives the lowest loss? |  |  |
| 18 | It is 0.9. A model that says 0.999 is charged as much as one that says 0.5. | lowest |  |
| 19 | Label smoothing belongs more to classification and translation. In next-token prediction the text itself shows several acceptable tokens. | use |  |
| 20 | *Math:* To see the losses in a table, press Show the math. | door: smoothed |  |
| | **6. Stop at the turn** | | 871 to 892 |
| 21 | On a small dataset, the training loss keeps falling while the held-out loss turns and rises. | opens with the picture `early-stop`, turn |  |
| 22 | Early stopping measures the held-out loss every so often, and keeps a copy of the best weights so far. | checks |  |
| 23 | It stops when the loss has not improved for a set number of checks, here three, and returns the saved copy. | stop |  |
| 24 | In large pretraining the held-out loss is normally still falling when the budget runs out. | last |  |
| 25 | *Math:* To see every check in a table, press Show the math. | door: patience |  |
| 26 | *Say aloud:* Why does dropout help on new text? *Answer:* Each unit has to be useful on its own, because any partner can be missing on the next step. | recap |  |
| 27 | *What this leaves open:* Now the rule of the step is complete. How much text should one step see? | next |  |
| | **7. Set the smoothing yourself** | | 447 to 456 |
| 28 | *Math:* All the math of this story is under Show the math. | opens with the picture `smoothing-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
The bars and the curves of training and held-out loss are drawn for the eye, without numbers. Both losses in the last picture are computed for four tokens, as in the chapter's table.
Left out: the thinned copies of the network, data augmentation, L1, how the regularisers interact (Dropout with BatchNorm, the budget), and the three cases where label smoothing is the wrong tool.
