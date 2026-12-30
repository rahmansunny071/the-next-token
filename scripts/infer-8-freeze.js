// Inference, the eighth story: a long prompt arrives while others are reading. Chapter 7, section 5.
PLAY.add('infer-8-freeze', `
# Someone else's long prompt | card: Chunked prefill and disaggregation
source: ch07_inference.md, sections 5 "Batching" and 4 "Latency metrics"

topic: Everyone waits
> picture | fz-freeze
~ flow | @32
Guide: Here are 32 people, reading text from Qwen3-4B. Each step takes 4.3 milliseconds, and every reader gets a token.
~ come | @arrives
Guide: Now a new request arrives, with a prompt of 8,000 tokens. Its prefill takes 322 milliseconds.
~ stop | @freezes
Guide: If all of it goes into one step, every reader's text freezes for a third of a second.
topic: Cut the prompt into chunks
> picture | fz-chunk
~ cut | @cuts
Guide: Chunked prefill cuts the prompt into pieces of 512 tokens. That makes 16 pieces.
~ one | @each
Guide: One piece goes into each step, next to the tokens of the readers.
~ smooth | @25
Guide: Now a reader waits 25 milliseconds for the next token. That is still 40 tokens a second, faster than anyone reads.
~ pay | @newcomer
Guide: The newcomer pays. Its first token comes after 391 milliseconds, and not 326. The work itself is the same.
door: calculator | chunks
math: To see both choices added up, press Show the math.
topic: Why a prompt can be cut
> picture | fz-why
~ first | @because
Guide: This works because of the cache. The first piece saves its keys and values.
~ next | @second
Guide: The second piece attends to them by reading them, and adds its own.
~ last | @last
Guide: The last piece gives the first token of the answer. After that, the request is an ordinary member of the batch.
topic: The average hides it
> picture | fz-average
~ same | @One
= One reader had a single gap of 326 milliseconds, the other 16 gaps of 25. Who has the better average? | The second reader | Neither
~ both | @Neither
Guide: Neither. Over 500 tokens, both average 5.3 milliseconds. And only one of them saw the text freeze.
~ look | @slowest
Guide: So look at the slowest gaps, and not at the average.
door: formula | average
math: To see both averages, press Show the math.
topic: A machine for each phase
> picture | fz-apart
~ split | @Disaggregation
Guide: Disaggregation goes further. Prefill runs on one machine, and decode on another.
~ send | @cache
Guide: The finished cache is sent across: 1.2 gigabytes, in about 24 milliseconds. The readers never see a long prefill.
~ size | @sized
Guide: Each side can be sized for its own limit. Prefill wants arithmetic. Decode wants bandwidth, and memory for many caches.
~ cost | @balance
Guide: The price is the trip over the network, and two sides to keep in balance. For a small system, chunks are usually better.
~ recap | @Who
say aloud: Who gains from smaller chunks, and who pays? || The people who are already reading gain, because their gaps stay short. The newcomer waits longer for the first token.
~ open
leaves open: Every request keeps a cache that grows. What happens when nobody knows how large it will become?
door: calculator | pools
math: To see how many machines each side needs, press Show the math.
topic: Set the chunk size yourself
> picture | fz-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    chunks: `<p>32 users receive text from Qwen3-4B, and a prompt of 8,000 tokens arrives. The queue is not counted.</p>
      <table><tr><th></th><th>Prefill in one step</th><th>Prefill in 16 chunks</th></tr><tr><td>New request: TTFT</td><td>322 + 4.3 = 326 ms</td><td>322 + 16 × 4.3 = 391 ms</td></tr><tr><td>Running users: TPOT meanwhile</td><td>322 + 4.3 = 326 ms, for 1 token</td><td>20.6 + 4.3 = 25 ms, for 16 tokens</td></tr></table>
      <p>These add the two times, which is slightly pessimistic, because arithmetic and memory reads overlap.</p>
      <p class="mute">Chapter 7, section 5, "Prefill gets in the way".</p>`,
    average: `<p>A running user with 500 tokens still to come:</p>
      <div class="math">in one step: (326 + 499 × 4.7) / 500 = 5.3 ms</div>
      <div class="math">in 16 chunks: (16 × 25 + 484 × 4.7) / 500 = 5.3 ms</div>
      <p>4.7 ms is the step afterwards, which also reads the new request's cache.</p>
      <p class="mute">Chapter 7, section 5, "Prefill gets in the way".</p>`,
    pools: `<p>Every request has a prompt of 8,000 tokens and an answer of 500.</p>
      <table><tr><th>Machine</th><th>Time</th><th>Requests per second</th></tr><tr><td>Prefill</td><td>322 ms per request</td><td>3.1</td></tr><tr><td>Decode, a batch of 32</td><td>499 steps of 15 ms, or 7.6 s</td><td>4.2</td></tr></table>
      <p>So 4 prefill machines keep about 3 decode machines busy: 12.4 against 12.6 requests per second.</p>
      <p class="mute">Chapter 7, section 5, "Prefill gets in the way".</p>`,
  },
});
