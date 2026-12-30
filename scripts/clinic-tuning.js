// The clinic: a symptom, time to choose what to check first, then the likely cause, the check and the fix.
// The cases are chapter 14, section 4. Each choice that is not the cause is the cause of another case.
PLAY.add('clinic-tuning', `
# The clinic: fine-tuning | card: The clinic: fine-tuning
source: ch14_what_went_wrong.md, section 4 "Supervised fine-tuning"

topic: It never stops
> picture | clinic-tuning-1
~ see
Guide: The model never stops, or runs on into a new question.
check: What do you check first? | *The end marker | General data in the mix | The number of passes
~ why
Guide: The likely cause: the end marker was not a target, or rows were cut off before it.
~ note | check
Guide: The check: turn a few training rows back into text, and look for the end marker among the targets.
see: template/3
topic: Fine in training, worse when served
> picture | clinic-tuning-2
~ see
Guide: Answers are fine in the training code, and worse when served.
check: What do you check first? | Replies that repeat | *The template | Multi-turn rows
~ why
Guide: The likely cause: the serving template differs from the training template.
~ note | check
Guide: The check: render the same conversation both ways, and compare the token ids.
see: template/6
topic: It writes the user's turn
> picture | clinic-tuning-3
~ see
Guide: The model writes the user's next turn.
check: What do you check first? | Rows that were cut | General data in the mix | *The mask of the loss
~ why
Guide: The likely cause: the loss was not masked, so user tokens were targets.
~ note | fix
Guide: The fix: mask everything except the assistant's tokens.
see: mask/5
topic: The second question starts afresh
> picture | clinic-tuning-4
~ see
Guide: The first answer is good, and a follow-up is answered as if it were a new conversation.
check: What do you check first? | *Multi-turn rows | The end marker | Replies that repeat
~ why
Guide: The likely cause: the data is all single-turn, so nothing ever rewarded using an earlier turn.
~ note | fix
Guide: The fix: add multi-turn conversations to the data.
see: demonstrations/2
topic: Wrong near the end
> picture | clinic-tuning-5
~ see
Guide: Long conversations go wrong near the end.
check: What do you check first? | General data in the mix | *Rows that were cut | The template
~ why
Guide: The likely cause: long rows were cut from the end, or dropped, so the model saw few late turns.
see: row/5
topic: The same opening every time
> picture | clinic-tuning-6
~ see
Guide: Every answer opens or closes the same way.
check: What do you check first? | The mask of the loss | Rows that were cut | *Replies that repeat
~ why
Guide: The likely cause: one reply appears many times in the data. In the lab's real run, one reply was repeated 152 times.
~ note | check
Guide: The check: count the most frequent replies and openings in the dataset.
~ note | fix
Guide: The fix: cap how often a reply or a phrasing may appear.
see: real-run/3
topic: Better at one job, worse at the rest
> picture | clinic-tuning-7
~ see
Guide: The model is good at the new job, and worse at ordinary instructions.
check: What do you check first? | *General data in the mix | The end marker | The template
~ why
Guide: The likely cause: a narrow dataset, with no general data mixed in. This is forgetting.
Guide: The lab's real run lowered a general score from 82.3 to 79.5.
~ note | check
Guide: The check: keep a general evaluation beside the task one.
~ note | fix
Guide: The fix: mix in general data, lower the learning rate, or train fewer passes.
see: gentle/0
topic: The held-out loss turns
> picture | clinic-tuning-8
~ see
Guide: Training loss falls, and held-out loss rises.
check: What do you check first? | The mask of the loss | *The number of passes | Multi-turn rows
~ why
Guide: The likely cause: too many passes over a small dataset.
~ note | fix
Guide: The fix: keep the checkpoint from the pass where held-out loss was lowest.
see: gentle/2
`);
