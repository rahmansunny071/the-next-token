// Inference, the sixth story: what a person waits for, and its names. Chapter 7, section 4.
// computed: 0.99 = 1 - 0.01
PLAY.add('infer-6-latency', `
# What does the person wait for? | card: TTFT and TPOT
source: ch07_inference.md, section 4 "Latency metrics"

topic: The first wait
> picture | lt-first
~ send | @sends
Guide: Someone sends a question, and for a while nothing appears.
~ name | @time
Guide: This wait is the time to first token, TTFT. A user feels it as dead time.
~ from | @queue
Guide: It is made of the queue, and then prefill. So it grows with the length of the prompt.
topic: The gaps between tokens
> picture | lt-gaps
~ flow | @the
Guide: Then the answer flows. The gap between one token and the next is the time per output token, TPOT.
~ decode | @decode
Guide: It comes from decode: the bytes that a step reads, over the bandwidth.
~ read | @five
Guide: A person reads about five tokens a second. That is 200 milliseconds for each token.
~ slow | @Slower
Guide: Faster than that, the text waits for the reader. Slower, and the reader waits for the text.
topic: The whole answer
> picture | lt-whole
~ long | @an
Guide: Take an answer of 500 tokens, with 0.7 seconds to the first token, and a gap of 40 milliseconds.
~ which | @Which
= Which part takes most of the time? | The first wait | The gaps
~ sum | @The
Guide: The gaps. The whole answer takes 20.7 seconds, and 20 of those are TPOT.
door: formula | endtoend
math: To see the sum, press Show the math.
topic: What the machine does: throughput
> picture | lt-machine
~ all | @Throughput
Guide: Throughput is counted for the machine: the output tokens per second, over all its users.
~ bad | @enormous
Guide: Make the batch enormous, and throughput rises. But every user waits so long that they give up.
~ good | @Goodput
Guide: Goodput counts only what also meets the latency targets.
~ fewer | @800
Guide: A machine that makes 800 tokens a second, with gaps of 400 milliseconds, has worse goodput than one that makes 500 inside a target of 150.
topic: The slowest ones
> picture | lt-slow
~ median | @reported
Guide: Latency is reported as percentiles, not averages. The median, p50, is what a typical request sees.
~ tail | @slowest
Guide: p99 marks the slowest 1%. That is what users remember.
~ hundred | @One
= One action needs 100 calls, and waits for all of them. How likely is it that at least one is among the slowest 1%? | 1% | 63%
~ likely | @chain
Guide: 63%. In a chain of many calls, the rare slow case becomes the common experience.
door: formula | tail
math: To see how 1% becomes 63%, press Show the math.
topic: How many at once?
> picture | lt-flight
~ arrive | @five
Guide: Say that five requests arrive every second, and each one stays for eight seconds.
~ forty | @40
Guide: Then 40 are there at once, and the cache must have room for 40 sequences.
~ recap | @Which
say aloud: Which of the two waits does a longer prompt make longer? || The time to first token. Prefill has more to read.
~ open
leaves open: Many requests are there at once. Who gets a place in the batch, and when?
door: formula | little
math: To see this law by its name, press Show the math.
topic: Set the waits yourself
> picture | lt-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    endtoend: `<div class="math">end-to-end = TTFT + (output tokens − 1) × TPOT</div>
      <p>For 500 tokens, with a TTFT of 0.7 s and a TPOT of 40 ms:</p>
      <div class="math">0.7 + 499 × 0.04 = 20.7 s</div>
      <p class="mute">Chapter 7, section 4.</p>`,
    tail: `<p>One call misses the slowest 1% with a chance of 0.99. All 100 miss it with a chance of 0.99<sup>100</sup>. So at least one lands in it with a chance of</p>
      <div class="math">1 − 0.99<sup>100</sup> = 63%</div>
      <p class="mute">Chapter 7, section 4.</p>`,
    little: `<p>Little's law: the number of requests in flight is the arrival rate times the average time each one spends in the system.</p>
      <div class="math">5 requests a second × 8 seconds = 40</div>
      <p class="mute">Chapter 7, section 4.</p>`,
  },
});
