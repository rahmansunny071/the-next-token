// Pretraining, the tenth story: how small runs choose the recipe of the one large run.
// Every number is from chapter 3, section 5, "Scaling laws", and its three charts.
PLAY.add('pretraining-10-ladder', `
# How do you choose a recipe you can only train once? | card: The scaling ladder
source: ch03_pretraining.md, section 5 "Scaling laws"

topic: Hundreds of choices, one full run
> picture | one-full-run
~ choices | @recipe
Guide: A recipe for pretraining is hundreds of choices: the architecture, the optimizer settings, the mix of data, the schedule.
~ twice | @twice
Guide: You could test each one by training the full model twice, once each way. But a full run costs weeks on a thousand accelerators.
~ once | @once
Guide: That can be afforded about once. And the choices have to be made before it starts.
topic: The scaling ladder
> picture | ladder-rungs
~ rungs | @small
Guide: So train small models, which are cheap. Pick a few sizes of run, each several times more compute than the last. These are the rungs of the ladder.
~ fit | @curve
Guide: Train the recipe on every rung, and fit a curve through the losses. That curve is the scaling law for this recipe.
~ extend | @Follow
Guide: Follow it out to the compute of the full run, and read off the loss it predicts.
~ second | @second
Guide: Do the same for a second recipe. The one with the better curve goes into the real model. The numbers here are made up.
topic: Why one small run is not enough
> picture | curves-cross
~ small | @tiny
Guide: On a tiny model, recipe C beats recipe A.
= Which one would you train at full size? | recipe C | not enough to say
~ cross | @cross
Guide: One small run is not enough to say. The curves may cross, and a choice that wins on a tiny model can lose on a large one.
~ trust | @direction
Guide: Several rungs show the direction of each curve. Trust a recipe when it wins on every rung, and its curve is still the lower one where the full run will be.
topic: What the ladder cannot see
> picture | ladder-blind
~ gap | @beyond
Guide: The prediction extends a curve beyond the points it was fitted on.
~ events | @instability
Guide: An instability that appears only at large scale is invisible on the ladder. So is a dataset that runs out, and has to be repeated.
~ top | @top
Guide: That is why the top rung is made as large as the budget allows, and why the prediction is checked against the full run afterwards.
topic: The compute multiplier
> picture | read-sideways
~ gap | @recipe
Guide: At the same compute, one recipe reaches a loss of 0.407, and the other 0.375. Is a gap of 0.03 a lot? That is hard to judge.
~ target | @same
Guide: So compare the compute it takes to reach the same loss. Recipe A needs 1,000 units. Recipe B needs 250.
~ divide | @four
Guide: Divide the first by the second, and you get four. That is the compute multiplier of B over A.
~ hardware | @hardware
Guide: Compute is what is paid for. So the better recipe is worth as much as owning four times the hardware.
door: calculator | multiplier
math: To see the multiplier worked out on both curves, press Show the math.
topic: Reading a chart of finished models
> picture | frontier-chart
~ axes | @compute
Guide: Results are often published as one chart: loss against compute, with one dot for each model. The numbers here are made up.
~ corner | @bottom
Guide: The good corner is the bottom left: a low loss, for little compute.
~ beaten | @beaten
Guide: Models C, D and I spent more than P, and did worse. They are beaten outright.
~ frontier | @frontier
Guide: E and G are better than P, and paid 10 and 50 times the compute for it. When no other model is both better and cheaper, a model is on the Pareto frontier.
~ guess | @estimated
Guide: Watch the dots whose compute was estimated. Their height is measured, but their left to right position is partly a guess.
topic: A published example
> picture | published-run
~ model | @mixture-of-experts
Guide: INTELLECT-5-mini is a mixture-of-experts model with 87 billion parameters, of which 3.6 billion are active for each token. It was trained on 5.5 trillion tokens.
~ ratio | @1,528
Guide: That is about 1,528 tokens for each active parameter, far above the 20 of the rule. It is a smaller model, trained for longer.
~ both | @predicted
Guide: Its report predicted a compute multiplier of 32.9 over one larger model, on code. In the real run, it was 38.5.
~ careful | @report
Guide: These are the numbers of the report, and the compute of the other model is its estimate.
door: calculator | published
math: To see how the report gets these numbers, press Show the math.
~ recap | @answer
say aloud: Why is a better loss in one small run not enough to choose a recipe? || The curves may cross. Several rungs show the direction of each curve, and the direction is what gets extended.
~ next
leaves open: The horizontal axis was compute. How do you count it?
topic: Compare two recipes yourself
> picture | compare-recipes
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    multiplier: `<p>The two curves on the made-up chart, loss in bits per byte:</p>
      <table><tr><th></th><th>Recipe A</th><th>Recipe B</th></tr><tr><td>Loss at 1,000 units</td><td>0.407</td><td>0.375</td></tr><tr><td>Units to reach 0.407</td><td>1,000</td><td>250</td></tr></table>
      <p>Pick a target loss, 0.407. A needs 1,000 units to reach it and B needs 250:</p>
      <div class="math">compute multiplier = <span class="frac"><span>compute A needs</span><span>compute B needs</span></span> = <span class="frac"><span>1,000</span><span>250</span></span> = 4</div>
      <p>On an axis where each step is a multiplication, an equal gap is an equal ratio, so the same 4 appears at every loss.</p>
      <p class="mute">Chapter 3, section 5, "The compute multiplier".</p>`,
    published: `<p>The report's own numbers, not checked independently.</p>
      <p>Tokens for each active parameter:</p>
      <div class="math"><span class="frac"><span>5.5 × 10<sup>12</sup></span><span>3.6 × 10<sup>9</sup></span></span> ≈ 1,528</div>
      <p>Its compute, by the rule of six FLOPs per parameter per token, which the next story explains:</p>
      <div class="math">6 × 3.6 × 10<sup>9</sup> × 5.5 × 10<sup>12</sup> = 1.19 × 10<sup>23</sup> FLOPs</div>
      <p>The observed multiplier: the run first matched the other model's loss when it had spent 2.6% of that model's estimated compute.</p>
      <div class="math"><span class="frac"><span>1</span><span>0.026</span></span> ≈ 38.5</div>
      <p class="mute">Chapter 3, section 5, "A published example".</p>`,
  },
});
