// Post-training by judging, the sixth story: four problems of the plain loop, the three stages of RLHF, PPO's additions, and three policies.
// Every number is from chapter 5, sections 2.8 and 3.1 to 3.3.
PLAY.add('judging-6-costs', `
# What the plain loop costs, and what PPO adds | card: What PPO adds
source: ch05_rl_alignment.md, section 3 "RLHF with PPO"

topic: What is wrong with the plain loop
> picture | ppo-wrong
~ noisy | @gradient
Guide: The gradient is noisy. A few samples are a thin estimate, and one number is shared by every token.
~ once | @update
Guide: One update makes the policy slightly different. So the old batch is now a sample from the wrong policy.
~ write | @Writing
Guide: Writing 64 answers means running the policy once per token of every answer. All of that writing buys one update.
~ crude | @average
Guide: The average over a batch treats an easy prompt and a hard prompt as the same.
~ hack | @Nothing
Guide: Nothing stops the policy from learning the mistakes of the reward model. That is called reward hacking.
topic: The three stages
> picture | ppo-stages
~ sft | @First
Guide: First, copying. Demonstrations go in, and a model that answers in the right form comes out. That is the starting policy.
~ rm | @Second
Guide: Second, the reward model. People compare pairs, and a scorer comes out.
~ rl | @Third
Guide: Third, reinforcement learning. Only prompts go in. No answers, and no people.
~ name | @whole
Guide: The whole pipeline is called RLHF, reinforcement learning from human feedback.
topic: There is no right answer
> picture | ppo-climb
~ tries | @right
Guide: There is no right answer anywhere in the third stage. The policy moves toward whichever of its own attempts scored best.
~ next | @improved
Guide: The next round samples from the improved policy. Some attempts are better still, and those are pushed up in turn.
~ never | @never
Guide: But it can only reinforce what it happens to try. If it never writes a good answer, there is nothing good to push up.
topic: Three additions
> picture | ppo-adds
~ clip | @PPO
Guide: PPO reuses a batch for several updates. A probability ratio corrects for the reuse, and a clip limits it.
~ value | @value
Guide: A value model predicts the usual reward for each prompt. It takes the place of the plain average.
~ ref | @reference
Guide: And a frozen reference, with a penalty for moving away from it. That penalty is called the KL penalty.
topic: Three policies
> picture | ppo-three
~ current | @current
Guide: The current policy is the model being trained. It changes at every update.
~ old | @old
Guide: The old policy is the current policy as it was when this batch was written. It is only stored probabilities, not a second model.
~ refer | @reference
Guide: The reference is the policy as it was before reinforcement learning started. It never changes.
~ limits | @limits
Guide: So there are two limits. The clip says: not far in one iteration. The KL penalty says: not far over the whole run.
~ recap | @policies
say aloud: Which two of the three policies are frozen copies, and when was each one taken? || The old policy, when this batch was written. And the reference, before reinforcement learning started.
~ open
leaves open: How can a batch from the old policy still teach the current one?
topic: Match them yourself
> picture | ppo-yourself
> play
`);
