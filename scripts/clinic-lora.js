// The clinic: a symptom, time to choose what to check first, then the likely cause, the check and the fix.
// The cases are chapter 14, section 5. Each choice that is not the cause is the cause of another case.
PLAY.add('clinic-lora', `
# The clinic: LoRA | card: The clinic: LoRA
source: ch14_what_went_wrong.md, section 5 "LoRA"

topic: Not far enough
> picture | clinic-lora-1
~ see
Guide: The training loss will not fall far enough.
check: What do you check first? | How it was merged | The base model | *The rank
~ why
Guide: The likely cause: the rank is too low for the change the task needs, or too few matrices are adapted.
~ note | fix
Guide: The fix: adapt every matrix before raising the rank. Then raise the rank.
see: merge/4
topic: A jump at the start
> picture | clinic-lora-2
~ see
Guide: The loss jumps or diverges at the start.
check: What do you check first? | *The strength of the adapter | The embedding table | The rank
~ why
Guide: The likely cause: the learning rate was chosen first, and then the scale of the adapter was raised. The two multiply.
~ note | fix
Guide: The fix: lower the learning rate by the factor that the scale went up.
see: lora/4
topic: The base model's answers
> picture | clinic-lora-3
~ see
Guide: The adapted model gives exactly the base model's answers.
check: What do you check first? | How it was merged | *What the optimizer was given | The strength of the adapter
~ why
Guide: The likely cause: the thin matrix of zeros is still zero.
Guide: The optimizer was not given the adapter's parameters, or they were left frozen.
~ note | check
Guide: The check: print the number of trainable parameters before training. It should be the adapter's count, not zero, and not the whole model.
see: merge/5
topic: Merged, and worse
> picture | clinic-lora-4
~ see
Guide: The merged model is worse than the unmerged one.
check: What do you check first? | The rank | What the optimizer was given | *How it was merged
~ why
Guide: The likely cause: it was merged into a quantised base, or the merge was done at low precision. The small change was rounded away.
~ note | fix
Guide: The fix: merge into full-precision weights, then quantise.
see: merge/2
topic: Nonsense from an adapter
> picture | clinic-lora-5
~ see
Guide: An adapter gives nonsense.
check: What do you check first? | *The base model | The rank | The embedding table
~ why
Guide: The likely cause: it is being applied to a different base model from the one it was trained on.
Guide: An adapter is a correction to one specific set of weights.
~ note | fix
Guide: The fix: keep the base model's name with the adapter file.
see: merge/5
topic: Markers it never learns
> picture | clinic-lora-6
~ see
Guide: New special tokens are never learned.
check: What do you check first? | The strength of the adapter | *The embedding table | The base model
~ why
Guide: The likely cause: the embedding table is frozen, so the new rows never move.
~ note | fix
Guide: The fix: mark the embedding table, or its new rows, trainable.
see: template/4
`);
