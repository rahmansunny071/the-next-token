// Inference, the eighteenth story: the four questions about any deployment. Chapter 7, section 10.
PLAY.add('infer-18-habit', `
# Four questions before you run anything | card: Capacity, TTFT, TPOT and throughput
source: ch07_inference.md, section 10 "The arithmetic, worked end to end"

topic: Does it fit?
> picture | ha-fit
~ box | @GPT-2
Guide: Here is GPT-2 small, with 32 requests of 1,024 tokens, on a chip with 80 gigabytes.
~ fill | @weights
Guide: The weights take a quarter of a gigabyte, the caches 1.21, and 10 are allowed for overhead.
~ yes | @fits
Guide: That is 11.5 of 80. It fits, with a lot of room.
door: formula | fit
math: To see this as one line, press Show the math.
topic: How long before it starts?
> picture | ha-start
~ work | @wait
Guide: Next, the wait for the first token. The arithmetic of the prompt, over the compute that is really achieved: about half of the peak.
~ ms | @1.3
Guide: For a full prompt that is 1.3 milliseconds, plus any time in the queue.
door: formula | start
math: To see this one worked out, press Show the math.
topic: How fast does it flow?
> picture | ha-flow
~ bytes | @gap
Guide: Then the gap between tokens. All the bytes that one step reads, over the bandwidth: 0.49 milliseconds.
~ most | @What
= What takes up more of those bytes? | The weights | The caches
~ cache | @The
Guide: The caches, by far. In Qwen3-4B, with the same requests, it is the weights.
door: formula | flow
math: To see the bytes and the bandwidth, press Show the math.
topic: How much can it serve?
> picture | ha-serve
~ per | @throughput
Guide: Last, the throughput. Each step makes 32 tokens, so the machine makes 65,900 a second.
~ target | @target
Guide: That counts only while the gap between tokens meets its target.
door: formula | serve
math: To see the division, press Show the math.
topic: Raise the batch until something stops it
> picture | ha-raise
~ up | @Now
Guide: Now put more requests in the batch, and the throughput rises. So do the memory and the gap between tokens.
~ full | @410
Guide: For Qwen3-4B, memory is full at 410 requests. The gap is then 23 milliseconds.
~ gpt | @GPT-2
Guide: GPT-2 small could hold 1,847. That is 58 times as many, for only 20% more throughput, and everyone's tokens come 48 times slower.
~ so | @reason
Guide: So free room is no reason to fill the memory.
door: calculator | raise
math: To see both models, before and after, press Show the math.
topic: What a token costs
> picture | ha-cost
~ price | @of
Guide: The cost of a token is the price of the machine, divided by what it makes. Assume 2 dollars an hour for one accelerator.
~ big | @70
Guide: A model with 70 billion parameters, on eight of them, costs 91 cents for a million tokens, with a batch of 64.
~ alone | @one
Guide: On the same machine, with one request at a time, the cost in dollars is 26. Only the batch is different.
~ recap | @Which
say aloud: Which four questions do you ask about a deployment, and in which order? || Does it fit? How long before it starts? How fast does it flow? How much can it serve?
~ open
leaves open: All of this was a server, with many users. What if the machine is your own laptop?
door: calculator | cost
math: To see the prices, press Show the math.
topic: Work out a machine yourself
> picture | ha-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    fit: `<div class="math"><i>b<sub>w</sub></i> + <i>R</i> × |seq| × <i>b</i><sub>kv</sub> + overhead ≤ memory</div>
      <p>GPT-2 small, 32 requests of 1,024 tokens:</p>
      <div class="math">0.25 + 1.21 + 10 = 11.5 GB of 80 GB</div>
      <p>Qwen3-4B: 8.0 GB of weights, 4.8 GB of cache and 10 GB of overhead, which is 22.9 GB.</p>
      <p class="mute">Chapter 7, section 10, "The habit".</p>`,
    start: `<p><i>u</i> is the utilisation, about 0.5 for prefill:</p>
      <div class="math">TTFT = <span class="frac"><span>2<i>N</i> × |<i>P</i>|</span><span><i>u</i> × <i>P<sub>F</sub></i></span></span> &nbsp; plus any time in the queue</div>
      <p>GPT-2 small: 0.25 trillion FLOPs at 200 TFLOP/s is 1.3 ms. Qwen3-4B: 41 ms.</p>
      <p class="mute">Chapter 7, section 10, "The habit".</p>`,
    flow: `<div class="math">TPOT = <span class="frac"><span><i>b<sub>w</sub></i> + <i>R</i> × |seq| × <i>b</i><sub>kv</sub></span><span><i>M<sub>b</sub></i></span></span></div>
      <table><tr><th></th><th>Bytes per step</th><th>At 3 TB/s</th></tr><tr><td>GPT-2 small</td><td>1.46 GB, of which 1.21 are cache</td><td>0.49 ms</td></tr><tr><td>Qwen3-4B</td><td>12.9 GB, of which 4.8 are cache</td><td>4.3 ms</td></tr></table>
      <p class="mute">Chapter 7, section 10, "The habit".</p>`,
    serve: `<div class="math">throughput = <i>R</i> / TPOT &nbsp; as long as TPOT ≤ target</div>
      <p>GPT-2 small: 32 tokens per 0.49 ms step is 65,900 tokens per second. Qwen3-4B: 32 tokens per 4.3 ms step is 7,500.</p>
      <p class="mute">Chapter 7, section 10, "The habit".</p>`,
    raise: `<table><tr><th>Model</th><th>Batch</th><th>Memory needed</th><th>TPOT</th><th>Throughput</th></tr><tr><td>Qwen3-4B</td><td>32</td><td>22.9 GB</td><td>4.3 ms</td><td>7,500 tokens/s</td></tr><tr><td>Qwen3-4B</td><td>410</td><td>79.9 GB, full</td><td>23 ms</td><td>17,600 tokens/s</td></tr><tr><td>GPT-2 small</td><td>32</td><td>11.5 GB</td><td>0.49 ms</td><td>65,900 tokens/s</td></tr><tr><td>GPT-2 small</td><td>1,847</td><td>80.0 GB, full</td><td>23 ms</td><td>79,200 tokens/s</td></tr></table>
      <p>With a target of 10 ms, latency would stop Qwen3-4B first, at a batch of about 145.</p>
      <p class="mute">Chapter 7, section 10, "The habit".</p>`,
    cost: `<p>At an assumed price of 2 dollars per accelerator per hour, for a machine that is busy all the time:</p>
      <table><tr><th>System</th><th>Throughput</th><th>Per million output tokens</th></tr><tr><td>GPT-2 small, batch of 32</td><td>65,900 tokens/s</td><td>0.8 cents</td></tr><tr><td>Qwen3-4B, batch of 32</td><td>7,500 tokens/s</td><td>7 cents</td></tr><tr><td>70 billion, eight accelerators, batch of 64</td><td>4,900 tokens/s</td><td>91 cents</td></tr><tr><td>The same, one request at a time</td><td>170 tokens/s</td><td>26 dollars</td></tr></table>
      <p class="mute">Chapter 7, section 10, "From throughput to cost".</p>`,
  },
});
