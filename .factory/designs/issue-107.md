# Script: Which settings do you tune first? (#107)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch03_pretraining.md, section 7 "Choosing the hyperparameters". The last column gives the lines in that file.
Story: `#tuning`, the twelfth story of "Pretraining".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Settings the optimizer never touches** | | 1218 to 1222 |
| 1 | Parameters are learned by the optimizer. | opens with the picture `two-kinds-of-number`, params |  |
| 2 | Hyperparameters are chosen by a person before training starts, and the optimizer never touches them. They decide how learning happens, not what is learned. | hyper |  |
| | **2. Start with the learning rate** | | 1233 to 1245 |
| 3 | Spend the budget from the top of the list down. The learning rate comes first. A factor of 2 or 3 either way can separate a run that converges from one that diverges or stalls. | opens with the picture `tuning-order`, rate |  |
| 4 | Then the batch size, which moves together with the rate. Then weight decay, and dropout. | next3 |  |
| 5 | Warm-up must be there, but its exact length barely matters. Depth and width come late, because every value is a new model trained from scratch. The shape of the schedule comes last. | last |  |
| | **3. The range test** | | 1266 to 1275 |
| 6 | One short run can locate the usable learning rates. Start from a tiny rate, and raise it steadily, over a few hundred to a thousand batches. | opens with the picture `range-test`, raise |  |
| 7 | At first the loss is flat: no learning. Then it falls. Then it shoots up: the rate is too high. | curve |  |
| 8 | Take the peak rate just before the loss turns upward. The test takes minutes. | pick |  |
| | **4. Grid or random?** | | 1277 to 1281 |
| 9 | Now search the settings together. Grid search tries every combination of a few values. Here it takes 9 runs. | opens with the picture `grid-or-random`, grid |  |
| 10 | Suppose the learning rate matters, and weight decay does not. Then the 9 runs test only 3 different learning rates. | only3 |  |
| 11 | Random search draws every setting at random for each run. 9 runs test 9 different learning rates, for the same budget. | random |  |
| 12 | *Math:* To see how the cost of a grid multiplies, press Show the math. | door: grid-cost |  |
| | **5. Stop the bad runs early** | | 1295 to 1310 |
| 13 | A bad setting usually shows itself early. So start 27 settings, and train them all for a short time. | opens with the picture `successive-halving`, start |  |
| 14 | Keep the best third, and train those three times as long. Repeat until one is left. This is called successive halving. | thirds |  |
| 15 | Training all 27 to the end would cost about 6.7 times as much. | cost |  |
| 16 | It relies on one assumption: a setting that is ahead early is still ahead late. | risk |  |
| 17 | *Math:* To see the steps of every round, press Show the math. | door: halving |  |
| | **6. Learn from the runs already done** | | 1283 to 1293, 1314 |
| 18 | Bayesian optimization uses the results so far to choose the next setting: close beside the best one, or in a gap where no run has been done. | opens with the picture `search-that-learns`, bayes |  |
| 19 | Population-based training changes the settings during training. The worst quarter copy the weights and settings of one of the best, and then change those settings a little at random. | population |  |
| | **7. Was the winner only lucky?** | | 1334 to 1336 |
| 20 | Try 50 settings that are all truly worth 0.90. By luck alone, the best of them will show about 0.92. | opens with the picture `lucky-winner`, fifty |  |
| 21 | So retrain the winner with several random seeds, usually 5, and report the mean and the spread. | seeds |  |
| 22 | And choose with one set of data, the validation set. The test set is looked at once, at the end. A set that has been used to make choices is no longer a fair judge of them. | sets |  |
| | **8. When one run is all you can afford** | | 1371 to 1373 |
| 23 | GPT-2 small is a size at which a search is affordable. Twenty trials are 60 accelerator-hours, and with early stopping far fewer. | opens with the picture `carry-up`, small |  |
| 24 | When one run takes 140 accelerator-days, nobody does it fifty times. The search is done on small models and short runs, and the settings are carried up. | large |  |
| 25 | *Say aloud:* Why is random search better than a grid? *Answer:* Usually only a few settings matter. With the same runs, random search tries more values of the ones that do. | recap |  |
| 26 | *What this leaves open:* The settings are chosen. Now the step has to run on real hardware. How many bits does each number need? | next |  |
| | **9. Search yourself** | | 1247, 1279 to 1310 |
| 27 | *Math:* All the math of this story is under Show the math. | opens with the picture `search-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
The nine random runs, the range-test curve, the runs behind the Bayesian picture and the 50 scores are drawn for the eye.
Left out: the settings that keep a standard value, Hyperband and ASHA, acquisition functions, leakage and cross-validation, the worked budget of 24 accelerator-hours, and the list of what a tuning report contains.
