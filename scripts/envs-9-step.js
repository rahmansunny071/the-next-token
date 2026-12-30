// RL environments, the ninth story: the four programs and one training step. Chapter 5b, sections 4.1 and 4.2.
PLAY.add('envs-9-step', `
# Four programs and one training step | card: Four programs, one step
source: ch05b_rl_environments.md, section 4 "Using one in training"

topic: Four programs
> picture | stp-programs
~ one | @Training
Guide: Training with a checker was one program. With an environment there are four kinds, running at the same time.
~ trainer | @The
Guide: The trainer holds the policy, computes the loss, and updates the weights. It needs a GPU.
~ server | @The
Guide: The rollout server has a copy of the policy on a GPU of its own. It answers one kind of request: here is a conversation so far, write the next turn.
~ worker | @An
Guide: An environment worker runs one episode. It keeps the state, runs the tools, and enforces the limits. Many run side by side, on CPUs, with no model inside.
~ grader | @And
Guide: And the graders score the finished episodes.
topic: Why the server is separate
> picture | stp-server
~ why | @Writing
Guide: Writing an episode is inference: thousands of tokens, one at a time. An inference engine does this several times faster than the training code can.
~ price | @The
Guide: The price is that there are two copies of the policy. So after every update, the new weights must be pushed to the server.
~ stale | @That
= That push fails, and nobody notices. What happens? | The training stops | The server writes with old weights
~ old | @The
Guide: The server keeps writing with old weights. And the trainer learns from episodes its own policy would no longer produce.
topic: One step, in order
> picture | stp-order
~ push | @Push
Guide: Push the weights. Then draw tasks, and start a group for each: say 8 episodes of the same task.
~ loop | @A
Guide: A worker sends the conversation so far, gets the next turn back, runs the tool, and appends the result. This repeats for every turn.
~ save | @With
Guide: With every token the server sends back the probability that the policy gave it. The worker saves both.
~ score | @The
Guide: The grader scores each episode. The trainer computes the advantages inside each group, and updates the policy.
~ away | @Then
Guide: Then the episodes are thrown away, and the step starts again.
topic: Where the three policies are
> picture | stp-three
~ now | @The
Guide: The current policy is in the trainer.
~ saved | @The
Guide: The old policy is not a model here. It is the saved probabilities, stored beside the tokens of each episode.
~ ref | @The
Guide: The reference is in the trainer too. With LoRA it is the same model, with the adapter switched off.
~ recap | @What
say aloud: What crosses between the programs, and what never does? || Weights, text and numbers cross. A gradient never does.
~ open
leaves open: An episode gets one reward, at its end. How does that reach a turn at the start?
topic: Cut a connection yourself
> picture | stp-yourself
> play
`);
