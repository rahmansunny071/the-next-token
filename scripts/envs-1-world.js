// RL environments, the first story: the memory assistant, and the seven parts of an environment. Chapter 5b, the opening story and section 1.1.
PLAY.add('envs-1-world', `
# A world to act in: the memory assistant | card: A world to act in
source: ch05b_rl_environments.md, section "The whole chapter in one story"; section 1 "What an environment is"

topic: When the task takes thirty steps
> picture | env-steps
~ sum | @For
Guide: For 17 plus 26, the prompt, the answer and the score are all easy.
~ bug | @Fixing
Guide: Fixing a bug takes thirty steps: read files, run tests, edit, run again.
~ ask | @So
Guide: So what is the prompt? What does the policy act on, and what does it see back? When is the attempt over, and who says whether it went well?
~ world | @Somebody
Guide: Somebody has to build the answers to these questions. What they build is called an environment.
topic: The memory assistant
> picture | env-assistant
~ talk | @A
Guide: A made-up user talks to an assistant in several separate conversations. The assistant never sees an earlier one again.
~ store | @What
Guide: What it has instead is a note store, with tools: save a note, search the notes, forget a note.
~ ask | @Afterwards
Guide: Afterwards it is asked questions, each in a fresh conversation.
topic: Five kinds of question
> picture | env-kinds
~ recall | @Recall
Guide: Recall: the user said a fact once, and the assistant answers with it.
~ update | @Updating
Guide: Updating: the user has moved to Leeds. The old city is now the wrong answer.
~ forget | @Forgetting
Guide: Forgetting: the user asked for a fact to be forgotten. So it is gone from the store, and never appears again.
~ volunteer | @Volunteering
Guide: Volunteering: asked about pad thai, the assistant brings up the peanut allergy without being asked.
~ abstain | @Abstaining
Guide: Abstaining: the user never said it. So the right answer is: you haven't told me.
topic: The seven parts
> picture | env-parts
~ tasks | @The
Guide: The task set is the collection of tasks: here, 2,000 made-up users. The starting state is an empty note store.
~ acts | @The
Guide: The actions are what the policy may do: use a tool, or reply. The observations are what it is shown after each action.
~ end | @The
Guide: The limits say when an attempt is cut off. The grader turns a finished attempt into a number, the reward.
~ box | @And
Guide: And the sandbox is the sealed place where the tools run.
topic: Only the policy learns
> picture | env-learns
~ fixed | @Everything
Guide: Everything else is written by people, and stays fixed during training.
~ mistake | @By
= By mistake, the grader pays for a long answer. What does the policy learn? | To ignore it | To write long answers
~ long | @To
Guide: To write long answers. A mistake in the environment is learned as if it were the task.
~ recap | @What
say aloud: What is an environment? || Everything in the training loop that is not the policy.
~ open
leaves open: The parts are named. What happens in one attempt?
topic: Sort the parts yourself
> picture | env-yourself
> play
`);
