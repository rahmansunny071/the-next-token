# Script: Out of memory, with no new requests (#247)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch07_inference.md, section 6 "Paged attention, fragmentation and prefix caching". The last column gives the lines in that file.
Story: `#out-of-memory`, in "Inference", after "Memory in small blocks".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Nobody else comes in** | | 865 to 900 |
| 1 | Qwen3-4B serves 60 requests, each with a prompt of 1,000 tokens. They take 14% of the memory for caches. Then nobody else is let in. | opens with the picture `fu-grow`, start |  |
| 2 | Every step adds one token to each of them. | write |  |
| 3 | After 46 seconds, the memory is 71% full. | half |  |
| 4 | After 87 seconds it is full. There were 60 requests the whole time. | full |  |
| 5 | *Math:* To see the clock and the memory, press Show the math. | door: clock |  |
| | **2. Count tokens, not requests** | | 865 to 900 |
| 6 | At most sixty requests: that says nothing about memory. It can mean 60,000 tokens, or 420,000. | opens with the picture `fu-count`, same |  |
| 7 | So the scheduler counts the tokens that are held in memory. | budget |  |
| 8 | The same growth also makes every step slower, because each step reads the whole cache. Here the time per step rose fourfold. | slow |  |
| | **3. How much room to allow** | | 865 to 900 |
| 9 | How much room should a new request be given? If only its prompt is counted, 420 requests fit, and the memory runs out on the very next steps. | opens with the picture `fu-allow`, prompt |  |
| 10 | If the longest possible answer is counted, 46 fit. It never runs out, and most of the memory stays empty. | longest |  |
| 11 | The usual choice is a typical answer: 105 fit. Now and then it runs out, so it needs a plan. | middle |  |
| 12 | *Math:* To see the three allowances, press Show the math. | door: allowance |  |
| | **4. One request steps back** | | 865 to 900 |
| 13 | The plan is called preemption. The scheduler picks one request, often the one that came last. | opens with the picture `fu-preempt`, pick |  |
| 14 | It frees its blocks, about one gigabyte, and keeps the token ids. They take almost no room. | free |  |
| 15 | The request goes back to the queue, and the other 59 carry on. | queue |  |
| | **5. Building the cache again** | | 865 to 900 |
| 16 | *Guess:* Writing those 6,000 tokens took 87 seconds. How long does it take to rebuild the cache? | opens with the picture `fu-rebuild`, long |  |
| 17 | Under one second: about 280 milliseconds. All the tokens are known now, so they go through in parallel, as in any prefill. | fast |  |
| 18 | The user sees the text stop for a while, and then go on. | pause |  |
| 19 | Now and then this is fine. If it happens constantly, the server spends its work on caches that it has just thrown away. Then it should admit fewer tokens. | often |  |
| 20 | *Say aloud:* Why is it so much faster to rebuild a cache than to write the tokens the first time? *Answer:* The first time, each token had to wait for the one before. Now all are known, and one prefill takes them together. | recap |  |
| 21 | *What this leaves open:* The caches share the memory with the weights. Could the weights be smaller? | open |  |
| 22 | *Math:* To see the time to rebuild, press Show the math. | door: rebuild |  |
| | **6. Set the allowance yourself** | | 865 to 900 |
| 23 | *Math:* The math of this story is under Show the math. | opens with the picture `fu-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
The formulas for the clock and the allowance are in the math panels.
