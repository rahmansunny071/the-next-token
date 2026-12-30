// Evaluation, the ninth story: a range for any number, by drawing from the sample itself.
// Every number is from chapter 8, section 9.
PLAY.add('evals-9-bootstrap', `
# A range for any number | card: The bootstrap
source: ch08_evaluation.md, section 9 "The bootstrap"

topic: A stand-in
> picture | bo-standin
~ cannot | @interval
Guide: A confidence interval says how a number would vary over repeated samples from the population. We cannot draw more samples from the population.
~ stand | @stand-in
Guide: So treat the sample we have as a stand-in for the population, and draw from it. This is the bootstrap.
topic: Draw, and put it back
> picture | bo-draw
~ five | @questions
Guide: Five questions: three right, two wrong. The mean is 0.6.
~ one | @Draw
Guide: Draw five of them at random, and put each one back before the next draw. Some questions appear twice, and some not at all.
~ means | @0.8
Guide: The mean of this resample is 0.8. The next one gives 0.2, and the one after that 0.6.
topic: Why put it back?
> picture | bo-replace
~ none | @none
= What happens if you put none of them back? | the spread gets smaller | nothing varies
~ same | @resample
Guide: Then every resample is the original data, and nothing varies.
topic: A few thousand times
> picture | bo-pile
~ pile | @Repeat
Guide: Repeat it a few thousand times, and collect the means.
~ cut | @middle
Guide: Keep the middle 95% of them. That is the 95% interval.
door: derivation | steps
math: To see the steps and the numbers of the small case, press Show the math.
topic: Where it works
> picture | bo-works
~ any | @works
Guide: It works for a median, a ratio, or a difference between two systems: anything you can compute from the data.
~ extremes | @unreliable
Guide: It is unreliable for extremes, such as a maximum.
~ clusters | @document
Guide: And if several questions are about the same document, draw whole documents and not single questions. Otherwise the interval is too narrow.
~ recap | @resamples
say aloud: Where do the resamples come from? || From the sample itself, drawn with replacement. It is a stand-in for the population.
~ next
leaves open: Two models answered the same questions. How do you compare them?
topic: Draw the resamples yourself
> picture | bo-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    steps: `<ol><li>From the <i>n</i> scores, draw <i>n</i> of them at random with replacement. This is one resample.</li><li>Compute the statistic on the resample: the mean, or whatever is being reported.</li><li>Repeat a few thousand times.</li><li>The 2.5th and 97.5th percentiles of those values are the 95% interval.</li></ol>
      <p>Five questions scored (1, 1, 0, 1, 0), a mean of 0.6:</p>
      <table><tr><th>Resample</th><th>Questions drawn</th><th>Scores</th><th>Mean</th></tr><tr><td>1</td><td>1, 1, 3, 4, 2</td><td>(1, 1, 0, 1, 1)</td><td>0.8</td></tr><tr><td>2</td><td>5, 3, 3, 2, 5</td><td>(0, 0, 0, 1, 0)</td><td>0.2</td></tr><tr><td>3</td><td>2, 4, 5, 1, 3</td><td>(1, 1, 0, 1, 0)</td><td>0.6</td></tr></table>
      <p class="mute">Chapter 8, section 9, "The idea".</p>`,
  },
});
