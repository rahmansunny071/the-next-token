// How anything learns, the first story: how big a step a weight should take.
// Every number is from chapter 0, section 4: the bowl at 0.1, 0.45, 0.9 and 1.1. GPT-2 small's size is from chapter 2, section 10.
PLAY.add('learning-1-the-learning-rate', `
# The learning rate | card: The learning rate
source: ch00_preliminaries.md, section 4 "Gradient descent and the learning rate" · ch02_transformer.md, section 10, for the size of GPT-2 small

topic: The loss as a landscape
> picture | landscape
~ weights | @coordinates
~ height | @height
~ stand | @stand
~ down | @go
Guide: Imagine the loss as a landscape. The weights are the coordinates, and the height is the loss. We stand at the current weights and want to go down.
~ fog | @see
~ slope | @slope
Guide: We cannot see the landscape, since evaluating the loss everywhere is impossible. But we can feel the slope where we stand.
topic: Which way is down
> picture | slope
~ slope | @slope
~ nudge | @small
~ positive | @positive
~ left | @decrease
Guide: For one weight, the slope is how much the loss changes for a small change in the weight. If it is positive, increasing the weight raises the loss, so the weight should decrease.
~ other | @negative
~ right | @increase
~ against | @against
Guide: If it is negative, the weight should increase. Either way, move against the slope.
~ list | @collect
~ gradient | @gradient
~ step | @takes
~ step | @measures
~ step | @repeats
Guide: Collect the slope for every weight into one list and you have the gradient. Gradient descent takes a step the opposite way, measures the slope again at the new position, and repeats.
door: formula | gradient
math: To see the slope as a derivative, press Show the math.
topic: How big a step
> picture | bowl
~ way | @way
~ far | @far
~ tangent | @measured
~ curves | @curves
Guide: The gradient says which way to go. It says nothing reliable about how far, because the slope is only measured at one point and the landscape curves.
~ dial | @learning
~ swing | @multiplied
Guide: How far is set by the learning rate. Each step is the slope multiplied by the learning rate.
~ crowd
~ just | @just
~ bottom | @0
~ start | @starts
Guide: GPT-2 small has about 124 million weights, and every one of them takes steps like this. The simplest landscape shows everything with just one: a bowl with its bottom at 0. The weight starts at 1.
door: formula | update
math: To see the rule for one step, press Show the math.
topic: Too small, and nearly the best
> picture | bowl
> set | 0.1
~ step | 0.80 | @0.80
~ step | 0.64 | @0.64
~ step | 0.51 | @0.51
~ step | 0.41 | @0.41
~ step | 0.33 | @0.33
Guide: At a learning rate of 0.1, the weight goes to 0.80, then 0.64, then 0.51, 0.41 and 0.33. A slow, steady approach.
> rate | 0.45
~ step | 0.10 | @0.10
~ step | 0.01 | @0.01
~ step | 0.001 | @0.001
Guide: At 0.45, the first step lands on 0.10, the next on 0.01, and the next on 0.001. That is fast, and nearly the best choice.
door: derivation | small
math: To follow these steps by hand, press Show the math.
topic: Too large
> picture | bowl
> set | 0.45
~ rate | 0.9 | @doubled
= Now the learning rate is doubled, to 0.9. The first step lands... | at the bottom | on the far side of the bowl
~ step | -0.80 | @0.80
~ step | 0.64 | @0.64
~ step | -0.51 | @0.51
~ step | 0.41 | @0.41
~ step | -0.33 | @0.33
Guide: It lands on the far side, at minus 0.80. Then 0.64, minus 0.51, 0.41 and minus 0.33. It overshoots each time, and still converges: it gets closer to the bottom.
> rate | 1.1
~ step | -1.20 | @1.20
~ step | 1.44 | @1.44
~ step | -1.73 | @1.73
~ step | 2.07 | @2.07
~ step | -2.49 | @2.49
~ away | @diverges
Guide: At 1.1, the weight goes to minus 1.20, then 1.44, minus 1.73, 2.07 and minus 2.49. It overshoots by more each time. It diverges.
> picture | twin
> left | 0.1
> right | 1.1
~ left | 0.1 | 5 | @small
~ right | 1.1 | 5 | @large
Guide: Too small wastes steps. Too large jumps across the bowl and lands higher on the far side than where it started.
door: derivation | large
math: To see why one converges and the other diverges, press Show the math.
topic: A steeper bowl
> picture | steep
~ step | 4 | @steeper
Guide: The boundary depends on how sharply the bowl curves. A steeper bowl diverges at a smaller learning rate.
~ real | @real
Guide: A real loss curves differently in different directions, and the steepest direction sets the limit for all of them.
door: derivation | steeper
math: To see the factor for a steeper bowl, press Show the math.
topic: The number you choose
> picture | choose
~ learned
~ person | @chosen
~ matters | @matters
Guide: The learning rate is not learned. It is a hyperparameter, chosen by the person training the model, and it is the one that matters most.
> picture | twin
> left | 0.9
> right | 1.1
~ left | 0.9 | 5 | @answer:overshoots
~ right | 1.1 | 5 | @answer:1.1
say aloud: What does a learning rate of 0.9 look like on the bowl, and what does 1.1 look like? || At 0.9 the weight overshoots each time and still converges. At 1.1 it overshoots by more each time and diverges.
> picture | part
~ many | @bowl
~ ask | @part
leaves open: This was one weight in a bowl. What is a weight part of?
topic: Try the learning rate
> picture | try
math: All the math of this story is under Show the math.
> walk
`, {
  doors: {
    large: `<p>The factor is still 1 − 2<i>η</i>. Now it is negative, so every step crosses to the other side.</p>
      <table><tr><th>Learning rate</th><th>Factor</th><th><i>w</i> after each step</th><th>What happens</th></tr>
      <tr><td>0.9</td><td>−0.8</td><td>−0.80, 0.64, −0.51, 0.41, −0.33</td><td>Overshoots each time, still converges</td></tr>
      <tr><td>1.1</td><td>−1.2</td><td>−1.20, 1.44, −1.73, 2.07, −2.49</td><td>Overshoots by more each time: diverges</td></tr></table>
      <p class="mute">Chapter 0, section 4, "How big a step".</p>`,
    small: `<p>Each step multiplies the weight by 1 − 2<i>η</i>, and the weight starts at 1.</p>
      <table><tr><th>Learning rate</th><th>Factor</th><th><i>w</i> after each step</th><th>What happens</th></tr>
      <tr><td>0.1</td><td>0.8</td><td>0.80, 0.64, 0.51, 0.41, 0.33</td><td>Slow, steady approach</td></tr>
      <tr><td>0.45</td><td>0.1</td><td>0.10, 0.01, 0.001, ...</td><td>Fast: nearly the best choice</td></tr></table>
      <p class="mute">Chapter 0, section 4, "How big a step".</p>`,
    gradient: `<p>For one weight <i>w</i>, the slope is the derivative of the loss <i>L</i>:</p>
      <div class="math">∂<i>L</i>/∂<i>w</i></div>
      <table><tr><th>The slope</th><th>Raising <i>w</i></th><th>So <i>w</i> should</th></tr>
      <tr><td>positive</td><td>raises the loss</td><td>decrease</td></tr>
      <tr><td>negative</td><td>lowers the loss</td><td>increase</td></tr></table>
      <p>The list of the slopes for every weight is the gradient, written ∇<i>L</i>.</p>
      <p class="mute">Chapter 0, section 4, "Which way is down".</p>`,
    update: `<p>One step of gradient descent, for every weight <i>w</i>. The learning rate is written <i>η</i>:</p>
      <div class="math"><i>w</i> ← <i>w</i> − <i>η</i> · ∂<i>L</i>/∂<i>w</i></div>
      <p>For the bowl, the loss is <i>L</i> = <i>w</i><sup>2</sup> and the slope is 2<i>w</i>, so each step multiplies <i>w</i> by the same factor:</p>
      <div class="math"><i>w</i> ← <i>w</i> − <i>η</i> · 2<i>w</i> = (1 − 2<i>η</i>) <i>w</i></div>
      <p class="mute">Chapter 0, section 4, "How big a step".</p>`,
    steeper: `<p>Why a steeper bowl diverges at a smaller learning rate. Let the loss be <i>L</i> = <i>c</i> <i>w</i><sup>2</sup>, where a larger <i>c</i> is a steeper bowl. The slope is 2<i>c</i><i>w</i>, so the factor is</p>
      <div class="math">1 − 2<i>c</i><i>η</i></div>
      <p>The weight moves away from the bottom once the factor is below −1. The larger <i>c</i> is, the smaller the learning rate that takes it there.</p>
      <p class="mute">Chapter 0, section 4.</p>`,
  },
});
