// RL environments, the last story: a task as a folder, tens of thousands of tasks, what stays the same, and symptoms with their causes. Chapter 5b, sections 6 and 7.
PLAY.add('envs-14-others', `
# How others build them, and what goes wrong | card: How others build them
source: ch05b_rl_environments.md, section 6 "How the open tools and frontier teams do it"; section 7 "What goes wrong, and what it looks like"

topic: A task is a folder
> picture | oth-folder
~ folder | @In
Guide: In the open tool Harbor, a task is a folder: the instruction, a recipe for the container, the limits, a solution, and the tests.
~ during | @The
Guide: The agent works on the instruction inside the container. The tests are not there, so it cannot read or edit them.
~ after | @Only
Guide: Only when it has stopped are the tests copied in. They write one number, the reward, and the container is deleted.
topic: Tens of thousands of tasks
> picture | oth-thousands
~ hand | @Nobody
Guide: Nobody writes 20,000 tasks by hand. One agent proposes a task, one builds it, one attacks its grader, and a strong model tries it.
~ crash | @A
= A sandbox crashes in the middle of an episode. What reward does the episode get? | Zero | None
~ none | @None
Guide: None. A zero would lower the mean of its group, and blame the policy for what the machine did.
~ zero | @And
Guide: And if a strong model scores zero on every attempt, usually the task is broken. One benchmark score went from 42% to 95% after the graders and the tasks were repaired.
topic: The same at every size
> picture | oth-same
~ same | @What
Guide: What stays the same at every size: the seven parts, the cheat tests, and the bound on every episode.
~ paid | @And
Guide: And the rule that the policy learns exactly what is paid for.
~ closed | @How
Guide: How the largest closed labs build their training environments is not public.
topic: What you see, and the likely cause
> picture | oth-symptoms
~ hole | @The
Guide: The reward rises, and the score on the tasks set aside does not. Then the policy found a hole in the grader, or memorised the tasks.
~ every | @Every
Guide: Every episode scores the same from the first step. Then the tool calls are not being parsed, so no tool runs.
~ old | @The
Guide: The policy stops improving while its weights keep changing. Then the server is writing with old weights.
~ recap | @The
say aloud: The reward rises, and the score on the tasks set aside does not. What do you do first? || Read twenty transcripts with a high reward.
~ open
leaves open: The model is trained. What does it cost to use it?
topic: Find the cause yourself
> picture | oth-yourself
> play
`);
