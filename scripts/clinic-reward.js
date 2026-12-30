// The clinic: a symptom, time to choose what to check first, then the likely cause, the check and the fix.
// The cases are chapter 14, section 7, without its two on embedding models, which no story introduces. Each choice that is not the cause is the cause of another case.
PLAY.add('clinic-reward', `
# The clinic: preferences and rewards | card: The clinic: preferences and rewards
source: ch14_what_went_wrong.md, section 7 "Preference data and reinforcement learning"

topic: Longer is better, it says
> picture | clinic-reward-1
~ see
Guide: The reward model scores longer responses higher, whatever they say.
check: What do you check first? | *The length of the answers | Whether the raters agree | How hard the problems are
~ why
Guide: The likely cause: in the comparisons, the longer answer usually won. And length is the easiest feature to learn.
~ note | check
Guide: The check: plot the score against the length of the response.
see: reward-model/4
topic: Stuck near 60%
> picture | clinic-reward-2
~ see
Guide: The reward model's held-out accuracy is stuck near 60 percent.
check: What do you check first? | A penalty for length | *Whether the raters agree | How far the answers have moved
~ why
Guide: The likely cause: the raters disagree too much, or the guidelines are unclear.
~ note | fix
Guide: The fix: better labels. More training will not help.
see: reward-model/3
topic: Wild scores
> picture | clinic-reward-3
~ see
Guide: The reward model gives wild scores on unusual responses.
check: What do you check first? | Whether the raters agree | How easy the pairs are | *How far the answers have moved
~ why
Guide: The likely cause: it was fitted to responses like the SFT model's. Elsewhere, its output is an extrapolation.
~ note | fix
Guide: The fix: keep the policy close to the reference, so it stays where the reward model is reliable.
see: kl-penalty/1
topic: Higher reward, worse answers
> picture | clinic-reward-4
~ see
Guide: Reward rises, and the answers become long, flattering and full of caveats.
check: What do you check first? | *What the reward model likes | The policy and the reference | How easy the pairs are
~ why
Guide: The likely cause: reward hacking. The policy found what the reward model scores highly, which is not what people want.
~ note | check
Guide: The check: read samples. Compare with human ratings on a set never used for training.
~ note | fix
Guide: The fix: a stronger pull toward the reference, and a better reward model.
see: kl-penalty/0
topic: The wrong first loss
> picture | clinic-reward-5
~ see
Guide: The first DPO loss is not 0.693.
check: What do you check first? | The length of the answers | *The policy and the reference | Wrong labels
~ why
Guide: The likely cause: the policy and the reference differ at the start, or the masks differ between the two.
see: dpo/2
topic: DPO barely moves
> picture | clinic-reward-6
~ see
Guide: The DPO loss barely moves.
check: What do you check first? | The checker | Whether the reward checks the format | *How easy the pairs are
~ why
Guide: The likely cause: the pairs are too easy. The policy already ranks them correctly, so they carry almost no weight.
see: offline/1
topic: Only the length has changed
> picture | clinic-reward-7
~ see
Guide: After DPO, the model favours short answers, or long ones.
check: What do you check first? | *The length of the answers | The policy and the reference | Wrong labels
~ why
Guide: The likely cause: the chosen answers are systematically longer or shorter than the rejected ones. So DPO learns the length.
~ note | check
Guide: The check: compare the lengths of chosen and rejected answers in the data.
see: offline/2
topic: The loss falls, and so does quality
> picture | clinic-reward-8
~ see
Guide: The DPO loss goes toward zero, and quality falls.
check: What do you check first? | A penalty for length | *Wrong labels | How easy the pairs are
~ why
Guide: The likely cause: noisy labels. The loss can always be lowered by pushing the gap wider, even on pairs the raters got wrong.
see: offline/2
topic: Reward up, accuracy not
> picture | clinic-reward-9
~ see
Guide: In GRPO, reward rises, and held-out accuracy does not.
check: What do you check first? | How hard the problems are | How easy the pairs are | *The checker
~ why
Guide: The likely cause: the model found a flaw in the checker, or memorised the training problems.
~ note | check
Guide: The check: read the highest-reward answers by hand.
see: grpo/1
topic: Every group is flat
> picture | clinic-reward-10
~ see
Guide: In GRPO, nearly every group is flat: all attempts get the same reward.
check: What do you check first? | *How hard the problems are | The checker | How far the answers have moved
~ why
Guide: The likely cause: the problems are too hard or too easy, or the temperature is so low that all samples agree.
Guide: A flat group gives no signal.
~ note | fix
Guide: The fix: choose problems the model solves some of the time.
see: grpo/4
topic: Answers without end
> picture | clinic-reward-11
~ see
Guide: In GRPO, answers grow without limit.
check: What do you check first? | Whether the raters agree | *A penalty for length | The policy and the reference
~ why
Guide: The likely cause: the length bias of the loss, or nothing penalises length.
see: choose-method/4
topic: The format is lost
> picture | clinic-reward-12
~ see
Guide: After reinforcement learning, the model stops using the answer format.
check: What do you check first? | A penalty for length | Wrong labels | *Whether the reward checks the format
~ why
Guide: The likely cause: nothing in the reward requires it.
Guide: The format learned by copying erodes, unless the reward checks it, or the pull toward the reference holds it.
see: judge-loop/4
`);
