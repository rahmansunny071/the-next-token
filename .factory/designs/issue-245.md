# Script: Four ways to a smaller cache (#245)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch07_inference.md, section 3 "The KV cache". The last column gives the lines in that file.
Story: `#smaller-cache`, in "Inference", after "How big is the KV cache?".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Every head keeps its own** | | 458 to 486 |
| 1 | In GPT-2 small, one token offers 12 keys and 12 values, one of each for every head. | opens with the picture `sm-own`, twelve |  |
| 2 | So a head that follows grammar, and a head that follows what the word it refers to, can find the same token in different ways. | find |  |
| 3 | Together that is 768 numbers of key, and as many of value. | size |  |
| | **2. One for all: multi-query attention** | | 458 to 486 |
| 4 | Multi-query attention goes to the other end. All 12 heads share one key and one value. | opens with the picture `sm-mqa`, share |  |
| 5 | The cache falls to a twelfth. | small |  |
| 6 | But the heads keep 12 different questions, and lose 12 different answers. The model loses some quality. | lose |  |
| | **3. Groups: grouped-query attention** | | 458 to 486 |
| 7 | Grouped-query attention is the compromise. With 4 groups of 3 heads, a token still offers 4 keys and 4 values. | opens with the picture `sm-gqa`, groups |  |
| 8 | The cache is a third of the size. | third |  |
| 9 | Qwen3-4B is built this way: 32 query heads in 8 groups of 4. Its cache is a quarter of the classical size, for almost no loss in quality. | qwen |  |
| 10 | *Math:* To see the three choices in bytes, press Show the math. | door: shared |  |
| | **4. Save a summary: multi-head latent attention** | | 487 to 520 |
| 11 | Multi-head latent attention keeps all the heads, and saves something smaller: a short summary, from which all the keys and values can be made. | opens with the picture `sm-mla`, squeeze |  |
| 12 | In DeepSeek-V2 the summary has 512 numbers, where the keys and values of all its heads have over 32,000. | deep |  |
| 13 | Little is lost, because the heads all look at the same token, and their keys and values repeat much of the same. | why |  |
| 14 | It pays with more arithmetic. In decode, arithmetic is what sits idle. | pays |  |
| 15 | *Math:* To see why the old tokens are never expanded, press Show the math. | door: latent |  |
| | **5. Read fewer tokens** | | 521 to 566 |
| 16 | Those ways store less for each token. Sparse attention reads fewer tokens. With a fixed window, a token sees only the last ones, and the older ones are deleted. | opens with the picture `sm-sparse`, window |  |
| 17 | Most layers can use the window, while a few full layers still see everything. | mix |  |
| 18 | Or a small scorer picks the tokens worth reading, wherever they are. | learned |  |
| 19 | *Guess:* The scorer reads few tokens. Does it make the cache smaller? | which |  |
| 20 | It only reads less. It must keep every token, because the next one may choose any of them. It saves time and not space. | keep |  |
| 21 | All of these are decided before training. | built |  |
| 22 | *Say aloud:* What does grouped-query attention share, and what does it cost? *Answer:* Each group of query heads shares one key/value head. It costs almost nothing in quality. | recap |  |
| 23 | *What this leaves open:* The bytes of a step are now counted. What does the person who waits for the answer notice? | open |  |
| 24 | *Math:* To see the window at several lengths, press Show the math. | door: window |  |
| | **6. Compare them yourself** | | 458 to 566 |
| 25 | *Math:* The math of this story is under Show the math. | opens with the picture `sm-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
The bar in the last picture is not drawn to scale, and its caption says so.
