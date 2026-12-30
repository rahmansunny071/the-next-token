# Script: Someone else's long prompt (#246)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch07_inference.md, sections 5 "Batching" and 4 "Latency metrics". The last column gives the lines in that file.
Story: `#long-prompt`, in "Inference", after "Who gets a place in the batch?".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Everyone waits** | | 757 to 818 |
| 1 | Here are 32 people, reading text from Qwen3-4B. Each step takes 4.3 milliseconds, and every reader gets a token. | opens with the picture `fz-freeze`, flow |  |
| 2 | Now a new request arrives, with a prompt of 8,000 tokens. Its prefill takes 322 milliseconds. | come |  |
| 3 | If all of it goes into one step, every reader's text freezes for a third of a second. | stop |  |
| | **2. Cut the prompt into chunks** | | 757 to 818 |
| 4 | Chunked prefill cuts the prompt into pieces of 512 tokens. That makes 16 pieces. | opens with the picture `fz-chunk`, cut |  |
| 5 | One piece goes into each step, next to the tokens of the readers. | one |  |
| 6 | Now a reader waits 25 milliseconds for the next token. That is still 40 tokens a second, faster than anyone reads. | smooth |  |
| 7 | The newcomer pays. Its first token comes after 391 milliseconds, and not 326. The work itself is the same. | pay |  |
| 8 | *Math:* To see both choices added up, press Show the math. | door: chunks |  |
| | **3. Why a prompt can be cut** | | 757 to 818 |
| 9 | This works because of the cache. The first piece saves its keys and values. | opens with the picture `fz-why`, first |  |
| 10 | The second piece attends to them by reading them, and adds its own. | next |  |
| 11 | The last piece gives the first token of the answer. After that, the request is an ordinary member of the batch. | last |  |
| | **4. The average hides it** | | 644 to 645, 757 to 818 |
| 12 | *Guess:* One reader had a single gap of 326 milliseconds, the other 16 gaps of 25. Who has the better average? | opens with the picture `fz-average`, same |  |
| 13 | Neither. Over 500 tokens, both average 5.3 milliseconds. And only one of them saw the text freeze. | both |  |
| 14 | So look at the slowest gaps, and not at the average. | look |  |
| 15 | *Math:* To see both averages, press Show the math. | door: average |  |
| | **5. A machine for each phase** | | 757 to 818 |
| 16 | Disaggregation goes further. Prefill runs on one machine, and decode on another. | opens with the picture `fz-apart`, split |  |
| 17 | The finished cache is sent across: 1.2 gigabytes, in about 24 milliseconds. The readers never see a long prefill. | send |  |
| 18 | Each side can be sized for its own limit. Prefill wants arithmetic. Decode wants bandwidth, and memory for many caches. | size |  |
| 19 | The price is the trip over the network, and two sides to keep in balance. For a small system, chunks are usually better. | cost |  |
| 20 | *Say aloud:* Who gains from smaller chunks, and who pays? *Answer:* The people who are already reading gain, because their gaps stay short. The newcomer waits longer for the first token. | recap |  |
| 21 | *What this leaves open:* Every request keeps a cache that grows. What happens when nobody knows how large it will become? | open |  |
| 22 | *Math:* To see how many machines each side needs, press Show the math. | door: pools |  |
| | **6. Set the chunk size yourself** | | 757 to 818 |
| 23 | *Math:* The math of this story is under Show the math. | opens with the picture `fz-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
The times of both choices added up are in the math panel.
