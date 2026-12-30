// Inference, the tenth story: a batch that fitted stops fitting. Chapter 7, section 6.
PLAY.add('infer-10-full', `
# Out of memory, with no new requests | card: Token budgets and preemption
source: ch07_inference.md, section 6 "Paged attention, fragmentation and prefix caching"

topic: Nobody else comes in
> picture | fu-grow
~ start | @60
Guide: Qwen3-4B serves 60 requests, each with a prompt of 1,000 tokens. They take 14% of the memory for caches. Then nobody else is let in.
~ write | @token
Guide: Every step adds one token to each of them.
~ half | @46
Guide: After 46 seconds, the memory is 71% full.
~ full | @87
Guide: After 87 seconds it is full. There were 60 requests the whole time.
door: calculator | clock
math: To see the clock and the memory, press Show the math.
topic: Count tokens, not requests
> picture | fu-count
~ same | @sixty
Guide: At most sixty requests: that says nothing about memory. It can mean 60,000 tokens, or 420,000.
~ budget | @tokens
Guide: So the scheduler counts the tokens that are held in memory.
~ slow | @slower
Guide: The same growth also makes every step slower, because each step reads the whole cache. Here the time per step rose fourfold.
topic: How much room to allow
> picture | fu-allow
~ prompt | @room
Guide: How much room should a new request be given? If only its prompt is counted, 420 requests fit, and the memory runs out on the very next steps.
~ longest | @longest
Guide: If the longest possible answer is counted, 46 fit. It never runs out, and most of the memory stays empty.
~ middle | @typical
Guide: The usual choice is a typical answer: 105 fit. Now and then it runs out, so it needs a plan.
door: calculator | allowance
math: To see the three allowances, press Show the math.
topic: One request steps back
> picture | fu-preempt
~ pick | @is
Guide: The plan is called preemption. The scheduler picks one request, often the one that came last.
~ free | @frees
Guide: It frees its blocks, about one gigabyte, and keeps the token ids. They take almost no room.
~ queue | @queue
Guide: The request goes back to the queue, and the other 59 carry on.
topic: Building the cache again
> picture | fu-rebuild
~ long | @Writing
= Writing those 6,000 tokens took 87 seconds. How long does it take to rebuild the cache? | About as long | Under one second
~ fast | @Under
Guide: Under one second: about 280 milliseconds. All the tokens are known now, so they go through in parallel, as in any prefill.
~ pause | @stop
Guide: The user sees the text stop for a while, and then go on.
~ often | @constantly
Guide: Now and then this is fine. If it happens constantly, the server spends its work on caches that it has just thrown away. Then it should admit fewer tokens.
~ recap | @Why
say aloud: Why is it so much faster to rebuild a cache than to write the tokens the first time? || The first time, each token had to wait for the one before. Now all are known, and one prefill takes them together.
~ open
leaves open: The caches share the memory with the weights. Could the weights be smaller?
door: formula | rebuild
math: To see the time to rebuild, press Show the math.
topic: Set the allowance yourself
> picture | fu-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    clock: `<p>Qwen3-4B on the reference accelerator: 62 GB for cache, room for about 420,000 tokens.</p>
      <table><tr><th>Steps</th><th>Tokens per sequence</th><th>Tokens resident, 60 sequences</th><th>Cache used</th><th>Time per step</th><th>Clock</th></tr><tr><td>0</td><td>1,000</td><td>60,000</td><td>8.8 GB, 14%</td><td>5.6 ms</td><td>0 s</td></tr><tr><td>2,000</td><td>3,000</td><td>180,000</td><td>26.5 GB, 43%</td><td>11.5 ms</td><td>17 s</td></tr><tr><td>4,000</td><td>5,000</td><td>300,000</td><td>44.2 GB, 71%</td><td>17.4 ms</td><td>46 s</td></tr><tr><td>6,000</td><td>7,000</td><td>420,000</td><td>61.9 GB, 100%</td><td>23.3 ms</td><td>87 s</td></tr></table>
      <p class="mute">Chapter 7, section 6, "Running out of memory with no new requests".</p>`,
    allowance: `<table><tr><th>Allowance per request</th><th>Admitted</th><th>What happens</th></tr><tr><td>The prompt only, 1,000 tokens</td><td>420</td><td>Full at once</td></tr><tr><td>Prompt and a typical answer, 1,000 + 3,000</td><td>105</td><td>Runs out now and then</td></tr><tr><td>Prompt and the longest answer, 1,000 + 8,000</td><td>46</td><td>Never runs out, mostly empty</td></tr></table>
      <p>Each is 420,000 tokens divided by the allowance.</p>
      <p class="mute">Chapter 7, section 6, "Running out of memory with no new requests".</p>`,
    rebuild: `<p>One prefill over all 7,000 tokens, prompt and answer together, at 50% utilisation:</p>
      <div class="math">7,000 × 2<i>N</i> FLOPs, about 280 ms</div>
      <p>The freed room lasts the other 59 sequences</p>
      <div class="math">7,000 / 59 ≈ 118 steps, under 3 seconds</div>
      <p class="mute">Chapter 7, section 6, "Running out of memory with no new requests".</p>`,
  },
});
