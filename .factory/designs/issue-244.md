# Script: How big is the KV cache? (#244)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch07_inference.md, section 3 "The KV cache". The last column gives the lines in that file.
Story: `#cache-size`, in "Inference", after "One pass, and what it keeps".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Without a cache** | | 421 to 435 |
| 1 | Without a cache, each new token would mean running the whole sequence so far through the model again. | opens with the picture `kv-without`, redo |  |
| 2 | Token 1,000 would process 999 tokens again, to add one. | thousand |  |
| 3 | For an answer of 1,000 tokens, that is 500 times the necessary work. | half |  |
| 4 | *Math:* To see where the 500 comes from, press Show the math. | door: redo |  |
| | **2. What one token leaves behind** | | 436 to 457 |
| 5 | Every layer has its own keys and values, so there is one cache for each layer. | opens with the picture `kv-token`, layer |  |
| 6 | In each layer, GPT-2 small has 12 heads, and every head keeps its own key and its own value. | heads |  |
| 7 | All together, one token leaves 36 kibibytes. That is the memory of one token. | sum |  |
| 8 | *Math:* To see the size as a formula, press Show the math. | door: size |  |
| | **3. A full sequence, and the weights** | | 436 to 457 |
| 9 | A full sequence of 1,024 tokens holds 38 megabytes. | opens with the picture `kv-full`, one |  |
| 10 | *Guess:* The weights of GPT-2 small are 249 megabytes. How many such sequences hold more than that? | seven |  |
| 11 | Seven. After that, the model has more cache than weights. | bars |  |
| 12 | In Qwen3-4B, one token leaves 144 kibibytes. There, seven sequences of 8,192 tokens hold more than the weights. | qwen |  |
| 13 | *Math:* To see both models side by side, press Show the math. | door: sizes |  |
| | **4. Why a larger batch stops helping** | | 578 to 616 |
| 14 | In a batch, the weights are read once and shared. The caches are not. Each one is read in full, for its own request only. | opens with the picture `kv-stops`, shared |  |
| 15 | With a batch of 8, most of what is read is already cache. | grow |  |
| 16 | From 48 requests to 200, the batch is four times larger. The arithmetic for each byte hardly moves. | flat |  |
| 17 | Once the batch is large, the weights hardly count. Each new request brings its own work, and its own cache to read. | why |  |
| 18 | *Math:* To see the table for GPT-2 small, press Show the math. | door: batch |  |
| | **5. Long conversations** | | 578 to 626 |
| 19 | The limit depends on the length of the context. In Qwen3-4B, at 2,000 tokens, a larger batch helps a lot. | opens with the picture `kv-long`, short |  |
| 20 | At 32,000 tokens it helps hardly at all. The same system stops scaling, with no bug and no change of settings. | far |  |
| 21 | *Say aloud:* The same machine makes fewer tokens a second as conversations get longer. Is that a bug? *Answer:* No. The cache has overtaken the weights in the bytes read for each step. | recap |  |
| 22 | *What this leaves open:* If the cache is what a step reads, what could make it smaller? | open |  |
| 23 | *Math:* To see the limit for each context length, press Show the math. | door: context |  |
| | **6. Fill the cache yourself** | | 419 to 626 |
| 24 | *Math:* The math of this story is under Show the math. | opens with the picture `kv-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Building a cache (line 567) is not told, because it is a drill of the lab.
