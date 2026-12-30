// RL environments, the eleventh story: time, memory, what to watch, and the environment as an evaluation. Chapter 5b, sections 4.4 to 4.6.
PLAY.add('envs-11-cost', `
# What it costs, and what to watch | card: What it costs
source: ch05b_rl_environments.md, section 4 "Using one in training"

topic: Waiting for tools
> picture | cst-time
~ write | @Writing
Guide: Writing the episodes takes most of the time, and the tools add to it.
~ tool | @Say
Guide: Say a tool takes two seconds, and is called twenty times in each of 64 episodes. One after another, that is 43 minutes of waiting.
~ par | @So
Guide: So many workers run at the same time.
door: calculator | time
math: To see the count, press Show the math.
topic: Memory while writing
> picture | cst-memory
~ keep | @While
Guide: While it writes, the server keeps the keys and values of every token, so that it does not compute them again. That store is called the cache.
~ small | @For
Guide: For GPT-2 small that is 37 kilobytes per token. An episode that fills its context of 1,024 tokens takes 38 megabytes.
~ room | @So
Guide: So memory is not the problem there. The context is: a whole episode, with every tool result, must fit in it.
~ big | @For
Guide: For Qwen3-4B it is the other way round. Its context is 32,768 tokens, and 8 episodes of that length take 39 gigabytes.
door: calculator | cache
math: To see both counts, press Show the math.
topic: The longest, not the average
> picture | cst-longest
~ avg | @The
= The average episode has 2,500 tokens. Which episode do you plan the memory for? | The average one | The longest one
~ long | @The
Guide: The longest one. A single episode that runs to 150,000 tokens takes 22 gigabytes by itself.
~ bound | @So
Guide: So bound every episode in tokens, and compute the memory for the bound.
topic: What to watch
> picture | cst-watch
~ terms | @Watch
Guide: Watch the objective term by itself. If the total reward rises and the objective stays flat, the policy is collecting shaping.
~ flat | @Watch
Guide: Watch the share of flat groups, and the share of episodes that are cut off.
~ held | @The
Guide: The training reward jumps up and down by more than the policy improves. So score saved checkpoints on the tasks that were set aside.
~ read | @And
Guide: And read twenty episodes. Reward hacking is usually obvious to a person within a minute, and invisible in the averages.
topic: The same environment as an evaluation
> picture | cst-evaluation
~ eval | @With
Guide: With the tasks that were set aside, and no update, the environment is an evaluation.
~ blind | @But
Guide: But the policy may have learned the grader's blind spots. Keep one grader that is never used as a reward.
~ recap | @Why
say aloud: Why is the memory planned for the longest episode? || Because one long episode can fill it by itself, whatever the average is.
~ open
leaves open: What does all of this look like in one real project?
topic: Fill the memory yourself
> picture | cst-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    time: `<p class="f">2 seconds × 20 calls × 64 episodes = 43 minutes</p>
      <p class="mute">Chapter 5b, section 4.4, "What it costs".</p>`,
    cache: `<p>Keys and values for each token, at 16 bits:</p>
      <table><tr><th></th><th>GPT-2 small</th><th>Qwen3-4B</th></tr><tr><td>Per token</td><td>2 × 12 blocks × 768 × 2 bytes = 37 KB</td><td>2 × 36 blocks × 8 heads × 128 × 2 bytes = 147 KB</td></tr><tr><td>Longest episode that fits the context</td><td>1,024 tokens</td><td>32,768 tokens, as served for training</td></tr><tr><td>One episode at that length</td><td>38 MB</td><td>4.8 GB</td></tr><tr><td>A group of 8 at that length</td><td>0.3 GB</td><td>39 GB</td></tr></table>
      <p>The trainer has a cost of its own. Computed the plain way, the scores for one episode at full length take 50,257 × 1,024 × 4 bytes = 0.2 GB for GPT-2 small, and 151,936 × 30,000 × 4 bytes = 18.2 GB for Qwen3-4B. The fix is to compute them for a slice of positions at a time.</p>
      <p class="mute">Chapter 5b, section 4.4, "What it costs".</p>`,
  },
});
