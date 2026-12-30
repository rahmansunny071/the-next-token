// Inference, the seventh story: who gets a place in the batch, and when. Chapter 7, section 5.
PLAY.add('infer-7-batching', `
# Who gets a place in the batch? | card: Continuous batching
source: ch07_inference.md, section 5 "Batching"

topic: One read, many tokens
> picture | bt-why
~ one | @step
Guide: A decode step for one request reads all the weights, to make one token.
~ many | @32
Guide: A decode step for 32 requests reads the weights once too, and makes 32 tokens.
~ gain | @Qwen3-4B
Guide: For Qwen3-4B the step grows from 2.7 to 4.3 milliseconds, and the machine does 20 times the work.
~ trade | @slower
Guide: So each user's tokens come a little slower, and each token costs far less.
door: calculator | both
math: To see both models at both batch sizes, press Show the math.
topic: Batching the prompts
> picture | bt-prompts
~ pass | @32
= 32 prompts of 1,024 tokens go through one prefill pass together. Does the machine do more work per second? | Yes | No, about the same
~ same | @About
Guide: About the same. Prefill is limited by arithmetic, and 32 prompts have 32 times the arithmetic.
~ wait | @waits
Guide: And every request in that batch waits 32 times longer for its first token.
door: calculator | prefill
math: To see the two times of prefill, press Show the math.
topic: Waiting for the longest one
> picture | bt-static
~ fill | @four
Guide: Now four requests share a batch. Three of them need 50 tokens, and one needs 2,000.
~ hold | @Static
Guide: Static batching waits until all of them are finished. The three short ones are done early, and their places stay empty.
~ useful | @Only
Guide: Only 27% of the places ever made a token.
door: formula | slots
math: To see that share worked out, press Show the math.
topic: Let the next one in
> picture | bt-continuous
~ leave | @Continuous
Guide: Continuous batching decides again after every step. A request that is finished leaves.
~ join | @waiting
Guide: A waiting request takes its place on the very next step, so the batch stays full.
~ every | @every
Guide: Every serious serving system does this.
topic: What the scheduler decides
> picture | bt-loop
~ remove | @every
Guide: So after every step the scheduler removes what is finished, and frees its cache.
~ room | @room
Guide: Then it counts the room. There is a limit for the number of requests, and one for the number of tokens in the cache.
~ admit | @admits
Guide: It admits requests from the queue while there is room, and runs the step.
~ order | @shortest
Guide: The order of the queue matters. First come, first served is fair. The shortest prompt first lowers the average wait, and a long one may never start.
~ reject | @full
Guide: And when the queue is full, it is better to refuse a request at once than to let it wait for nothing.
~ recap | @What
say aloud: What does continuous batching fix that static batching does not? || Places that stand empty until the longest answer is finished. A waiting request takes them on the next step.
~ open
leaves open: A new request must be prefilled first. What happens to the people who are already reading?
topic: Run the batch yourself
> picture | bt-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    both: `<p>A decode step on the reference accelerator, with 1,024 tokens of context for each request. The step takes as long as the slower of the two times:</p>
      <div class="math"><i>t<sub>C</sub></i> = <span class="frac"><span>2<i>N</i> × <i>R</i></span><span><i>P<sub>F</sub></i></span></span> &nbsp;&nbsp; <i>t<sub>M</sub></i> = <span class="frac"><span><i>b<sub>w</sub></i> + <i>R</i> <i>b</i><sub>seq</sub></span><span><i>M<sub>b</sub></i></span></span></div>
      <table><tr><th>Model</th><th>Batch</th><th>Arithmetic</th><th>Bytes read</th><th>Reading</th><th>Throughput</th></tr><tr><td>GPT-2 small</td><td>1</td><td>0.0006 ms</td><td>287 MB</td><td>0.096 ms</td><td>10,500 tokens/s</td></tr><tr><td>GPT-2 small</td><td>32</td><td>0.020 ms</td><td>1,457 MB</td><td>0.49 ms</td><td>65,900 tokens/s</td></tr><tr><td>Qwen3-4B</td><td>1</td><td>0.020 ms</td><td>8.2 GB</td><td>2.7 ms</td><td>370 tokens/s</td></tr><tr><td>Qwen3-4B</td><td>32</td><td>0.64 ms</td><td>12.9 GB</td><td>4.3 ms</td><td>7,500 tokens/s</td></tr></table>
      <p class="mute">Chapter 7, section 5, "Why it is the whole economic case".</p>`,
    prefill: `<p>Only the arithmetic changes: it is multiplied by the length of the prompt, |<i>P</i>|.</p>
      <div class="math"><i>t<sub>C</sub></i> = <span class="frac"><span>2<i>N</i> × <i>R</i> |<i>P</i>|</span><span><i>P<sub>F</sub></i></span></span></div>
      <table><tr><th>Model, prompts of 1,024 tokens</th><th>Batch</th><th>Arithmetic</th><th>Moving bytes</th></tr><tr><td>GPT-2 small</td><td>1</td><td>0.64 ms</td><td>0.096 ms</td></tr><tr><td>GPT-2 small</td><td>32</td><td>20 ms</td><td>0.49 ms</td></tr><tr><td>Qwen3-4B</td><td>1</td><td>21 ms</td><td>2.7 ms</td></tr><tr><td>Qwen3-4B</td><td>32</td><td>660 ms</td><td>4.3 ms</td></tr></table>
      <p>GPT-2 small prefills 1.6 million tokens per second at both batch sizes.</p>
      <p class="mute">Chapter 7, section 5, "The same two times for prefill".</p>`,
    slots: `<p>4 slots run for 2,000 steps, which is 8,000 slot-steps. The answers have 50 + 50 + 50 + 2,000 = 2,150 tokens.</p>
      <div class="math">2,150 / 8,000 = 27%</div>
      <p class="mute">Chapter 7, section 5, "Three ways to form a batch".</p>`,
  },
});
