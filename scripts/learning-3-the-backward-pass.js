// How anything learns, the third story: how every weight gets its slope, and why a unit that is off learns nothing.
// Every number is from chapter 0, sections 2, 3 and 5. GPT-2 small's size is from chapter 2, section 10.
PLAY.add('learning-3-the-backward-pass', `
# The backward pass | card: The backward pass
source: ch00_preliminaries.md, sections 2 "Activation functions", 3 "The loss" and 5 "Backpropagation" · ch02_transformer.md, section 10, for the size of GPT-2 small

topic: How wrong, as one number
> picture | wrong
~ said | @1.1
~ right | @2
~ gap | @wrong
Guide: The small network said 1.1 and the right answer was 2. To improve it we need "how wrong" as a single number, the loss.
~ square | @squared
~ sides | @side
~ large | @large
Guide: For predicting a number, the usual choice is the squared error. Squaring makes the loss positive whichever side the error is on, and punishes large errors more than small ones.
~ loss
Guide: Here the loss is 0.405.
door: formula | squared
math: To see the formula for this loss, press Show the math.
topic: One slope at a time
> picture | nudge
~ nudge | @nudge
~ again | @run
~ moved | @moved
Guide: Gradient descent needs a slope for every weight. The obvious way to get one is to nudge that weight slightly, run the forward pass again, and see how much the loss moved.
~ count | @gpt-2
Guide: That is one forward pass per weight. GPT-2 small has about 124 million weights, so a single step of learning would cost about 124 million forward passes.
~ once | @all
Guide: Backpropagation gets all of the slopes for the cost of about one extra pass.
door: derivation | nudged
math: To see one nudge, worked out, press Show the math.
topic: The error walks back
> picture | back
~ start | @loss
~ low | @minus
~ raise | @raising
Guide: Start at the loss and walk back. The output is 1.1 and should be 2. The slope there is minus 0.9: the output is too low, and raising it lowers the loss.
~ weight | 0 | @first
~ weight | 1 | @second
~ bias | @bias
Guide: Each weight of the output neuron multiplies one hidden value, so its slope is minus 0.9 times that value. The first gets minus 1.8. The second hidden value was 0, so that weight gets 0. The bias gets minus 0.9.
~ through | 0 | @0.5
~ through | 1 | @1
Guide: To keep going backward, the error is sent back through the same weights. Minus 0.9 times 0.5 is minus 0.45. Minus 0.9 times minus 1 is 0.9.
~ relu | 0 | @positive
~ relu | 1 | @negative
Guide: At ReLU, the error is multiplied by the slope of ReLU. The first unit was positive, so its slope is 1, and minus 0.45 passes. The second was negative, so its slope is 0, and its signal has been cut to zero.
~ layer | 0 | @arrives
~ layer | 1 | @second
Guide: In the first layer, a weight's slope is the error that arrives at its neuron, times the input it multiplies. That gives minus 0.45 and minus 0.9. The second neuron's weights get 0 and 0.
~ nine | @every
Guide: That is every gradient, from one backward walk.
door: formula | rules
door: derivation | byhand
math: To see every one of these gradients, by hand, press Show the math.
topic: Taking the step
> picture | back
> slopes
~ update | @subtract
Guide: With a learning rate of 0.1, subtract a tenth of each gradient.
= Now run the forward pass on the new weights. The output was 1.1, and the right answer is 2. The new output is... | closer to 2 | no closer to 2
~ run
Guide: The output is 1.73, with a loss of 0.036, down from 0.405.
~ more
Guide: A second step brings the loss to 0.0002.
~ same | @change
Guide: Notice also what did not change: the weights of the second neuron. Its unit was off for this example, so it learned nothing from it.
door: derivation | newweights
math: To see every new weight, press Show the math.
topic: A dead unit
> picture | dead
~ one | @negative
~ signal | @passes
Guide: A unit whose input is negative has slope 0, passes nothing backward, and so receives no instruction to change.
~ every | @every
~ dead | @dead
Guide: If that is true for every training example, the unit is dead and stays dead.
door: formula | off
math: To see the slope that cuts the signal, press Show the math.
> picture | back
~ cut | @answer:negative
say aloud: Why did the weights of the second neuron get a gradient of zero? || Its input was negative. ReLU has slope 0 there, so the signal was cut to zero.
> picture | deep
~ one | @back
~ many | @happens
leaves open: Here the error came back through one hidden layer. What happens to it on the way back through many?
topic: Try one step
> picture | onestep
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    off: `<p>The slope of ReLU:</p>
      <div class="math">ReLU′(<i>z</i>) = 1 for <i>z</i> > 0, &nbsp; and 0 for <i>z</i> &lt; 0</div>
      <p>What passes back through a unit is the error times that slope. For a negative input it is the error times 0, which is 0.</p>
      <p class="mute">Chapter 0, section 2.</p>`,
    newweights: `<p>With a learning rate of 0.1, subtract a tenth of each gradient.</p>
      <table><tr><th></th><th>Before</th><th>Gradient</th><th>After</th></tr>
      <tr><td>First neuron, first weight</td><td>1</td><td>−0.45</td><td>1.045</td></tr>
      <tr><td>First neuron, second weight</td><td>0.5</td><td>−0.9</td><td>0.59</td></tr>
      <tr><td>First neuron, bias</td><td>0</td><td>−0.45</td><td>0.045</td></tr>
      <tr><td>Output neuron, first weight</td><td>0.5</td><td>−1.8</td><td>0.68</td></tr>
      <tr><td>Output neuron, second weight</td><td>−1</td><td>0</td><td>−1</td></tr>
      <tr><td>Output neuron, bias</td><td>0.1</td><td>−0.9</td><td>0.19</td></tr></table>
      <p>The second neuron's gradients are 0, so its weights stay −1 and 0.25.</p>
      <p class="mute">Chapter 0, section 5, "Taking the step".</p>`,
    squared: `<p>The squared error, for an output <i>ŷ</i> and a right answer <i>y</i>:</p>
      <div class="math"><i>L</i> = ½ (<i>ŷ</i> − <i>y</i>)<sup>2</sup> = ½ (1.1 − 2)<sup>2</sup> = 0.405</div>
      <p>The half is there only to cancel the 2 that appears when differentiating.</p>
      <p class="mute">Chapter 0, section 3.</p>`,
    rules: `<p>For any layer <i>z</i> = <i>W</i> <i>a</i> + <i>b</i>, with <i>δ</i> for the gradient arriving from above:</p>
      <div class="math">∂<i>L</i>/∂<i>W</i> = <i>δ</i> <i>a</i><sup>⊤</sup>, &nbsp; ∂<i>L</i>/∂<i>b</i> = <i>δ</i>, &nbsp; ∂<i>L</i>/∂<i>a</i> = <i>W</i><sup>⊤</sup> <i>δ</i></div>
      <p>An activation in between multiplies by its slope, element by element:</p>
      <div class="math"><i>δ</i><sub>below</sub> = (<i>W</i><sup>⊤</sup> <i>δ</i><sub>above</sub>) ⊙ <i>f</i>′(<i>z</i><sub>below</sub>)</div>
      <p class="mute">Chapter 0, section 5.</p>`,
    byhand: `<p>Every gradient of the small network, by hand. The output first:</p>
      <div class="math">∂<i>L</i>/∂<i>ŷ</i> = 1.1 − 2 = −0.9</div>
      <div class="math">∂<i>L</i>/∂<i>W</i><sub>2</sub> = −0.9 · <i>a</i> = (−1.8, 0), &nbsp; ∂<i>L</i>/∂<i>b</i><sub>2</sub> = −0.9</div>
      <div class="math">∂<i>L</i>/∂<i>a</i> = −0.9 · <i>W</i><sub>2</sub> = (−0.45, 0.9)</div>
      <div class="math">∂<i>L</i>/∂<i>z</i> = (−0.45 · 1, 0.9 · 0) = (−0.45, 0)</div>
      <table><tr><th>First layer</th><th>first weight</th><th>second weight</th><th>bias</th></tr>
      <tr><td>first neuron</td><td>−0.45 · 1 = −0.45</td><td>−0.45 · 2 = −0.9</td><td>−0.45</td></tr>
      <tr><td>second neuron</td><td>0 · 1 = 0</td><td>0 · 2 = 0</td><td>0</td></tr></table>
      <p>With a learning rate of 0.1, the first neuron's weights become 1.045 and 0.59 and its bias 0.045. The output neuron's become 0.68 and −1, and its bias 0.19.</p>
      <p class="mute">Chapter 0, section 5.</p>`,
    nudged: `<p>A gradient should be checked against the slow method. Raise the first neuron's second weight from 0.5 to 0.501 and run the forward pass again: the loss falls from 0.405 to 0.4041, a change of −0.0009 for a nudge of 0.001, so a slope of −0.9. That matches. This is a finite-difference check.</p>
      <p class="mute">Chapter 0, section 5.</p>`,
  },
});
