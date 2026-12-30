// Pretraining, the seventh story: what a training step can do so that the model does well on new text.
// Every number is from chapter 3, section 3, "Dropout", "Label smoothing" and "Across the step", and section 4, "How long to train, and when to stop".
PLAY.add('pretraining-7-overfitting', `
# How is overfitting held back? | card: Holding back overfitting
source: ch03_pretraining.md, section 3 "One training step" · ch03_pretraining.md, section 4 "Batch size, learning rate, warm-up"

topic: The gap tells
> picture | two-losses
~ over | @held
Guide: Measure the loss twice: on the training data, and on data held out from training. A low training loss and a much higher held-out loss mean overfitting.
~ under | @high
Guide: If both are high, the model is held back too much, or it is too small. This is called underfitting.
~ good | @close
Guide: If both are close and acceptable, leave it.
topic: Dropout: do not trust any single unit
> picture | drop-units
~ pair | @correct
Guide: A network that fits its training data too closely does it in fragile ways. One unit learns to correct another's mistake on a few examples.
~ drop | @zero
Guide: Dropout picks a random share of the activations on each step, and sets them to zero. Here 2, 4, 6 and 8 lose the second and the fourth.
~ scale | @doubled
Guide: The ones that are left are doubled, so that the layer above still sees about the same total.
~ again | @different
Guide: On the next step a different pair is dropped. So each unit has to be useful on its own.
door: calculator | dropout
math: To see the scaling worked out, press Show the math.
topic: Where GPT-2 small drops values
> picture | dropout-places
~ embed | @embeddings
~ attention | @attention
~ outputs | @output
Guide: GPT-2 small drops one value in ten: on the embeddings, on the attention weights, and on the output of each part before it joins the stream.
~ count | @37
Guide: In its 12 blocks that makes 37 places. When the model is used, all 37 are switched off.
~ large | @large
Guide: A large pretraining run usually sets dropout to 0. It sees each token about once, and a model cannot memorise what it sees only once.
topic: A target that asks for certainty
> picture | certain-target
~ hard | @probability
Guide: The usual target puts all the probability on the true token.
~ falls | @lowers
Guide: Then more confidence always lowers the loss, at 0.9 and at 0.99. The model is never told that it is sure enough.
~ smooth | @smoothing
Guide: Label smoothing takes a little off the true token and shares it among the others. With four tokens, the target can be 0.9 and three times 0.033.
door: formula | smoothing
math: To see the smoothed target as a formula, press Show the math.
topic: Now there is a best place to stop
> picture | smoothed-loss
~ hard | @usual
Guide: With the usual target, more confidence always lowers the loss.
= With the smoothed target, which probability on the true token gives the lowest loss? | 0.5 | 0.9 | 0.999
~ lowest | @0.9
Guide: It is 0.9. A model that says 0.999 is charged as much as one that says 0.5.
~ use | @translation
Guide: Label smoothing belongs more to classification and translation. In next-token prediction the text itself shows several acceptable tokens.
door: calculator | smoothed
math: To see the losses in a table, press Show the math.
topic: Stop at the turn
> picture | early-stop
~ turn | @turns
Guide: On a small dataset, the training loss keeps falling while the held-out loss turns and rises.
~ checks | @best
Guide: Early stopping measures the held-out loss every so often, and keeps a copy of the best weights so far.
~ stop | @three
Guide: It stops when the loss has not improved for a set number of checks, here three, and returns the saved copy.
~ last | @budget
Guide: In large pretraining the held-out loss is normally still falling when the budget runs out.
door: calculator | patience
math: To see every check in a table, press Show the math.
~ recap | @answer
say aloud: Why does dropout help on new text? || Each unit has to be useful on its own, because any partner can be missing on the next step.
~ next
leaves open: Now the rule of the step is complete. How much text should one step see?
topic: Set the smoothing yourself
> picture | smoothing-yourself
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    dropout: `<p>Four activations are (2, 4, 6, 8) and the share dropped is <i>p</i> = 0.5:</p>
      <table><tr><th></th><th>Values</th><th>Average</th></tr>
      <tr><td>Before dropout</td><td>(2, 4, 6, 8)</td><td>5</td></tr><tr><td>The second and fourth are dropped</td><td>(2, 0, 6, 0)</td><td>2</td></tr>
      <tr><td>The survivors are scaled by 1/(1 − <i>p</i>) = 2</td><td>(4, 0, 12, 0)</td><td>4</td></tr></table>
      <p>Averaged over many steps, each value comes out at its original size. When the model is used, nothing is dropped and nothing is scaled.</p>
      <p class="mute">Chapter 3, section 3, "Dropout, in detail".</p>`,
    smoothing: `<p>Take a small amount ε off the true token and share it among the others. With <i>K</i> classes:</p>
      <table><tr><th></th><th>Target</th></tr><tr><td>The true token</td><td>1 − ε</td></tr><tr><td>Each of the others</td><td>ε / (<i>K</i> − 1)</td></tr></table>
      <p>With four tokens and ε = 0.1 the target is (0.9, 0.033, 0.033, 0.033).</p>
      <p>GPT-2 has 50,257 tokens. With ε = 0.1 the true token's target is 0.9, and each of the 50,256 wrong tokens gets about 0.000002.</p>
      <p class="mute">Chapter 3, section 3, "Label smoothing, in detail".</p>`,
    smoothed: `<table><tr><th>Probability on the true token</th><th>Loss, hard target</th><th>Loss, smoothed target</th><th>Gap between the true logit and the others</th></tr>
      <tr><td>0.5</td><td>0.69</td><td>0.80</td><td>1.1</td></tr><tr><td>0.9</td><td>0.11</td><td><b>0.43</b></td><td>3.3</td></tr>
      <tr><td>0.99</td><td>0.010</td><td>0.58</td><td>5.7</td></tr><tr><td>0.999</td><td>0.001</td><td>0.80</td><td>8.0</td></tr></table>
      <p>With the smoothed target the logits stay finite, so the softmax does not saturate.</p>
      <p class="mute">Chapter 3, section 3, "Label smoothing, in detail".</p>`,
    patience: `<p>The set number of checks is called the patience. With a patience of 3:</p>
      <table><tr><th>Check</th><th>Validation loss</th><th>Best so far</th><th>Checks without improvement</th></tr>
      <tr><td>1</td><td>2.90</td><td>2.90</td><td>0</td></tr><tr><td>2</td><td>2.71</td><td>2.71</td><td>0</td></tr><tr><td>3</td><td>2.64</td><td>2.64</td><td>0</td></tr>
      <tr><td>4</td><td>2.66</td><td>2.64</td><td>1</td></tr><tr><td>5</td><td>2.65</td><td>2.64</td><td>2</td></tr><tr><td>6</td><td>2.69</td><td>2.64</td><td>3: stop, and return the weights from check 3</td></tr></table>
      <p>With a patience of 1 the run would have stopped at check 4. The validation loss is noisy, and one noisy reading can end a run that was still improving.</p>
      <p class="mute">Chapter 3, section 4, "How long to train, and when to stop".</p>`,
  },
});
