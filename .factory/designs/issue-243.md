# Script: One pass, and what it keeps (#243)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch07_inference.md, section 1 "The two phases". The last column gives the lines in that file.
Story: `#one-pass`, in "Inference", after "Why the bottlenecks differ".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Three places a weight can be** | | 151 to 163 |
| 1 | A weight can be in three places. The disk holds everything. The weights are copied from there once, when the server starts. | opens with the picture `ps-places`, disk |  |
| 2 | The second is the chip's memory. The reference accelerator has 80 gigabytes of it, and the weights stay there for as long as the server runs. | hbm |  |
| 3 | The third is beside the arithmetic units, where the multiplying happens. There is room there for about 50 megabytes. | units |  |
| 4 | The move from the disk happens once. The move from memory to the arithmetic units happens on every pass. | move |  |
| | **2. GPT-2 small in six pieces** | | 163 to 199 |
| 5 | The weights of GPT-2 small take a quarter of a gigabyte. That is five times too large for the place beside the arithmetic units. | opens with the picture `ps-pieces`, big |  |
| 6 | So they go through in pieces. The picture cuts GPT-2 small into six: three blocks at a time, and then the output layer in two halves. | cut |  |
| 7 | The first piece comes in, is used on every token of the pass, and is dropped to make room for the next. | run |  |
| 8 | The token comes out only after the last piece. By then the first piece was dropped long ago. | end |  |
| 9 | *Guess:* The next pass starts. Is the first piece still there? | again |  |
| 10 | It is fetched again. Every pass, prefill or decode, costs one full read of the weights. | fetch |  |
| 11 | *Math:* To see the six pieces in numbers, press Show the math. | door: pieces |  |
| | **3. What stays while the weights stream past** | | 211 to 218 |
| 12 | One thing stays beside the arithmetic units from start to end: the running result, one vector for each token in the pass. | opens with the picture `ps-stays`, result |  |
| 13 | For the five prompt tokens that is 8 kilobytes. The weights that stream past it are a quarter of a gigabyte. | small |  |
| 14 | Each piece changes those vectors, and is dropped. | change |  |
| 15 | After the last piece, the output layer turns the last token's vector into Paris. | paris |  |
| | **4. What is kept, and what is thrown away** | | 220 to 237 |
| 16 | In each block, a token gets a query, a key and a value. | opens with the picture `ps-keep`, make |  |
| 17 | The query is thrown away. It was only for the token's own attention. | throw |  |
| 18 | The key and the value are saved, because later tokens attend to them. | save |  |
| 19 | The outputs of the feed-forward network are added to the token's vector, and thrown away too. | rest |  |
| 20 | This loses nothing. A later token reads an earlier one only through its key and value, and the causal mask means that these never change. | why |  |
| | **5. The same three passes** | | 238 to 254 |
| 21 | Prefill reads all the weights, and does the arithmetic of five tokens on them. | opens with the picture `ps-passes`, prefill |  |
| 22 | Decode step one reads the same weights again, and does the arithmetic of one token. | one |  |
| 23 | It also reads the keys and values of the five earlier tokens, and adds its own to the cache. | cache |  |
| 24 | The cache grows by one token with every pass, and it links each pass to the next. | grow |  |
| 25 | *Say aloud:* Why does a decode step read all the weights again? *Answer:* Only about 50 megabytes fit beside the arithmetic units, so every piece was dropped to make room for the next. | recap |  |
| 26 | *What this leaves open:* The keys and values are kept for every token, in every block. How much memory does that take? | open |  |
| 27 | *Math:* To see the arithmetic for each byte, press Show the math. | door: perbyte |  |
| | **6. Move a pass along yourself** | | 147 to 269 |
| 28 | *Math:* The math of this story is under Show the math. | opens with the picture `ps-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
The shapes of the matrices are in the math panel.
