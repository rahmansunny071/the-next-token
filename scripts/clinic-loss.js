// The clinic: a symptom, time to choose what to check first, then the likely cause, the check and the fix.
// The cases are chapter 14, section 1. Each choice that is not the cause is the cause of another case.
PLAY.add('clinic-loss', `
# The clinic: the training loss | card: The clinic: the training loss
source: ch14_what_went_wrong.md, section 1 "A training run: the loss"

topic: Swings, and then no number
> picture | clinic-loss-1
~ see
Guide: The loss becomes "not a number" within the first steps, after swinging wildly.
check: What do you check first? | What the model sees of the answer | Whether a checkpoint was loaded | *The learning rate
~ why
Guide: The likely cause: the learning rate is too high. Each step lands on a steeper slope than the last.
~ note | check
Guide: The check: print the gradient norm every step. A run of 1, then 3, then 12, then 50, and then failure, is the signature.
~ note | fix
Guide: The fix: divide the learning rate by 3 to 10, and add gradient clipping at 1.0.
see: break/4
topic: Going well, and then no number
> picture | clinic-loss-2
~ see
Guide: The loss becomes "not a number" suddenly, after training was going well.
check: What do you check first? | *The arithmetic of the loss | The warm-up | A mean or a sum in the loss
~ why
Guide: The likely cause: a number broke in the middle of the arithmetic.
Guide: It can be the log of a probability that rounded to zero, or a division by a spread of zero.
Guide: Or it is an exponential of a large logit, or a mask of minus infinity meeting a zero.
~ note | check
Guide: The check: look for bad values in the data first. Then find the first layer whose output contains the bad value.
~ note | fix
Guide: The fix: compute the loss from the logits in one operation, and never a softmax followed by a log.
see: break/2
topic: It diverges early
> picture | clinic-loss-3
~ see
Guide: A transformer diverges somewhere in the first 500 to 2,000 steps.
check: What do you check first? | Whether the loss is given logits | *The warm-up | Overfitting
~ why
Guide: The likely cause: there is no warm-up. Adam's running averages are unreliable at the start, and full-size steps are taken on them.
~ note | fix
Guide: The fix: add a linear warm-up.
see: batch/4
topic: A straight line
> picture | clinic-loss-4
~ see
Guide: The loss falls in a straight line, and never bends toward a plateau.
check: What do you check first? | How the inputs are scaled | What the model sees of the answer | *The learning rate
~ why
Guide: The likely cause: the learning rate is too low.
~ note | fix
Guide: The fix: multiply it by 3 to 10.
see: break/4
topic: Jittery, and never settling
> picture | clinic-loss-5
~ see
Guide: The loss trends down but stays jittery, with small spikes that never settle.
check: What do you check first? | *The memory of the second average | The weights of the final layer | Overfitting
~ why
Guide: The likely cause: the running average of each weight's gradient sizes has too short a memory.
Guide: It remembers only the last few batches, so each weight's stride jumps around.
Guide: Unlike a learning rate that is too high, the swings do not grow.
~ note | fix
Guide: The fix: put the setting of that average back to 0.999.
see: break/4
topic: Flat over the first 100 steps
> picture | clinic-loss-6
~ see
Guide: The loss is flat or rising over the first 100 steps.
check: What do you check first? | Whether a checkpoint was loaded | *How the loss is wired | Overfitting
~ why
Guide: The likely cause: the learning rate is too low, or the loss is wired wrongly.
~ note | check
Guide: The check: try to overfit one small batch. A correctly wired model drives its loss to nearly zero.
see: break/0
topic: Nearly zero at once
> picture | clinic-loss-7
~ see
Guide: The loss falls to nearly zero within a few steps.
check: What do you check first? | The learning rate | A mean or a sum in the loss | *What the model sees of the answer
~ why
Guide: The likely cause: the answer is reaching the input.
Guide: The causal mask is missing, or the targets were not shifted by one position, so the model only has to copy.
~ note | check
Guide: The check: turn a batch back into text. The target at each position must be the next token.
see: break/1
topic: The first loss is too high
> picture | clinic-loss-8
~ see
Guide: The very first loss is well above 10.8, the value to expect for GPT-2 small.
check: What do you check first? | *The weights of the final layer | Overfitting | The warm-up
~ why
Guide: The likely cause: the model is confident and wrong before it has learned anything. Its starting logits are large.
~ note | fix
Guide: The fix: give the final layer smaller weights to start with, so that the logits start near zero.
see: break/3
topic: The first loss is too low
> picture | clinic-loss-9
~ see
Guide: The very first loss is below 10.8, the value to expect for GPT-2 small.
check: What do you check first? | The arithmetic of the loss | *Whether a checkpoint was loaded | The learning rate
~ why
Guide: The likely cause: random weights cannot know answers. So a checkpoint was loaded.
Guide: Or the loss is not averaging over the positions you think it is.
see: break/3
topic: Good loss, senseless scores
> picture | clinic-loss-10
~ see
Guide: The loss goes down in training, and the scores at evaluation are bad in a way that makes no sense.
check: What do you check first? | The warm-up | The memory of the second average | *Whether the loss is given logits
~ why
Guide: The likely cause: the loss was handed probabilities where it expects logits, so the softmax is applied twice.
Guide: The loss still falls, so the mistake is silent.
~ note | fix
Guide: The fix: pass the logits, and the index of the true token.
see: break/2
topic: From a mean to a sum
> picture | clinic-loss-11
~ see
Guide: Changing from a mean to a sum in the loss made the run diverge.
check: What do you check first? | *A mean or a sum in the loss | Whether a checkpoint was loaded | What the model sees of the answer
~ why
Guide: The likely cause: the two differ by a factor of the batch size, and so do their gradients.
Guide: It is the same as multiplying the learning rate by the batch size.
~ note | fix
Guide: The fix: use the mean. Learning rates are quoted for the mean.
see: batch/3
topic: The two losses part
> picture | clinic-loss-12
~ see
Guide: Training loss keeps falling, while validation loss is flat or rising.
check: What do you check first? | How the loss is wired | *Overfitting | The arithmetic of the loss
~ why
Guide: The likely cause: overfitting. In fine-tuning, it is usually too many passes over a small dataset.
~ note | fix
Guide: The fix: stop, and keep the checkpoint where validation loss was lowest. Or regularise.
see: overfitting/0
topic: It only looks like a failure
> picture | clinic-loss-13
~ see
Guide: The model trains well, and looks as if it fails on validation.
check: What do you check first? | The memory of the second average | The weights of the final layer | *How the inputs are scaled
~ why
Guide: The likely cause: the scaling of the inputs was recomputed on each split.
Guide: It must be computed once, on the training data, and applied unchanged.
see: break/1
`);
