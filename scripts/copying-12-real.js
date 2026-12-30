// Post-training by copying, the twelfth story: one real run with LoRA, from the reason it was chosen to what it gave and cost.
// Every number is from chapter 4, section 3, "A real run, from the memory count to the result".
PLAY.add('copying-12-real', `
# A real run, from the data to the score | card: A real run
source: ch04_post_training.md, section 3 "Parameter-efficient tuning: LoRA"

topic: The job
> picture | real-job
~ model | @run
Guide: Here is one real run. There is no matching run on GPT-2 small, so this one is on Qwen3-4B, a model of 4 billion weights that already answers like an assistant.
~ tools | @had
Guide: It had to learn to use memory tools inside a conversation: store a fact about the user, search for it later, and forget it on request.
~ score | @score
Guide: Its score on the task was 30.7.
topic: Why LoRA was chosen
> picture | real-memory
~ all | @Training
Guide: Training all the weights needs 64 gigabytes, before the kept activations.
~ lora | @LoRA
Guide: LoRA at rank 64, on every matrix, needs about 10. Rank 64 is the top of the usual range, because this was a new skill.
~ open2 | @Nobody
Guide: Nobody ran the full version, so whether LoRA cost any score is not known.
door: derivation | memory
math: To count the adapter, press Show the math.
topic: A teacher writes the data
> picture | real-teacher
~ play | @much
Guide: A much larger model, the teacher, played the task in episodes. One episode is many sessions with the same user.
~ keep | @check
Guide: A check kept only the episodes with every checked answer right, and nothing private given away. The first attempt kept 96 of 1,000.
~ short | @teacher
Guide: The teacher often failed to bring up a remembered constraint without being asked, such as an allergy when suggesting a dish.
~ hint | @one
Guide: So one extra line in its prompt told it to search memory for constraints. On a trial, its success went from 5 percent to 60.
~ remove | @line
Guide: Then the line was removed from the saved conversations. The student learns to behave well from a prompt that never asked for it.
door: derivation | kept
math: To see the shares, press Show the math.
topic: The audit
> picture | real-audit
~ guess | @conversations
= The kept conversations had a perfect score. Were they good data? | Yes, the score was perfect | No, some still had faults
~ faults | @audit
Guide: An audit found conversations that end on a tool's result with no closing reply, answers cut off, tool calls with nothing in them, and one reply that appeared 152 times.
~ why | @score
Guide: The score did not look at how a conversation ends, or whether a reply had been seen before. A filter on the score is not a filter on quality.
~ clean | @faulty
Guide: The faulty rows were dropped, and repeats were capped at 3 copies. 2,783 conversations became 2,332, and the model was trained again from the start.
door: derivation | audit
math: To see every fault and its count, press Show the math.
topic: The run
> picture | real-run
~ rows | @Packing
Guide: Packing put about five conversations into one row. Each update used 16 rows, and the run made two passes over the data.
~ steps | @about
Guide: That is about 60 updates. The first 16 were the warm-up.
~ time | @took
Guide: It took 529 seconds on one accelerator, which is under nine minutes.
door: derivation | run
math: For the settings and the step count, press Show the math.
topic: What it gave, and what it cost
> picture | real-result
~ gain | @score
Guide: The score on the task rose from 30.7 to 52.9.
~ price | @score
Guide: But a general score for following instructions fell from 82.3 to 79.5. There was no general data in the mix.
~ frozen | @Freezing
Guide: Freezing the weights did not prevent this forgetting. It keeps the original model recoverable. It does not keep the behaviour of the adapted model unchanged.
~ recap | @perfect
say aloud: How could episodes with a perfect score contain faults? || The score did not look at how a conversation ends, or at repeats. A filter on the score is not a filter on quality.
~ open
leaves open: LoRA is one way to train something small. What are the others?
door: derivation | result
math: To compare the two datasets, press Show the math.
topic: Audit the rows yourself
> picture | real-yourself
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    memory: `<table><tr><th></th><th>Trained parameters</th><th>Training state</th><th>Frozen base weights</th><th>Total before activations</th></tr><tr><td>All weights trained</td><td>4.0 billion</td><td>64 GB</td><td>none</td><td>64 GB</td></tr><tr><td>LoRA, as in this run</td><td>132 million</td><td>2.1 GB</td><td>8 GB</td><td>about 10 GB</td></tr></table>
      <p>The settings were <i>r</i> = 64 and <i>α</i> = 128, so the scale is 2. All seven matrices of every block got an adapter:</p>
      <table><tr><th>Matrix of Qwen3-4B</th><th><i>A</i> and <i>B</i></th></tr><tr><td>Query: 2,560 × 64 + 64 × 4,096</td><td>425,984</td></tr><tr><td>Key and value: 2,560 × 64 + 64 × 1,024</td><td>229,376 each</td></tr><tr><td>Output: 4,096 × 64 + 64 × 2,560</td><td>425,984</td></tr><tr><td>The three feed-forward matrices</td><td>786,432 each</td></tr><tr><td>One block</td><td>3,670,016</td></tr><tr><td>All 36 blocks</td><td>132 million, or 3.3%</td></tr></table>
      <p class="mute">Chapter 4, section 3, "Step 1" and "Step 2" of the real run.</p>`,
    kept: `<p>96 of 1,000 episodes is 9.6%. The trial of the extra line had 40 episodes: 5% succeeded before it, and 60% with it. The first dataset had 2,783 conversations, from 338 kept episodes.</p>
      <p class="mute">Chapter 4, section 3, "Step 3: the data".</p>`,
    audit: `<table><tr><th>Fault found</th><th>Rows</th><th>What it would teach</th></tr><tr><td>Ends on a tool's result, with no closing reply</td><td>158</td><td>To stop in the middle of a turn</td></tr><tr><td>A long answer cut off before its final line</td><td>42</td><td>To write answers that trail off</td></tr><tr><td>A tool call with empty arguments</td><td>21</td><td>To call tools with nothing in them</td></tr><tr><td>A word-for-word repeat of another row's reply</td><td>330, and one reply 152 times</td><td>A stock reply, in place of a behaviour</td></tr></table>
      <p class="mute">Chapter 4, section 3, "Step 3: the data".</p>`,
    run: `<p>About 60 updates of 16 rows is about 960 rows over two passes, so about 480 packed rows. With 2,332 conversations, that is roughly five to a row.</p>
      <table><tr><th>Setting</th><th>Value</th></tr><tr><td>Rows per update</td><td>16, as 2 rows on the device and 8 batches accumulated</td></tr><tr><td>Maximum row length</td><td>8,192 tokens</td></tr><tr><td>Passes over the data</td><td>2</td></tr><tr><td>Peak learning rate</td><td>10<sup>−4</sup>, with cosine decay</td></tr><tr><td>Warm-up</td><td>16 steps</td></tr><tr><td>Held-out loss at the end</td><td>0.37</td></tr></table>
      <p class="mute">Chapter 4, section 3, "Step 4: the settings, each with its reason".</p>`,
    result: `<table><tr><th></th><th>Before</th><th>After this run</th></tr><tr><td>Score on the task</td><td>30.7</td><td>52.9</td></tr><tr><td>General instruction following</td><td>82.3</td><td>79.5</td></tr></table>
      <p>The drop of 2.8 was over the project's limit of 2. The measured range was wide, from 5.7 points worse to 0.2 better. On a second scale, scored by code only:</p>
      <table><tr><th>Trained on</th><th>Rows</th><th>Rows about forgetting</th><th>Score overall</th><th>Score on forgetting</th></tr><tr><td>The first dataset</td><td>2,783</td><td>192</td><td>58.2</td><td>57.3</td></tr><tr><td>The cleaned dataset</td><td>2,332</td><td>43</td><td>59.4</td><td>61.8</td></tr></table>
      <p class="mute">Chapter 4, section 3, "Step 5: what it gave, and what it cost".</p>`,
  },
});
