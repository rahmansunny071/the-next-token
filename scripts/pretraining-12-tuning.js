// Pretraining, the twelfth story: which settings to search, in what order, and how to report the winner.
// Every number is from chapter 3, section 7, "Choosing the hyperparameters".
PLAY.add('pretraining-12-tuning', `
# Which settings do you tune first? | card: Choosing the hyperparameters
source: ch03_pretraining.md, section 7 "Choosing the hyperparameters"

topic: Settings the optimizer never touches
> picture | two-kinds-of-number
~ params | @Parameters
Guide: Parameters are learned by the optimizer.
~ hyper | @Hyperparameters
Guide: Hyperparameters are chosen by a person before training starts, and the optimizer never touches them. They decide how learning happens, not what is learned.
topic: Start with the learning rate
> picture | tuning-order
~ rate | @top
Guide: Spend the budget from the top of the list down. The learning rate comes first. A factor of 2 or 3 either way can separate a run that converges from one that diverges or stalls.
~ next3 | @batch
Guide: Then the batch size, which moves together with the rate. Then weight decay, and dropout.
~ last | @warm-up
Guide: Warm-up must be there, but its exact length barely matters. Depth and width come late, because every value is a new model trained from scratch. The shape of the schedule comes last.
topic: The range test
> picture | range-test
~ raise | @usable
Guide: One short run can locate the usable learning rates. Start from a tiny rate, and raise it steadily, over a few hundred to a thousand batches.
~ curve | @flat
Guide: At first the loss is flat: no learning. Then it falls. Then it shoots up: the rate is too high.
~ pick | @peak
Guide: Take the peak rate just before the loss turns upward. The test takes minutes.
topic: Grid or random?
> picture | grid-or-random
~ grid | @Grid
Guide: Now search the settings together. Grid search tries every combination of a few values. Here it takes 9 runs.
~ only3 | @learning
Guide: Suppose the learning rate matters, and weight decay does not. Then the 9 runs test only 3 different learning rates.
~ random | @random
Guide: Random search draws every setting at random for each run. 9 runs test 9 different learning rates, for the same budget.
door: calculator | grid-cost
math: To see how the cost of a grid multiplies, press Show the math.
topic: Stop the bad runs early
> picture | successive-halving
~ start | @27
Guide: A bad setting usually shows itself early. So start 27 settings, and train them all for a short time.
~ thirds | @third
Guide: Keep the best third, and train those three times as long. Repeat until one is left. This is called successive halving.
~ cost | @cost
Guide: Training all 27 to the end would cost about 6.7 times as much.
~ risk | @assumption
Guide: It relies on one assumption: a setting that is ahead early is still ahead late.
door: calculator | halving
math: To see the steps of every round, press Show the math.
topic: Learn from the runs already done
> picture | search-that-learns
~ bayes | @Bayesian
Guide: Bayesian optimization uses the results so far to choose the next setting: close beside the best one, or in a gap where no run has been done.
~ population | @Population-based
Guide: Population-based training changes the settings during training. The worst quarter copy the weights and settings of one of the best, and then change those settings a little at random.
topic: Was the winner only lucky?
> picture | lucky-winner
~ fifty | @50
Guide: Try 50 settings that are all truly worth 0.90. By luck alone, the best of them will show about 0.92.
~ seeds | @seeds
Guide: So retrain the winner with several random seeds, usually 5, and report the mean and the spread.
~ sets | @validation
Guide: And choose with one set of data, the validation set. The test set is looked at once, at the end. A set that has been used to make choices is no longer a fair judge of them.
topic: When one run is all you can afford
> picture | carry-up
~ small | @small
Guide: GPT-2 small is a size at which a search is affordable. Twenty trials are 60 accelerator-hours, and with early stopping far fewer.
~ large | @140
Guide: When one run takes 140 accelerator-days, nobody does it fifty times. The search is done on small models and short runs, and the settings are carried up.
~ recap | @answer
say aloud: Why is random search better than a grid? || Usually only a few settings matter. With the same runs, random search tries more values of the ones that do.
~ next
leaves open: The settings are chosen. Now the step has to run on real hardware. How many bits does each number need?
topic: Search yourself
> picture | search-yourself
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    'grid-cost': `<p>With 4 values for each setting, a grid needs 4 multiplied by itself once for each setting:</p>
      <table><tr><th>Settings</th><th>Runs of a grid</th></tr><tr><td>2</td><td>16</td></tr><tr><td>5</td><td>1,024</td></tr><tr><td>10</td><td>over a million</td></tr></table>
      <p>The grid of 1,024 runs still sees only 4 values of the setting that matters most.</p>
      <p>The learning rate is drawn on a log scale, for example from 10<sup>−5</sup> to 10<sup>−1</sup>. Drawing the exponent evenly covers each order of magnitude equally. Evenly spaced values would put almost every trial near the top of the range.</p>
      <p class="mute">Chapter 3, section 7, "How to search" and "What to tune first".</p>`,
    halving: `<p>With 27 settings and a full run of 729 steps:</p>
      <table><tr><th>Round</th><th>Settings</th><th>Steps each</th><th>Steps in this round</th></tr><tr><td>1</td><td>27</td><td>27</td><td>729</td></tr><tr><td>2</td><td>9</td><td>81</td><td>729</td></tr><tr><td>3</td><td>3</td><td>243</td><td>729</td></tr><tr><td>4</td><td>1</td><td>729</td><td>729</td></tr></table>
      <div class="math">4 × 729 = 2,916 steps</div>
      <div class="math">27 × 729 = 19,683 steps</div>
      <p>Training all of them to the end costs about 6.7 times as much.</p>
      <p class="mute">Chapter 3, section 7, "How to search".</p>`,
  },
});
