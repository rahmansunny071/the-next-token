// Pretraining, the fifth story: each part of AdamW answers the failure of the part before it.
// Every number is from chapter 3, section 3, "The update: how the optimiser steps".
PLAY.add('pretraining-5-adamw', `
# What is the best rule for a step? | card: From gradient descent to AdamW
source: ch03_pretraining.md, section 3 "One training step"

topic: The gradient is an estimate
> picture | estimate
~ down | @opposite
Guide: Gradient descent moves the weights the opposite way of the gradient. The learning rate is the stride length.
~ noise | @batch
Guide: But the gradient is computed on one batch, and not on all the data. A different batch would have given a slightly different direction.
~ names | @optimiser
Guide: The rule that turns a gradient into a step is called the optimiser. Plain gradient descent has two problems, and each one has its own fix.
door: formula | descent
math: To see the simplest step as a formula, press Show the math.
topic: First problem: the step zigzags
> picture | valley
~ walls | @steep
Guide: The loss is usually steep in some directions and nearly flat in others, like a long narrow valley.
~ bounce | @bounces
Guide: The steepest way down points almost straight at the opposite wall. So plain descent bounces from wall to wall, and creeps along the floor.
~ waste | @wasted
Guide: Most of the movement is wasted.
topic: Momentum remembers the direction
> picture | averaging
~ gradients | @across
Guide: Say the gradient across the valley is plus 10, then minus 10, then plus 10. Along the valley it is a steady 1.
~ average | @average
Guide: Momentum keeps a running average of the recent gradients, and steps along that.
~ cancel | @cancel
~ stays | @climbs
Guide: Across the valley the values cancel, and settle at about 0.5. Along the valley the average climbs to 1.
~ follow | @down
Guide: The step now points mostly down the valley.
door: formula | momentum
math: To see the running average as a formula, press Show the math.
topic: Second problem: one stride for every weight
> picture | two-scales
~ common | @common
~ rare | @rare
Guide: The embedding of a common token is updated in almost every batch, and the embedding of a rare token only now and then.
~ sizes | @100
Guide: Take one weight whose gradients are typically of size 100, and another whose gradients are typically 0.01.
~ moves | @ten
Guide: With one stride for both, the second moves ten thousand times less.
~ divide | @divide
Guide: So keep a second running average, of the size of each weight's gradients, and divide each step by it. Now both weights move the same distance.
door: formula | scale
math: To see the stride of each weight, press Show the math.
topic: Adam uses both, and corrects the start
> picture | adam
~ both | @Adam
Guide: Adam uses both ideas: momentum for the direction, and a stride for each weight. The stride per weight, on its own, is called RMSProp.
~ zero | @zero
Guide: Both averages start at zero. That zero is a placeholder, and not a measurement, but it is blended in as if it were real.
~ large | @three
Guide: So the first step would be about three times too large, just when the model knows least.
~ correct | @correction
Guide: Bias correction divides each average by the share of real history it has seen. As the steps go by, the correction fades away.
door: derivation | adam
math: To see the first step worked out, press Show the math.
topic: Weight decay holds back overfitting
> picture | decay
~ memorise | @memorising
Guide: A model can push its training loss down by memorising the examples it was shown. Then it does worse on new text. This is called overfitting.
~ regulariser | @regulariser
Guide: A regulariser is anything added to training to hold that back.
~ large | @large
Guide: Memorising tends to need large weights. So weight decay shrinks every weight a little toward zero on every step.
~ earn | @pushing
Guide: A weight that the data keeps pushing up stays large. A weight that grew to fit a few examples drifts back down.
topic: Keep the decay outside
> picture | outside
~ inside | @inside
Guide: The old way puts the decay inside the gradient. But Adam divides everything in the gradient by the size of that weight's gradients, and the decay with it.
~ apart | @hundred
Guide: So two equal weights can shrink at rates a hundred times apart.
~ after | @AdamW
Guide: AdamW takes the Adam step first, and then shrinks the weight directly. Now every weight loses the same share of its value.
door: derivation | adamw
math: To see both ways with numbers, press Show the math.
~ recap | @answer
say aloud: Which failure does each part of AdamW answer? || Momentum answers the zigzag. The stride per weight answers the different scales. Bias correction answers the empty start. And the W keeps weight decay outside.
~ next
leaves open: Adam keeps two extra numbers for every weight. How much memory does a training step need?
topic: Switch each idea on yourself
> picture | valley-yourself
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    descent: `<p>Write <i>w</i><sub><i>t</i></sub> for the weights at step <i>t</i>, <i>g</i><sub><i>t</i></sub> for the gradient there, and η for the learning rate:</p>
      <div class="math"><i>w</i><sub><i>t</i>+1</sub> = <i>w</i><sub><i>t</i></sub> − η <i>g</i><sub><i>t</i></sub></div>
      <p>The gradient comes from one batch, which is what the word stochastic in stochastic gradient descent, SGD, means.</p>
      <p class="mute">Chapter 3, section 3, "The simplest step".</p>`,
    momentum: `<div class="math"><i>m</i><sub><i>t</i></sub> = β<sub>1</sub> <i>m</i><sub><i>t</i>−1</sub> + (1 − β<sub>1</sub>) <i>g</i><sub><i>t</i></sub></div>
      <p>β<sub>1</sub> says what share of the old average is kept at each step. The usual value is 0.9: keep 90% of the old average and mix in 10% of the new gradient. The average looks back about 1/(1 − β<sub>1</sub>) steps, which is 10 steps at 0.9.</p>
      <table><tr><th></th><th>Gradients</th><th>Running average</th></tr>
      <tr><td>Across the valley</td><td>+10, −10, +10, …</td><td>settles to about ±0.5</td></tr><tr><td>Along the valley</td><td>+1, +1, +1, …</td><td>climbs to 1</td></tr></table>
      <p class="mute">Chapter 3, section 3, "First problem: the step zigzags".</p>`,
    scale: `<p>Keep a running average of the squared gradient:</p>
      <div class="math"><i>v</i><sub><i>t</i></sub> = β<sub>2</sub> <i>v</i><sub><i>t</i>−1</sub> + (1 − β<sub>2</sub>) <i>g</i><sub><i>t</i></sub><sup>2</sup></div>
      <p>Its square root is the typical size of that weight's recent gradients. Divide each weight's step by it. With η = 0.001:</p>
      <table><tr><th>Typical gradient</th><th>Plain step</th><th>After dividing</th></tr>
      <tr><td>100</td><td>0.1</td><td>100/100, so about 0.001</td></tr><tr><td>0.01</td><td>0.00001</td><td>0.01/0.01, so about 0.001</td></tr></table>
      <p>The usual β<sub>2</sub> is 0.999, a memory of about 1,000 steps.</p>
      <p class="mute">Chapter 3, section 3, "Second problem: one stride for every weight".</p>`,
    adam: `<p>After the first step:</p>
      <table><tr><th></th><th>Formula at step 1</th><th>Value</th><th>Compared with the truth</th></tr>
      <tr><td>Direction, <i>m</i><sub>1</sub></td><td>0.9 × 0 + 0.1 × <i>g</i><sub>1</sub></td><td>0.1 <i>g</i><sub>1</sub></td><td>10 times too small</td></tr>
      <tr><td>Scale, <i>v</i><sub>1</sub></td><td>0.999 × 0 + 0.001 × <i>g</i><sub>1</sub><sup>2</sup></td><td>0.001 <i>g</i><sub>1</sub><sup>2</sup></td><td>1,000 times too small</td></tr></table>
      <p>Their ratio is 0.1 / 0.032 ≈ 3.2, so the first step would be about three times too large. Bias correction divides each average by the share of real history it has seen:</p>
      <div class="math"><i>m̂</i><sub><i>t</i></sub> = <span class="frac"><span><i>m</i><sub><i>t</i></sub></span><span>1 − β<sub>1</sub><sup><i>t</i></sup></span></span>, &nbsp; <i>v̂</i><sub><i>t</i></sub> = <span class="frac"><span><i>v</i><sub><i>t</i></sub></span><span>1 − β<sub>2</sub><sup><i>t</i></sup></span></span></div>
      <p>The whole of Adam:</p>
      <div class="math"><i>w</i><sub><i>t</i>+1</sub> = <i>w</i><sub><i>t</i></sub> − η <span class="frac"><span><i>m̂</i><sub><i>t</i></sub></span><span>√<i>v̂</i><sub><i>t</i></sub> + ε</span></span></div>
      <p>The ε is only there so that the division never hits zero.</p>
      <p class="mute">Chapter 3, section 3, "Putting the two together: Adam".</p>`,
    adamw: `<p>Two weights are both 1.0, and the strength λ is 0.1, so each has a decay term of 0.1 in its gradient:</p>
      <table><tr><th>√<i>v</i></th><th>Decay inside the gradient</th></tr><tr><td>10</td><td>0.1 / 10 = 0.01</td></tr><tr><td>0.1</td><td>0.1 / 0.1 = 1</td></tr></table>
      <p>AdamW keeps the decay out of Adam's machinery:</p>
      <div class="math"><i>w</i><sub><i>t</i>+1</sub> = <i>w</i><sub><i>t</i></sub> − η <span class="frac"><span><i>m̂</i><sub><i>t</i></sub></span><span>√<i>v̂</i><sub><i>t</i></sub> + ε</span></span> − η λ <i>w</i><sub><i>t</i></sub></div>
      <p>Every weight now loses the same fraction ηλ of its value per step. With η = 3 × 10<sup>−4</sup> and λ = 0.1, both weights lose 0.003% of their value per step.</p>
      <p class="mute">Chapter 3, section 3, "A different kind of problem: weight decay, and AdamW".</p>`,
  },
});
