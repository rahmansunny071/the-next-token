// Pretraining, the seventeenth story: the order in which to check a run that breaks, and one case worked to its cause.
// Every number is from chapter 3, section 11, "When a run breaks: the order to check".
PLAY.add('pretraining-17-break', `
# What do you check when a run breaks? | card: When a run breaks
source: ch03_pretraining.md, section 11 "When a run breaks: the order to check"

topic: Three ways a run can fail
> picture | ways-to-fail
~ diverges | @diverges
~ oscillates | @oscillates
~ stalls | @stalls
Guide: A run can fail in three ways. It diverges: the loss shoots up, or becomes "not a number". It oscillates: the loss bounces without improving. Or it stalls long before the model is good.
~ order | @changing
Guide: Do not start by changing the model. Check the data first, then the loss, then the first loss, then the optimiser, and the architecture last.
~ reason | @cheap
Guide: That order goes from cheap and likely to expensive and unlikely. Most failures are in the data.
topic: First, the data
> picture | check-the-data
~ values | @Print
Guide: Print the minimum, the maximum and the mean of a few batches. An infinity here means the problem is upstream of the model, and no tuning will fix it.
~ leak | @loss
Guide: If the loss falls to nearly zero within a few steps, the answer is reaching the input. The causal mask is missing, or the targets were not shifted by one position, so the model only has to copy.
~ read | @turn
Guide: Then turn a batch back into text, and read it. The target at each position must be the next token.
topic: Then, the loss
> picture | check-the-loss
~ twice | @logits
Guide: The loss expects logits. If it is handed probabilities, it applies the softmax a second time. The loss still goes down, so the mistake is silent until evaluation.
~ zero | @log
Guide: And the log of zero is minus infinity. One probability that rounds to zero, and it spreads through the whole backward pass.
~ fused | @cure
Guide: The cure is to compute the loss from the logits in one operation, and never a softmax followed by a log.
door: calculator | nan-sources
door: formula | clamping
math: To see every way to get "not a number", press Show the math.
topic: The first loss is known
> picture | the-first-loss
~ even | @any
Guide: Before any learning, every token should get the same probability. For GPT-2 small, that is a first loss of 10.82.
= Your first loss is higher. What is the model doing? | Guessing evenly | Being confident and wrong
~ higher | @confident
Guide: It is confident and wrong before it has learned anything. Give the last layer smaller weights to start with, so that the logits start near zero.
~ lower | @Lower
Guide: Lower is a warning too. Random weights have no way of knowing answers, so perhaps a checkpoint was loaded.
~ spread | @spread
Guide: Then print the spread of the activations at a few depths. It should stay within a factor of 2 or 3. If it dies out or explodes, the first weights are wrong, or a normalisation layer is missing.
door: formula | first-loss-known
math: To see where that first loss comes from, press Show the math.
topic: What the curve tells you
> picture | read-the-curve
~ high | @swings
Guide: Wild swings in the first steps, then "not a number": the learning rate is too high. Divide it by 3 to 10.
~ low | @straight
Guide: A straight line that never bends toward a plateau: the learning rate is too low. Multiply it by 3 to 10.
~ warm | @transformer
Guide: A transformer that diverges within the first 500 to 2,000 steps: there is no warm-up. Add it.
~ jitter | @jittery
Guide: A loss that goes down but stays jittery: the running average of each weight's gradient sizes has too short a memory.
door: formula | short-memory
math: To see how long that memory is, press Show the math.
topic: Last, the architecture
> picture | check-the-layers
~ last | @architecture
Guide: The architecture comes last: a missing normalisation, missing residual connections, or a model too large for its data and compute.
~ late | @falling
Guide: And a falling loss does not say which layers are learning. The last few can fit the data, while the early ones stay near their random starting values.
~ ratio | @divide
Guide: So for each layer, divide the size of the update by the size of the weights. A ratio of about 0.001 is healthy.
door: calculator | numbers-to-log
math: To see what else to log, press Show the math.
topic: One case, worked
> picture | one-case
~ symptom | @small
Guide: Take a small network for a yes-or-no task. After 120 steps, its loss becomes "not a number". It has no clipping and no warm-up.
~ checks | @bad
Guide: Check every batch for bad values. Check that the first loss is 0.69. Print the gradient norm at every step. Lower the learning rate. And only then change the optimiser.
= What is the most likely cause? | The learning rate | The log of zero
~ cause | @log
Guide: The log of zero. The network turns its logit into a probability. When the logit becomes large, that probability rounds to exactly 1, and the loss takes the log of 1 minus 1.
~ fix | @directly
Guide: The fix is a loss that takes the logit directly.
door: calculator | the-case
math: To see the case step by step, press Show the math.
~ recap | @answer
say aloud: Why is the data checked first? || It is cheap to check, and most failures are there.
~ next
leaves open: A pretrained model continues text. How does it learn to do what it is asked?
topic: Break the loss yourself
> picture | break-the-loss
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    'nan-sources': `<p>A NaN, "not a number", spreads: any arithmetic with a NaN gives a NaN. The usual sources, each with its cure:</p>
      <table><tr><th>Source</th><th>How it happens</th><th>Cure</th></tr><tr><td>log 0</td><td>A probability rounds to exactly zero and its log is taken</td><td>The loss computed from logits, or clamping</td></tr><tr><td>Division by zero</td><td>A normalisation divides by a spread that is zero</td><td>Add a small ε to the denominator</td></tr><tr><td><i>e</i><sup>large</sup></td><td>A softmax computed without first subtracting the largest logit</td><td>Subtract it first</td></tr><tr><td>Square root of a negative</td><td>Rounding makes a variance come out slightly below zero</td><td>Clamp the variance to at least ε</td></tr><tr><td>Exploding gradients</td><td>The gradient norm reaches infinity</td><td>Clipping</td></tr><tr><td>Infinity times zero</td><td>A mask of −∞ meets a weight of exactly zero</td><td>Check the mask arithmetic</td></tr></table>
      <p>One more mistake is silent. A loss summed over the batch in place of averaged is the same as multiplying the learning rate by the batch size.</p>
      <p class="mute">Chapter 3, section 11, "Step 2: the loss".</p>`,
    clamping: `<p>When the loss cannot be computed from logits, keep the probability away from the edges before taking its log. Replace <i>p</i> by a value no smaller than ε and no larger than 1 − ε, with ε = 10<sup>−7</sup>:</p>
      <div class="math">log 10<sup>−7</sup> ≈ −16.1</div>
      <p>That is a large penalty, and a finite one.</p>
      <p class="mute">Chapter 3, section 11, "Step 2: the loss".</p>`,
    'first-loss-known': `<p>Logits near zero give each of the <i>V</i> tokens the probability 1/<i>V</i>, so the first loss is</p>
      <div class="math">−log <span class="frac"><span>1</span><span><i>V</i></span></span> = log <i>V</i></div>
      <p>For GPT-2 small that is 10.82, and for Qwen3 it is 11.93.</p>
      <p>The spread of the activations, layer after layer:</p>
      <table><tr><th>Spread at a few depths</th><th>What it means</th></tr><tr><td>1.0, 0.3, 0.05, 0.001</td><td>The signal is dying, and the early layers will get vanishing gradients</td></tr><tr><td>1.0, 3, 12, 150</td><td>It is exploding</td></tr></table>
      <p class="mute">Chapter 3, section 11, "Step 3: the first loss, and the scale of the activations".</p>`,
    'short-memory': `<p>β<sub>2</sub> sets how far back the running average of each weight's gradient sizes remembers:</p>
      <div class="math">about <span class="frac"><span>1</span><span>1 − β<sub>2</sub></span></span> steps</div>
      <table><tr><th>β<sub>2</sub></th><th>Memory</th></tr><tr><td>0.999</td><td>1,000 steps</td></tr><tr><td>0.99</td><td>100 steps</td></tr><tr><td>0.9</td><td>10 steps</td></tr></table>
      <p>With a short memory, each weight's effective learning rate jumps around from step to step. The cure is to put β<sub>2</sub> back to 0.999.</p>
      <p class="mute">Chapter 3, section 11, "Step 4: the optimiser and the learning rate".</p>`,
    'numbers-to-log': `<table><tr><th>What you see</th><th>What it means</th></tr><tr><td>Loss flat or rising over the first 100 steps</td><td>Learning rate too low, or the loss is wired wrongly</td></tr><tr><td>Gradient norm growing step after step</td><td>Gradients are exploding. Clip them</td></tr><tr><td>Spread of the activations growing without limit</td><td>Bad initialisation or a missing norm</td></tr><tr><td>Spread of the activations falling toward zero</td><td>The signal is dying</td></tr><tr><td>Update ÷ weights about 10<sup>−3</sup></td><td>Healthy</td></tr><tr><td>Update ÷ weights about 10<sup>−6</sup> in the early layers</td><td>Those layers are not learning, even if the loss is falling</td></tr><tr><td>Update ÷ weights at 10<sup>−1</sup> or above</td><td>The step is overwriting the weights</td></tr><tr><td>Validation loss flat while training loss keeps falling</td><td>The start of overfitting</td></tr></table>
      <p class="mute">Chapter 3, section 11, "Five numbers to log".</p>`,
    'the-case': `<p>A 4-layer network, Adam at 10<sup>−3</sup>, no clipping, no warm-up. The loss becomes "not a number" after 120 steps.</p>
      <table><tr><th>Check</th><th>What to look for</th></tr><tr><td>Data</td><td>Bad values in any batch</td></tr><tr><td>First loss</td><td>log 2 = 0.69 for a balanced yes-or-no task. If it is 2.3, the logits start far from zero</td></tr><tr><td>Gradient norm</td><td>If it runs 1, 3, 12, 50 and then fails, add clipping at 1.0</td></tr><tr><td>Learning rate</td><td>Drop it to 10<sup>−4</sup>. If the run is now stable, the rate was too high</td></tr><tr><td>Optimiser</td><td>AdamW at 3 × 10<sup>−4</sup> with 100 steps of warm-up</td></tr></table>
      <p>The most likely cause is in the loss. The sigmoid of a large logit rounds to exactly 1, and the loss computes</p>
      <div class="math">log(1 − 1) = log 0 = −∞</div>
      <p class="mute">Chapter 3, section 11, "A worked case".</p>`,
  },
});
