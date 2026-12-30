// Inference place, station "Why the bottlenecks differ". Spoken lines reuse chapter 7, section 2.
PLAY.add('inference-why-the-bottlenecks-differ', `
# Why the bottlenecks differ | card: Memory-bound and compute-bound
source: ch07_inference.md, "Overview: what you are learning here", sections 1 "The two phases", 2 "Why the bottlenecks differ", 3 "The KV cache" and 5 "Batching"

topic: Prefill, then decode
> picture | phases
~ prefill
Guide: Last time, one request became a prefill pass, and then one decode step for each further token.
> decode
~ answer | @answer
? Which phase produces the first output token? | *Prefill | The first decode step | A pass of its own
door: formula | steps
math: To see the number of passes, press Show the math.
topic: Arithmetic and memory
> picture | chip
~ arithmetic | @arithmetic
~ memory | @fetches
~ rates | @each
Guide: An accelerator does two things. It performs arithmetic, and it fetches the numbers to do arithmetic on from its memory. Each has its own maximum rate.
door: formula | rates
math: To see the two times, press Show the math.
topic: The cook and the porter
> picture | kitchen
~ cook | @arithmetic
~ porter | @carries
Guide: Picture a cook and a porter. The cook is the arithmetic. The porter carries ingredients from the store room, one tray at a time.
Guide: The cook does not wait for the whole store room to arrive. The cook chops each tray while the porter goes back for the next. So a step takes about as long as the slower of the two.
~ twice | @twice
= You swap in a chip with twice the compute and the same bandwidth. One decode step for one request now produces tokens... | about twice as fast | at the same rate
~ real | @gpt-2
Guide: Let us try it and look. This is GPT-2 small on the reference accelerator: one decode step, one request, one new token.
Guide: The cook finished after 0.0006 milliseconds. The step took 0.083. The cook was idle and the porter was the limit.
~ compute | 800
Guide: Now give the cook twice the compute.
Guide: The step time did not move. A cook who can chop a hundred onions a minute is no use if the porter brings one onion a minute.
> compute | 400
~ tokens | 2000
Guide: Now put more tokens in the pass. The weights are still read once, and the cook has more to do on each tray.
Guide: With enough prompt tokens in the pass, the cook becomes the limit. That is why prefill, which processes a whole prompt in one pass, is limited by compute.
door: formula | steptime
math: To see both times, worked out, press Show the math.
topic: What to compare on a specification sheet
> picture | sheet
~ ring | @bytes
~ cross | @flops
cost: Faster arithmetic does not buy faster decode. The number to compare on a specification sheet is bytes per second, not FLOPs.
door: calculator | chips
math: To see several chips, side by side, press Show the math.
topic: Intensity and the ridge point
> picture | intensity
~ weight | @answer:weight
~ mul | @answer:multiply
~ add | @answer:add
~ ratio | @answer:2n
~ ridge | @answer:ridge
~ idle | @answer:idle
say aloud: Show that a decode step for one request in 16 bits has intensity exactly 1. What does that say about buying a chip with faster arithmetic? || Every weight is read once, 2 bytes, and used for one multiply and one add, 2 FLOPs. So the intensity is 2N FLOPs over 2N bytes, which is 1 FLOP per byte. Against a ridge point of 133, the arithmetic units are idle more than 99% of the time, so a chip with twice the compute and the same bandwidth produces tokens at the same rate.
door: formula | intensity
door: derivation | fourlines
math: To see intensity and the ridge point, as formulas, press Show the math.
topic: The KV cache
> picture | reads
~ scan
~ redo | @redoing
Guide: Every decode step reads all the weights. What stops it from also redoing every earlier token?
~ save | @saved
~ use | @reads
Guide: A cache does. The keys and values of the earlier tokens are saved, and each later step reads them. It does not compute them again.
door: formula | cachesize
math: To see the size of the cache, press Show the math.
topic: Batching: one porter, many requests
> picture | batch
~ orders | 1 | 200
~ orders | 3 | @several
Guide: Now several requests arrive together. Each one is an order ticket, and each decode step makes one token for every ticket.
~ porter
Guide: There is still one porter. The porter is the memory bandwidth, and all the requests share it.
~ weights
Guide: The weights are carried once per step, and every order uses them.
~ boxes | @cache
Guide: But each order also has a box of its own: its cache. It is of no use to any other order.
~ orders | 1 | 300
~ orders | 32 | 3000 | @thirty-two
Guide: So the load grows with every order. In GPT-2 small, with 1,024 tokens of context each, one request reads 287 megabytes per step. Thirty-two requests read 1,457.
~ note | time per step: 0.096 ms → 0.49 ms | @step
~ note | tokens per second: 10,500 → 65,900 | @machine
Guide: The step takes about five times longer, but it makes 32 tokens instead of 1. The machine does 6.3 times the work.
~ idle
~ note | arithmetic 0.020 ms | reading 0.49 ms
Guide: And the cook is still waiting. In decode the porter stays the limit, because every order brings its own cache to carry.
door: formula | withcache
math: To see the bytes and the tokens per second, press Show the math.
~ fewer | @grows
leaves open: Each cache grows with every token of context. How big does it get, and what can make it smaller?
topic: Try the dials
> kitchen
math: All the math of this story is under Show the math.
`, {
  doors: {
    cachesize: `<p>What one token leaves in the cache, in bytes: a key and a value, in each of <i>L</i> layers, for each of <i>h</i><sub>kv</sub> heads, of <i>d<sub>k</sub></i> numbers each, at 2 bytes per number.</p>
      <div class="math"><i>b</i><sub>kv</sub> = 2 × <i>L</i> × <i>h</i><sub>kv</sub> × <i>d<sub>k</sub></i> × 2</div>
      <p>For GPT-2 small:</p>
      <div class="math">2 × 12 × 12 × 64 × 2 = 36,864 bytes</div>
      <p>A full sequence of 1,024 tokens holds 38 MB.</p>
      <p class="mute">Chapter 7, section 3, "How big it is".</p>`,
    steptime: `<p>The arithmetic and the fetching overlap, so a step takes about as long as the slower one:</p>
      <div class="math"><i>t</i> ≈ max(<i>t<sub>C</sub></i>, <i>t<sub>M</sub></i>)</div>
      <p>One decode step for GPT-2 small, with <i>N</i> the weights and 16-bit storage:</p>
      <table><tr><th></th><th>Amount</th><th>Rate</th><th>Time</th></tr>
      <tr><td>Arithmetic, <i>F</i> = 2<i>N</i></td><td>2.5 × 10<sup>8</sup> FLOPs</td><td>4 × 10<sup>14</sup> per second</td><td>0.0006 ms</td></tr>
      <tr><td>Reading memory, <i>M</i> = 2<i>N</i></td><td>2.5 × 10<sup>8</sup> bytes</td><td>3 × 10<sup>12</sup> per second</td><td>0.083 ms</td></tr></table>
      <p class="mute">Chapter 7, section 2, "Two rates".</p>`,
    rates: `<p>A step performs <i>F</i> floating-point operations and moves <i>M</i> bytes. The chip does <i>P<sub>F</sub></i> operations per second and reads <i>M<sub>b</sub></i> bytes per second.</p>
      <div class="math"><i>t<sub>C</sub></i> = <i>F</i> / <i>P<sub>F</sub></i> &nbsp;&nbsp; <i>t<sub>M</sub></i> = <i>M</i> / <i>M<sub>b</sub></i></div>
      <p class="mute">Chapter 7, section 2, "Two rates".</p>`,
    steps: `<p>The first output token comes out of the prefill pass. So an answer of |<i>A</i>| tokens takes</p>
      <div class="math">1 prefill pass + (|<i>A</i>| − 1) decode steps</div>
      <p>An answer of three tokens takes one prefill pass and two decode steps.</p>
      <p class="mute">Chapter 7, section 1.</p>`,
    intensity: `<p>Arithmetic intensity belongs to the computation: operations per byte it reads.</p>
      <div class="math">intensity = <i>F</i> / <i>M</i></div>
      <p>For one decode step of one request that is 2<i>N</i> / 2<i>N</i> = 1. With <i>R</i> tokens in the pass, the weights are still read once and each is used <i>R</i> times, so the intensity is <i>R</i>.</p>
      <p>The ridge point belongs to the chip. For the reference accelerator:</p>
      <div class="math"><i>P<sub>F</sub></i> / <i>M<sub>b</sub></i> = 4 × 10<sup>14</sup> FLOP/s / 3 × 10<sup>12</sup> byte/s ≈ 133 FLOPs per byte</div>
      <p class="mute">Chapter 7, section 2, "Arithmetic intensity and the roofline".</p>`,
    withcache: `<p>With <i>R</i> requests in a decode step, the weights <i>b<sub>w</sub></i> are read once and every request's cache <i>b</i><sub>seq</sub> is read too. That corrects "the intensity is <i>R</i>":</p>
      <div class="math">intensity = <i>R</i> × <span class="frac"><span><i>b<sub>w</sub></i></span><span><i>b<sub>w</sub></i> + <i>R</i> <i>b</i><sub>seq</sub></span></span></div>
      <p>GPT-2 small at 1,024 tokens of context: <i>b<sub>w</sub></i> = 249 MB and <i>b</i><sub>seq</sub> = 38 MB. However large the batch, the intensity stays below 249 / 38 = 6.6, far from the ridge point of 133.</p>
      <table><tr><th>Batch</th><th>Arithmetic</th><th>Bytes read</th><th>Reading</th><th>Tokens per second</th></tr>
      <tr><td>1</td><td>0.0006 ms</td><td>287 MB</td><td>0.096 ms</td><td>10,500</td></tr><tr><td>32</td><td>0.020 ms</td><td>1,457 MB</td><td>0.49 ms</td><td>65,900</td></tr></table>
      <p class="mute">Chapter 7, sections 3 and 5.</p>`,
    fourlines: `<p>Why comparing intensity with the ridge point tells you which time is larger:</p>
      <ol><li>The arithmetic is the slower one when <i>t<sub>C</sub></i> &gt; <i>t<sub>M</sub></i>.</li>
      <li>Write the two times out: <span class="frac"><span><i>F</i></span><span><i>P<sub>F</sub></i></span></span> &gt; <span class="frac"><span><i>M</i></span><span><i>M<sub>b</sub></i></span></span>.</li>
      <li>Multiply both sides by <i>P<sub>F</sub></i> and divide both by <i>M</i>: <span class="frac"><span><i>F</i></span><span><i>M</i></span></span> &gt; <span class="frac"><span><i>P<sub>F</sub></i></span><span><i>M<sub>b</sub></i></span></span>.</li>
      <li>The left side is the intensity and the right side is the ridge point.</li></ol>
      <p>Below the ridge point the computation is memory-bound. Above it, it is compute-bound.</p>`,
    chips(body) {
      const K = PLAY.kitchen;
      let h = '<p>Time per token for one request: the bytes of weights divided by the memory bandwidth.</p><table><tr><th>Chip</th><th>Compute</th><th>Bandwidth</th><th>GPT-2 small</th><th>Qwen3-4B</th></tr>';
      K.CHIPS.forEach(c => { h += '<tr><td>' + c[0] + '</td><td>' + c[1] + ' TFLOP/s</td><td>' + c[2] + ' TB/s</td><td>' + K.ms(K.times('GPT-2 small', c[1], c[2], 1).tM) + '</td><td>' + K.ms(K.times('Qwen3-4B', c[1], c[2], 1).tM) + '</td></tr>'; });
      body.innerHTML = h + '</table><p class="mute">The H100 has about 2.5 times the reference accelerator\'s compute and is only 12% faster here, because this number is set by bandwidth.</p>';
    },
  },
});
