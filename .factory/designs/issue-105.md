# Script: How do you choose a recipe you can only train once? (#105)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch03_pretraining.md, section 5 "Scaling laws". The last column gives the lines in that file.
Story: `#ladder`, the tenth story of "Pretraining".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Hundreds of choices, one full run** | | 1002 to 1004 |
| 1 | A recipe for pretraining is hundreds of choices: the architecture, the optimizer settings, the mix of data, the schedule. | opens with the picture `one-full-run`, choices |  |
| 2 | You could test each one by training the full model twice, once each way. But a full run costs weeks on a thousand accelerators. | twice |  |
| 3 | That can be afforded about once. And the choices have to be made before it starts. | once |  |
| | **2. The scaling ladder** | | 1006 to 1016 |
| 4 | So train small models, which are cheap. Pick a few sizes of run, each several times more compute than the last. These are the rungs of the ladder. | opens with the picture `ladder-rungs`, rungs |  |
| 5 | Train the recipe on every rung, and fit a curve through the losses. That curve is the scaling law for this recipe. | fit |  |
| 6 | Follow it out to the compute of the full run, and read off the loss it predicts. | extend |  |
| 7 | Do the same for a second recipe. The one with the better curve goes into the real model. The numbers here are made up. | second |  |
| | **3. Why one small run is not enough** | | 1018 |
| 8 | On a tiny model, recipe C beats recipe A. | opens with the picture `curves-cross`, small |  |
| 9 | *Guess:* Which one would you train at full size? |  |  |
| 10 | One small run is not enough to say. The curves may cross, and a choice that wins on a tiny model can lose on a large one. | cross |  |
| 11 | Several rungs show the direction of each curve. Trust a recipe when it wins on every rung, and its curve is still the lower one where the full run will be. | trust |  |
| | **4. What the ladder cannot see** | | 1022 |
| 12 | The prediction extends a curve beyond the points it was fitted on. | opens with the picture `ladder-blind`, gap |  |
| 13 | An instability that appears only at large scale is invisible on the ladder. So is a dataset that runs out, and has to be repeated. | events |  |
| 14 | That is why the top rung is made as large as the budget allows, and why the prediction is checked against the full run afterwards. | top |  |
| | **5. The compute multiplier** | | 1024 to 1043 |
| 15 | At the same compute, one recipe reaches a loss of 0.407, and the other 0.375. Is a gap of 0.03 a lot? That is hard to judge. | opens with the picture `read-sideways`, gap |  |
| 16 | So compare the compute it takes to reach the same loss. Recipe A needs 1,000 units. Recipe B needs 250. | target |  |
| 17 | Divide the first by the second, and you get four. That is the compute multiplier of B over A. | divide |  |
| 18 | Compute is what is paid for. So the better recipe is worth as much as owning four times the hardware. | hardware |  |
| 19 | *Math:* To see the multiplier worked out on both curves, press Show the math. | door: multiplier |  |
| | **6. Reading a chart of finished models** | | 1060 to 1076 |
| 20 | Results are often published as one chart: loss against compute, with one dot for each model. The numbers here are made up. | opens with the picture `frontier-chart`, axes |  |
| 21 | The good corner is the bottom left: a low loss, for little compute. | corner |  |
| 22 | Models C, D and I spent more than P, and did worse. They are beaten outright. | beaten |  |
| 23 | E and G are better than P, and paid 10 and 50 times the compute for it. When no other model is both better and cheaper, a model is on the Pareto frontier. | frontier |  |
| 24 | Watch the dots whose compute was estimated. Their height is measured, but their left to right position is partly a guess. | guess |  |
| | **7. A published example** | | 1082 to 1094 |
| 25 | INTELLECT-5-mini is a mixture-of-experts model with 87 billion parameters, of which 3.6 billion are active for each token. It was trained on 5.5 trillion tokens. | opens with the picture `published-run`, model |  |
| 26 | That is about 1,528 tokens for each active parameter, far above the 20 of the rule. It is a smaller model, trained for longer. | ratio |  |
| 27 | Its report predicted a compute multiplier of 32.9 over one larger model, on code. In the real run, it was 38.5. | both |  |
| 28 | These are the numbers of the report, and the compute of the other model is its estimate. | careful |  |
| 29 | *Math:* To see how the report gets these numbers, press Show the math. | door: published |  |
| 30 | *Say aloud:* Why is a better loss in one small run not enough to choose a recipe? *Answer:* The curves may cross. Several rungs show the direction of each curve, and the direction is what gets extended. | recap |  |
| 31 | *What this leaves open:* The horizontal axis was compute. How do you count it? | next |  |
| | **8. Compare two recipes yourself** | | 1010 to 1043 |
| 32 | *Math:* All the math of this story is under Show the math. | opens with the picture `compare-recipes` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
The curves of recipes A and B are the chapter's made-up ones; recipe C, whose curve crosses A's, is made up for this story, because the chapter says that curves may cross and draws none that do.
Left out: ladders with rungs along two sizes, multipliers that multiply, the averaged weights, the view at the same tokens per parameter, and the published report's other numbers.
