// Pretraining, the fourth story: the step that training repeats.
// Every number is from chapter 3, section 3, "One training step", from its start to "gradient clipping".
PLAY.add('pretraining-4-step', `
# What happens in one training step? | card: One training step
source: ch03_pretraining.md, section 3 "One training step"

topic: Forward, backward, update
> picture | three-parts
~ forward | @Forward
Guide: Forward: run the batch through the model, compute the loss, and keep what every layer computed, its activations.
~ backward | @Backward
Guide: Backward: go from the loss back to every weight. The result is one gradient number per weight.
~ update | @Update
Guide: Update: move each weight a small step against its gradient. Then the next batch.
topic: Backward costs twice as much
> picture | step-cost
~ once | @one
Guide: In one layer, the forward pass is one matrix product.
~ twice | @two
Guide: The backward pass needs two: one for the gradient of the layer's own weights, and one to pass the gradient on to the layer below.
~ three | @three
Guide: So a full training step costs about three forward passes.
door: derivation | products
math: To see both products written out, press Show the math.
topic: The weights are there before the first step
> picture | before-the-loop
~ build | @created
Guide: Where do the weights come from? They are created before the loop starts. Building the model gives every weight its first value.
~ around | @loop
Guide: Then the loop runs. Only the first forward pass runs before any update.
~ later | @later
Guide: Every later one reads the weights that the last update left behind.
topic: Always in this order
> picture | five-operations
~ rate | @learning
~ pass | @forward
~ zero | @zero
Guide: First, set the learning rate. Second, the forward pass and the loss. Third, zero the old gradients, then the backward pass.
~ clip | @clip
~ step | @optimiser
Guide: Fourth, clip the gradient. Fifth, the optimiser step, which changes the weights.
~ silent | @wrong
Guide: Getting the order wrong fails silently. Clipping after the optimiser step does nothing.
topic: Zero the old gradients
> picture | zero-first
~ adds | @added
Guide: Each new gradient is added to whatever is already stored for that weight.
= What happens if the old gradients are never set to zero? | the run stops | they add up forever
~ forever | @up
Guide: They add up forever. This step's gradient is added to the last step's, and no error appears.
topic: A gradient hundreds of times too large
> picture | outlier
~ cancel | @different
Guide: In a normal batch the sequences are about different things. Their gradients point in different directions, and they partly cancel.
~ same | @2,000
Guide: A page that is one token repeated 2,000 times is wrong in the same way at every position. Nothing cancels.
~ undo | @undo
Guide: One such step can undo thousands of good ones.
topic: Cap the length, keep the direction
> picture | clipping
~ long | @30
Guide: Take two weights with a gradient of 30 and 0.4. The length of that gradient is about 30, and the limit is 1.
~ norm | @Norm
Guide: Norm clipping divides both numbers by 30. The step is short, and it points the same way.
~ value | @Value
Guide: Value clipping cuts only the first number. Now the step points somewhere else. So norm clipping is the standard choice.
door: formula | norm
math: To see how the length is measured, press Show the math.
~ recap | @answer
say aloud: Why is the gradient clipped after the backward pass and before the update? || Before the backward pass there is no gradient, and after the update the damage is done.
~ next
leaves open: The update turns a gradient into a change of the weights. What is the best rule for that?
topic: Put a step in order yourself
> picture | order-a-step
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    products: `<p>Take one linear layer <i>z</i> = <i>W a</i> + <i>b</i>. The forward pass is one matrix product, <i>W a</i>. The gradient that arrives from above is</p>
      <div class="math">δ = ∂<i>L</i>/∂<i>z</i></div>
      <table><tr><th>Pass</th><th>Matrix product</th><th>What it gives</th></tr>
      <tr><td>Forward</td><td><i>W a</i></td><td>the layer's output</td></tr>
      <tr><td>Backward</td><td>∂<i>L</i>/∂<i>W</i> = δ <i>a</i><sup>T</sup></td><td>the gradient for the weights</td></tr>
      <tr><td>Backward</td><td><i>W</i><sup>T</sup> δ</td><td>the gradient passed on to the layer below</td></tr></table>
      <p>So backward costs about twice forward, and a full training step costs about three forward passes.</p>
      <p class="mute">Chapter 3, section 3, "Forward, backward, update".</p>`,
    norm: `<p>Clipping measures the length of the whole gradient, over all weights at once,</p>
      <div class="math">‖<i>g</i>‖ = √( Σ<sub><i>i</i></sub> <i>g</i><sub><i>i</i></sub><sup>2</sup> )</div>
      <p>and if it exceeds a limit <i>c</i> (1.0 is the usual value), scales the entire gradient by</p>
      <div class="math"><span class="frac"><span><i>c</i></span><span>‖<i>g</i>‖</span></span></div>
      <table><tr><th>Method</th><th>(30, 0.4) becomes</th><th>What happened</th></tr>
      <tr><td>Norm clipping</td><td>(1.0, 0.013)</td><td>Both numbers divided by 30. The first is still 75 times the second, so the direction is the same</td></tr>
      <tr><td>Value clipping</td><td>(1.0, 0.4)</td><td>Only the first number was cut. The first is now 2.5 times the second, so the step points somewhere else</td></tr></table>
      <p class="mute">Chapter 3, section 3, "Between the backward pass and the update: gradient clipping".</p>`,
  },
});
