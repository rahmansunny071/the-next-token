# Script: Which one do you reach for? (#37)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch07_inference.md, section 12 "Review: every optimisation in one table". The last column gives the lines in that file.
Story: `#which-one`, in "Inference", after "A case to unravel, on a 16 GB laptop".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Make the work smaller** | | 1695 to 1777 |
| 1 | Every technique of inference does one of four things. The first is to make the work smaller. | opens with the picture `rv-smaller`, four |  |
| 2 | The KV cache saves the work of computing earlier tokens again. Prefix caching does that for the beginning of a prompt. | cache |  |
| 3 | Quantisation makes the weights fewer bytes. Shared keys and values, summaries and windows make the cache smaller. | bytes |  |
| 4 | Distillation, pruning and shorter prompts leave out weights, layers and tokens. | less |  |
| 5 | Most of these pay with a little quality. | pay |  |
| | **2. Get more from each pass** | | 1695 to 1777 |
| 6 | The second is to get more from each pass. The weights are read anyway. | opens with the picture `rv-more`, read |  |
| 7 | Batching fills the pass with other people's tokens. | batch |  |
| 8 | Speculative decoding fills it with your own next tokens. | guess |  |
| 9 | Both use the same idle arithmetic, so one leaves less for the other. | same |  |
| | **3. Allocate it better** | | 1695 to 1777 |
| 10 | The third is to allocate it better. Nothing becomes cheaper. What changes is who gets what, and when. | opens with the picture `rv-allocate`, who |  |
| 11 | Continuous batching gives a free place to the next request at once. | slots |  |
| 12 | Paging gives out memory in blocks. Chunked prefill spreads a long prompt over many steps. | blocks |  |
| 13 | *Guess:* Does paging make a decode step faster? | faster |  |
| 14 | No. Empty room was never read. It raises throughput, because more requests fit. | no |  |
| | **4. Shape the output** | | 1695 to 1777 |
| 15 | The fourth is to shape the output. Temperature, top-k, top-p, penalties and forced formats choose from scores that are already there. | opens with the picture `rv-shape`, pick |  |
| 16 | They are almost free, and they do not make the model better. Only beam search costs more, because it keeps several sequences. | free |  |
| | **5. What has run out?** | | 1695 to 1777 |
| 17 | So start from what you see, and ask what has run out. | opens with the picture `rv-out`, see |  |
| 18 | The first token takes long on long prompts: compute has run out. Reach for prefix caching, or a shorter prompt. | long |  |
| 19 | Tokens come slowly, with few users: bandwidth, spent on the weights. Reach for quantisation, or speculative decoding. | gap |  |
| 20 | Tokens come slowly, with many users or long contexts: bandwidth again, spent on the caches. Reach for a smaller cache, or a smaller batch. | many |  |
| 21 | Requests are refused: the memory is full. Reach for paging, and count tokens. | full |  |
| 22 | Tokens are expensive and the chip is mostly idle: nothing has run out. The batch is not full. | none |  |
| 23 | *Say aloud:* Prefill and decode run out of different things. What are they, and what do you do about each? *Answer:* Prefill runs out of compute, so avoid it or spread it out. Decode runs out of bandwidth, so shrink the weights and the cache, or get more tokens from each read. | recap |  |
| 24 | *What this leaves open:* The model can now answer quickly. How do you know whether its answers are good? | open |  |
| 25 | *Math:* To see the three limits as formulas, press Show the math. | door: three |  |
| | **6. Find what has run out yourself** | | 1695 to 1777 |
| 26 | *Math:* The math of this story is under Show the math. | opens with the picture `rv-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
The full table of techniques is not read out.
