// RL environments, the seventh story: the five pieces of code, the sandbox, the simulated user and the layers of the grader. Chapter 5b, sections 3.1 to 3.4.
PLAY.add('envs-7-build', `
# From paper to a program: the sandbox and the grader | card: From paper to a program
source: ch05b_rl_environments.md, section 3 "Building one"

topic: Five pieces
> picture | bld-pieces
~ load | @The
Guide: The task loader reads or generates the tasks. The environment class holds the state of one episode.
~ tools | @Each
Guide: Each tool is a function. It takes arguments, changes the state, and returns text.
~ parse | @The
Guide: The parser turns the policy's text into: this tool, these arguments. Or it returns a readable error.
~ grade | @And
Guide: And the grader returns the reward, with the value of each term separately.
topic: The sandbox
> picture | bld-sandbox
~ run | @The
Guide: The tools may run code that the policy wrote. And the policy is rewarded for finding shortcuts.
~ seal | @So
Guide: So each episode gets a container of its own: no secrets inside, no network, and limits on memory, disk and time.
~ hist | @A
= A repository is copied in, from just before a bug was fixed, with its whole history. What can the policy read there? | The fix | Nothing useful
~ fix | @The
Guide: The fix. It is still there, one commit later.
topic: Who plays the user?
> picture | bld-user
~ script | @A
Guide: A fixed script is free, and the same every time. But it cannot react to what the policy says.
~ model | @A
Guide: A model reacts naturally. But it costs a call per turn, and sometimes it gives the answer away.
~ real | @Recorded
Guide: Recorded conversations are realistic. But the policy's replies do not change what the user says next.
topic: The grader, in layers
> picture | bld-layers
~ form | @Cheap
Guide: Cheap and certain checks run first. Is there a final answer, in the required place? If not, scoring stops.
~ out | @Then
Guide: Then the outcome. Does the answer match? Is the forgotten fact gone from the store?
~ pre | @Then
Guide: Then the checks before the judge: no list of guesses, and no forbidden value.
~ judge | @Only
Guide: Only what code cannot decide goes to the judge model.
topic: When a grader fails
> picture | bld-fails
~ net | @A
Guide: A judge is a network call, and network calls fail. Decide beforehand what a missing score means.
~ drop | @If
Guide: If the failed term carries the main signal, drop the episode. A made-up zero would teach the wrong thing.
~ side | @If
Guide: If it is only a side check, count the term as zero. The episode trains on its other terms.
~ recap | @Why
say aloud: Why does the judge model run last? || Because the checks in code are cheap and certain, and the judge is expensive and uncertain.
~ open
leaves open: The program is written. How do you know that it is right?
topic: Send an answer through yourself
> picture | bld-yourself
> play
`);
