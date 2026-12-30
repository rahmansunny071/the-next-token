// The clinic: a symptom, time to choose what to check first, then the likely cause, the check and the fix.
// The cases are chapter 14, section 2. Each choice that is not the cause is the cause of another case.
PLAY.add('clinic-layers', `
# The clinic: gradients and layers | card: The clinic: gradients and layers
source: ch14_what_went_wrong.md, section 2 "A training run: gradients and layers"

topic: The gradients grow
> picture | clinic-layers-1
~ see
Guide: The gradient norm grows step after step.
check: What do you check first? | *What makes the gradients explode | The size of the model | Dead units
~ why
Guide: The likely cause: the gradients are exploding.
~ note | fix
Guide: The fix: clip the gradient norm. Then look for the cause: the learning rate, the first weights, or a missing norm.
see: step/5
topic: The activations spread out
> picture | clinic-layers-2
~ see
Guide: The spread of the activations grows, layer after layer.
check: What do you check first? | The size of the model | *The first weights and the norms | Whether the gradients are zeroed
~ why
Guide: The likely cause: the first weights do not suit the activation function, or a normalisation layer is missing.
~ note | check
Guide: The check: run one forward pass, and print the spread at a few depths. It should stay within a factor of 2 or 3.
see: break/3
topic: The activations die out
> picture | clinic-layers-3
~ see
Guide: The spread of the activations shrinks, layer after layer.
check: What do you check first? | What makes the gradients explode | Whether the gradients are zeroed | *Dead units
~ why
Guide: The likely cause: the signal is dying. There are dead units, first weights that are too small, or layers that receive no gradient.
Guide: The early layers will get vanishing gradients.
see: depth/2
topic: The early layers stand still
> picture | clinic-layers-4
~ see
Guide: The loss is falling, and the early layers have hardly changed from their random start.
check: What do you check first? | *The updates of the early layers | The size of the model | What makes the gradients explode
~ why
Guide: The likely cause: the last few layers get healthy gradients, and fit the data. The early layers get almost none.
Guide: The loss still falls, because the late layers make what they can of the features they are given.
~ note | check
Guide: The check: for each layer, divide the size of the update by the size of the weights. About 0.001 is healthy.
see: break/5
topic: The steps are too large
> picture | clinic-layers-5
~ see
Guide: The update is a tenth of the size of the weights, or more.
check: What do you check first? | Dead units | *The learning rate | The residual connections
~ why
Guide: The likely cause: the step is overwriting the weights. The learning rate is too high, or the gradients are exploding.
see: break/5
topic: Deeper is worse
> picture | clinic-layers-6
~ see
Guide: The loss falls very slowly, and adding depth makes it worse.
check: What do you check first? | Whether the gradients are zeroed | The learning rate | *The residual connections
~ why
Guide: The likely cause: there are no residual connections. This is the degradation problem.
see: residual/0
topic: Both losses stay high
> picture | clinic-layers-7
~ see
Guide: Training and validation loss both stay high, and fall slowly.
check: What do you check first? | *The size of the model | The updates of the early layers | The first weights and the norms
~ why
Guide: The likely cause: the model is too large for the budget. It is not wrong. There is not enough data or compute to train it.
~ note | fix
Guide: The fix: make it smaller, or train longer.
see: scaling/2
topic: Old gradients in the update
> picture | clinic-layers-8
~ see
Guide: The update uses a gradient that seems to include earlier steps.
check: What do you check first? | The residual connections | *Whether the gradients are zeroed | The first weights and the norms
~ why
Guide: The likely cause: the gradients were not zeroed. The backward pass adds to each gradient, and does not overwrite it.
~ note | fix
Guide: The fix: zero the gradients once per update. If they are gathered over several passes, zero them after the update, and not after each pass.
see: step/4
`);
