# Script: What does the person wait for? (#29)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch07_inference.md, section 4 "Latency metrics". The last column gives the lines in that file.
Story: `#latency`, in "Inference", after "Four ways to a smaller cache".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. The first wait** | | 627 to 643 |
| 1 | Someone sends a question, and for a while nothing appears. | opens with the picture `lt-first`, send |  |
| 2 | This wait is the time to first token, TTFT. A user feels it as dead time. | name |  |
| 3 | It is made of the queue, and then prefill. So it grows with the length of the prompt. | from |  |
| | **2. The gaps between tokens** | | 627 to 643 |
| 4 | Then the answer flows. The gap between one token and the next is the time per output token, TPOT. | opens with the picture `lt-gaps`, flow |  |
| 5 | It comes from decode: the bytes that a step reads, over the bandwidth. | decode |  |
| 6 | A person reads about five tokens a second. That is 200 milliseconds for each token. | read |  |
| 7 | Faster than that, the text waits for the reader. Slower, and the reader waits for the text. | slow |  |
| | **3. The whole answer** | | 627 to 643 |
| 8 | Take an answer of 500 tokens, with 0.7 seconds to the first token, and a gap of 40 milliseconds. | opens with the picture `lt-whole`, long |  |
| 9 | *Guess:* Which part takes most of the time? | which |  |
| 10 | The gaps. The whole answer takes 20.7 seconds, and 20 of those are TPOT. | sum |  |
| 11 | *Math:* To see the sum, press Show the math. | door: endtoend |  |
| | **4. What the machine does: throughput** | | 627 to 643 |
| 12 | Throughput is counted for the machine: the output tokens per second, over all its users. | opens with the picture `lt-machine`, all |  |
| 13 | Make the batch enormous, and throughput rises. But every user waits so long that they give up. | bad |  |
| 14 | Goodput counts only what also meets the latency targets. | good |  |
| 15 | A machine that makes 800 tokens a second, with gaps of 400 milliseconds, has worse goodput than one that makes 500 inside a target of 150. | fewer |  |
| | **5. The slowest ones** | | 644 to 647 |
| 16 | Latency is reported as percentiles, not averages. The median, p50, is what a typical request sees. | opens with the picture `lt-slow`, median |  |
| 17 | p99 marks the slowest 1%. That is what users remember. | tail |  |
| 18 | *Guess:* One action needs 100 calls, and waits for all of them. How likely is it that at least one is among the slowest 1%? | hundred |  |
| 19 | 63%. In a chain of many calls, the rare slow case becomes the common experience. | likely |  |
| 20 | *Math:* To see how 1% becomes 63%, press Show the math. | door: tail |  |
| | **6. How many at once?** | | 646 to 647 |
| 21 | Say that five requests arrive every second, and each one stays for eight seconds. | opens with the picture `lt-flight`, arrive |  |
| 22 | Then 40 are there at once, and the cache must have room for 40 sequences. | forty |  |
| 23 | *Say aloud:* Which of the two waits does a longer prompt make longer? *Answer:* The time to first token. Prefill has more to read. | recap |  |
| 24 | *What this leaves open:* Many requests are there at once. Who gets a place in the batch, and when? | open |  |
| 25 | *Math:* To see this law by its name, press Show the math. | door: little |  |
| | **7. Set the waits yourself** | | 627 to 665 |
| 26 | *Math:* The math of this story is under Show the math. | opens with the picture `lt-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Little's law is named in the math panel only.
