// RL environments, the fourth story: the starting state, the tools, what the policy is shown, and the four limits. Chapter 5b, sections 2.3 to 2.6.
PLAY.add('envs-4-limits', `
# The world of an episode: start, tools and limits | card: Start, tools and limits
source: ch05b_rl_environments.md, section 2 "Designing one"

topic: The same start for everyone
> picture | wld-start
~ same | @Every
Guide: Every episode of a task begins from the same state. Otherwise the rewards in a group differ for reasons that are not the policy's doing.
~ reset | @So
Guide: So reset completely: a fresh note store, with nothing left over from the last episode.
~ seed | @Fix
Guide: Fix the randomness too. And if a tool calls a live website, record its answers once, and replay them.
topic: The tools
> picture | wld-tools
~ few | @Give
Guide: Give it few tools, each with one clear job. Five well-described tools beat twenty that overlap.
~ error | @A
Guide: A malformed tool call comes back as an observation: unknown argument. The policy can read that, and correct it.
~ find | @The
= The note says: peanut allergy. The policy searches for: nuts. The search matches only exact words. Can training fix this? | Yes | No
~ no | @No
Guide: No. No amount of training changes the search. The tool has to make the right thing possible.
topic: What the policy is shown
> picture | wld-shown
~ leak | @Do
Guide: Do not leak the answer. A list of files must not include the hidden tests.
~ cut | @Bound
Guide: Bound the size. A result of 50,000 tokens would fill the context. Cut it, and say that it was cut.
~ keep | @And
Guide: And keep the format stable, because the policy learns to read it.
topic: Four limits
> picture | wld-limits
~ four | @Four
Guide: Four limits are needed: turns in an episode, tokens in a turn, tokens in an episode, and time on the clock.
~ inside | @Say
Guide: Say an episode may have 96 turns, of 2,048 tokens each. Then every turn is inside its limit, and the episode can still reach 196,608 tokens.
~ forgot | @So
Guide: So the tokens of an episode need a limit of their own: here 8,192. It is the one most often left out.
door: calculator | longest
math: To see the count, press Show the math.
~ recap | @Which
say aloud: Which limit is most often left out, and what does it stop? || The tokens of an episode. It stops many long turns that are each within their own limit.
~ open
leaves open: The episode has ended. What was it worth?
topic: Set the limits yourself
> picture | wld-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    longest: `<p>With a limit on turns and a limit on tokens for each turn, and nothing else:</p>
      <p class="f">96 × 2,048 = 196,608 tokens</p>
      <table><tr><th>Limit</th><th>What it stops</th><th>Example</th></tr><tr><td>Turns per episode</td><td>A policy that never stops calling tools</td><td>96</td></tr><tr><td>Tokens per turn</td><td>One endless turn</td><td>2,048</td></tr><tr><td>Tokens per episode</td><td>Many long turns that are each within their own limit</td><td>8,192</td></tr><tr><td>Wall-clock time</td><td>A tool that hangs</td><td>10 minutes</td></tr></table>
      <p class="mute">Chapter 5b, section 2.6, "Decision 5: the end, and the limits".</p>`,
  },
});
