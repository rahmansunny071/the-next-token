// Post-training by copying, the seventh story: the settings that keep what the model knows, what goes wrong, and the limit of imitation.
// Every number is from chapter 4, section 2, from "The settings, and why they differ from pretraining" to "SFT from data to update, in one place".
PLAY.add('copying-7-gentle', `
# A gentle run, and where copying stops | card: A gentle run
source: ch04_post_training.md, section 2 "Supervised fine-tuning"

topic: Losing what it knew
> picture | gentle-forget
~ far | @random
Guide: Pretraining begins from random weights, and wants to move far. SFT begins from weights that already hold everything the model knows.
~ lost | @careless
Guide: A careless run destroys it. Losing old abilities while learning a new one is called catastrophic forgetting.
topic: Smaller steps
> picture | gentle-rate
~ rate | @weights
= When all the weights are trained, how large should the learning rate be? | The same as in pretraining | Ten times lower | Ten times higher
~ low | @lower
Guide: Typically ten times lower. Large steps overwrite what pretraining stored.
~ same | @schedule
Guide: The schedule, the optimizer and the clipping stay the same. The warm-up is shorter: a few percent of a short run.
door: derivation | rates
math: To see the settings beside those of pretraining, press Show the math.
topic: A few passes, and then stop
> picture | gentle-passes
~ passes | @small
Guide: The dataset is small, so one pass is too few steps. Two to five are usual.
~ curves | @seen
Guide: But then each row is seen several times, and the model starts to memorise. The training loss keeps falling, while the loss on held-out conversations turns upward.
~ keep | @Hold
Guide: Hold out a few hundred conversations, measure the loss on them after each pass, and keep the checkpoint from the pass where it was lowest.
topic: Against memorising
> picture | gentle-regularisers
~ reads | @pretraining
Guide: In large pretraining each token is seen about once, so there is little to memorise. In SFT the regularisers come back.
~ list | @Dropout
Guide: Dropout comes back on small datasets, the weight decay is raised if the model memorises, and the low learning rate limits how far the weights move.
door: derivation | levers
math: To see the usual value of every setting, press Show the math.
topic: What goes wrong, and why
> picture | gentle-symptoms
~ first | @first
= The first answer is good, but a follow-up is answered as if it were a new conversation. Why? | Too few passes | The data is all single-turn | The learning rate is too low
~ single | @single-turn
Guide: The data is all single-turn. Nothing ever rewarded using an earlier turn.
~ more | @never
Guide: A model that never stops had no end marker among its targets. A model that writes the user's next turn was trained without a mask.
~ data | @Most
Guide: Most of what goes wrong is about the data, and not about the training.
topic: The faults in the rows are copied too
> picture | gentle-repeats
~ repeat | @repeated
Guide: In one real run, a single reply was repeated 152 times. Removing the repeats raised the score on that kind of question, from 57.3 to 61.8.
~ narrow | @narrow
Guide: A narrow dataset makes a model worse at everything else. The same run lowered a general score from 82.3 to 79.5. Mixing in 10% to 20% of general data protects against that.
topic: Where copying stops
> picture | gentle-imitation
~ habits | @imitation
Guide: SFT is imitation. The model can be at most as good as the demonstrations, and it copies their habits and their mistakes.
~ one | @recursion
Guide: Say the demonstration for "explain recursion" is a decent paragraph. SFT tells the model to produce that paragraph.
~ better | @better
Guide: It does not say that a short example would have made it better, or that a wrong claim would have made it much worse.
~ recap | @stop
say aloud: When do you stop such a run? || When the loss on held-out conversations stops falling, usually after two to five passes.
~ open
leaves open: To teach a preference, you need a different kind of data. But first: all weights were trained here. Must they be?
topic: Find the cause yourself
> picture | gentle-yourself
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    rates: `<table><tr><th>Setting</th><th>Pretraining</th><th>SFT</th></tr>
      <tr><td>Learning rate, all weights trained</td><td>around 10<sup>−4</sup> to 3 × 10<sup>−4</sup></td><td>around 10<sup>−5</sup> to 5 × 10<sup>−5</sup></td></tr><tr><td>Passes over the data</td><td>about one</td><td>two to five</td></tr><tr><td>Warm-up</td><td>thousands of steps</td><td>a few percent of a short run</td></tr><tr><td>When to stop</td><td>a planned number of steps</td><td>when the validation loss stops falling</td></tr><tr><td>Schedule, optimizer, clipping</td><td>cosine, AdamW, a limit of 1.0</td><td>the same</td></tr></table>
      <p>For GPT-2 small, whose full training state is 2.0 GB, all the weights can be trained on one device. A learning rate near 3 × 10<sup>−5</sup> is a sensible start.</p>
      <p class="mute">Chapter 4, section 2, "The settings, and why they differ from pretraining" and "SFT from data to update, in one place".</p>`,
    levers: `<table><tr><th>Lever</th><th>Usual value in SFT</th><th>Which way to move it, and when</th></tr>
      <tr><td>Peak learning rate</td><td>10<sup>−5</sup> to 5 × 10<sup>−5</sup> when all weights are trained</td><td>Lower it if old abilities are lost or the loss jumps. Raise it if the loss barely moves. The first thing to tune</td></tr><tr><td>Passes over the data</td><td>two to five</td><td>Fewer if the held-out loss turns upward. More if both losses are still falling</td></tr><tr><td>Batch size</td><td>8 to 64 rows</td><td>Set by memory. Move the learning rate with it</td></tr><tr><td>Weight decay</td><td>0 to 0.1</td><td>Raise it if the model overfits</td></tr><tr><td>Dropout</td><td>0.1 on small datasets</td><td>Raise it if the model memorises the rows</td></tr><tr><td>Gradient clipping</td><td>a limit of 1.0</td><td>Leave it</td></tr></table>
      <p class="mute">Chapter 4, section 2, "SFT from data to update, in one place".</p>`,
  },
});
