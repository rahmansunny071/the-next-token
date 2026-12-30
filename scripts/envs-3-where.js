// RL environments, the third story: the five stages, the four places a fix can go, and the task set. Chapter 5b, sections 2.1 and 2.2, and "The life of an environment, in five stages".
PLAY.add('envs-3-where', `
# Should this be reinforcement learning at all, and which tasks | card: Is it worth building?
source: ch05b_rl_environments.md, section "The whole chapter in one story"; section 2 "Designing one"

topic: Five stages, and one of them trains
> picture | fix-stages
~ five | @An
Guide: An environment is designed, built and tested. Then it is used to train, and to evaluate.
~ one | @Only
Guide: Only the fourth stage trains anything, and only the policy. The first three use no GPU.
~ free | @Most
Guide: Most of what goes wrong in training could have been caught in the third stage, for free.
topic: Where is it cheapest to fix?
> picture | fix-cheapest
~ prompt | @A
Guide: A model does something wrong. First look at the prompt. Perhaps it was not asked clearly. That takes minutes to fix.
~ tools | @Then
Guide: Then look at the tools. A search that never finds the note cannot be fixed by training. That takes hours.
~ sft | @Then
Guide: Then examples. If you can write the right behaviour, the model can copy it. That takes days.
~ rl | @Reinforcement
Guide: Reinforcement learning in an environment comes last. It takes weeks, and GPU time for every step.
topic: When it is worth it
> picture | fix-worth
~ when | @It
Guide: It is worth its cost when the right actions cannot be written down, and the result can be checked.
~ mem | @The
Guide: The memory assistant is such a case. No rule says when to save a note. But a program can check whether the fact was remembered.
topic: Tasks that are solved sometimes
> picture | fix-sometimes
~ from | @Tasks
Guide: Tasks come from a dataset with answers, from a program, from a model whose tasks are then filtered, or from real use.
~ some | @The
= The policy tries one task 8 times. When does the group teach something? | All 8 succeed | Some succeed
~ flat | @When
Guide: When some succeed and some fail. A task that is always solved, or never, gives a flat group. It teaches nothing.
topic: A good set of tasks
> picture | fix-good
~ cover | @Cover
Guide: Cover every behaviour you care about, in the proportions you care about.
~ vary | @Vary
Guide: Vary them. A thousand tasks that differ only in the numbers teach one trick.
~ held | @And
Guide: And set some aside that the policy never trains on. On the others, the reward can rise by memorising them.
~ recap | @When
say aloud: When is reinforcement learning the right place for a fix? || When nobody can write the right behaviour, but a program can tell whether it happened.
~ open
leaves open: The tasks are chosen. What can the policy do in them, and when does it have to stop?
topic: Choose where to fix it yourself
> picture | fix-yourself
> play
`);
