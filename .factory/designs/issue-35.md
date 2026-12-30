# Script: Four questions before you run anything (#35)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch07_inference.md, section 10 "The arithmetic, worked end to end". The last column gives the lines in that file.
Story: `#four-questions`, in "Inference", after "More ways to do less work".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Does it fit?** | | 1359 to 1409 |
| 1 | Here is GPT-2 small, with 32 requests of 1,024 tokens, on a chip with 80 gigabytes. | opens with the picture `ha-fit`, box |  |
| 2 | The weights take a quarter of a gigabyte, the caches 1.21, and 10 are allowed for overhead. | fill |  |
| 3 | That is 11.5 of 80. It fits, with a lot of room. | yes |  |
| 4 | *Math:* To see this as one line, press Show the math. | door: fit |  |
| | **2. How long before it starts?** | | 1359 to 1409 |
| 5 | Next, the wait for the first token. The arithmetic of the prompt, over the compute that is really achieved: about half of the peak. | opens with the picture `ha-start`, work |  |
| 6 | For a full prompt that is 1.3 milliseconds, plus any time in the queue. | ms |  |
| 7 | *Math:* To see this one worked out, press Show the math. | door: start |  |
| | **3. How fast does it flow?** | | 1359 to 1409 |
| 8 | Then the gap between tokens. All the bytes that one step reads, over the bandwidth: 0.49 milliseconds. | opens with the picture `ha-flow`, bytes |  |
| 9 | *Guess:* What takes up more of those bytes? | most |  |
| 10 | The caches, by far. In Qwen3-4B, with the same requests, it is the weights. | cache |  |
| 11 | *Math:* To see the bytes and the bandwidth, press Show the math. | door: flow |  |
| | **4. How much can it serve?** | | 1359 to 1409 |
| 12 | Last, the throughput. Each step makes 32 tokens, so the machine makes 65,900 a second. | opens with the picture `ha-serve`, per |  |
| 13 | That counts only while the gap between tokens meets its target. | target |  |
| 14 | *Math:* To see the division, press Show the math. | door: serve |  |
| | **5. Raise the batch until something stops it** | | 1359 to 1409 |
| 15 | Now put more requests in the batch, and the throughput rises. So do the memory and the gap between tokens. | opens with the picture `ha-raise`, up |  |
| 16 | For Qwen3-4B, memory is full at 410 requests. The gap is then 23 milliseconds. | full |  |
| 17 | GPT-2 small could hold 1,847. That is 58 times as many, for only 20% more throughput, and everyone's tokens come 48 times slower. | gpt |  |
| 18 | So free room is no reason to fill the memory. | so |  |
| 19 | *Math:* To see both models, before and after, press Show the math. | door: raise |  |
| | **6. What a token costs** | | 1255 to 1267 |
| 20 | The cost of a token is the price of the machine, divided by what it makes. Assume 2 dollars an hour for one accelerator. | opens with the picture `ha-cost`, price |  |
| 21 | A model with 70 billion parameters, on eight of them, costs 91 cents for a million tokens, with a batch of 64. | big |  |
| 22 | On the same machine, with one request at a time, the cost in dollars is 26. Only the batch is different. | alone |  |
| 23 | *Say aloud:* Which four questions do you ask about a deployment, and in which order? *Answer:* Does it fit? How long before it starts? How fast does it flow? How much can it serve? | recap |  |
| 24 | *What this leaves open:* All of this was a server, with many users. What if the machine is your own laptop? | open |  |
| 25 | *Math:* To see the prices, press Show the math. | door: cost |  |
| | **7. Work out a machine yourself** | | 1202 to 1409 |
| 26 | *Math:* The math of this story is under Show the math. | opens with the picture `ha-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
The worked example of a 70-billion model on eight accelerators is used for the price only.
