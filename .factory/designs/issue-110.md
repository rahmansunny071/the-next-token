# Script: How long can a sequence be? (#110)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch03_pretraining.md, section 10 "Context length". The last column gives the lines in that file.
Story: `#context`, the fifteenth story of "Pretraining".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. A decision, not a discovery** | | 1455-1472 |
| 1 | The context length is the largest number of tokens the model can take in one sequence. In GPT-2 small, it is 1,024. | opens with the picture `one-window`, window |  |
| 2 | The prompt and the reply share it. A 900-token prompt leaves room for 124 tokens of reply. | share |  |
| 3 | Nothing in the mathematics of attention sets it. The people building the model choose it, and then train the model at that length. | decide |  |
| | **2. Where the limit sits** | | 1473-1494 |
| 4 | Almost none of the model's shapes contain the length. A longer text is more rows, passing through the same weights. | opens with the picture `shapes-and-length`, shapes |  |
| 5 | The exception, in GPT-2 small, is the table of positions. It has 1,024 rows. Token 1,025 has no row, and the code fails. | table |  |
| 6 | With RoPE, the position comes from a formula, so there is no table to run out of. But the model has only learned to read the distances it was trained on. The limit has moved into the training. | rope |  |
| 7 | *Math:* To see the parameters in that table, press Show the math. | door: position-table |  |
| | **3. One tensor grows with the square** | | 1495-1519 |
| 8 | Make a sequence 8 times longer. The block activations and the logits take 8 times the memory. | opens with the picture `square-growth`, eight |  |
| 9 | *Guess:* And the attention weights? |  |  |
| 10 | 64 times. There is one number for every pair of tokens, and the pairs grow with the square of the length. | square |  |
| 11 | For one sequence of GPT-2 small, they go from 302 megabytes at 1,024 tokens to 19 gigabytes at 8,192. | numbers |  |
| 12 | *Math:* To see all three tensors at every length, press Show the math. | door: memory-by-length |  |
| | **4. Fewer sequences, each longer** | | 1520-1532 |
| 13 | The batch is counted in tokens. So when sequences get longer, take fewer of them, and keep the tokens per step the same. | opens with the picture `trade-for-length`, trade |  |
| 14 | Then only the attention weights still grow. They double each time the length doubles. | left |  |
| | **5. When one sequence is too large** | | 1533-1548 |
| 15 | A smaller batch does not help: it stops at one sequence. Gradient accumulation and data parallelism do not help either. Their smallest piece is still a whole sequence. | opens with the picture `one-too-large`, batch |  |
| 16 | What helps is attention computed in small tiles, which never stores the whole table of weights. The answer is exactly the same. | tiles |  |
| 17 | Recomputing activations cuts the block activations. Computing the loss in chunks cuts the logits. And context parallelism spreads one sequence over devices. | others |  |
| | **6. The documents must be long too** | | 1549-1565 |
| 18 | If the documents are short, a sequence of 8,192 tokens holds twenty or thirty unrelated ones. The loss gives the model no reward for looking far back, so it does not learn to. | opens with the picture `long-documents`, short |  |
| 19 | So a long context needs long documents in which the far past matters: books, long reports, code, long conversations. | long |  |
| 20 | And nobody trains at full length from the first step. The usual way is to pretrain at a moderate length, and to extend the context in a shorter stage near the end. | stages |  |
| | **7. Advertised and effective** | | 1636-1646 |
| 21 | The advertised length is the longest input the model accepts. The effective length is how far back it can reliably use what it was given. | opens with the picture `effective-length`, two |  |
| 22 | The standard measurement hides one fact in a long filler text, and asks for it. Facts in the middle are retrieved less reliably than facts near the start or the end. | hide |  |
| 23 | *Say aloud:* Why do the attention weights grow so fast with the length? *Answer:* There is one number for every pair of tokens, so twice the length makes four times as many. | recap |  |
| 24 | *What this leaves open:* Position in RoPE comes from a formula. How is that formula stretched to a longer context? | next |  |
| | **8. Choose a length yourself** | | 1495-1532 |
| 25 | *Math:* All the math of this story is under Show the math. | opens with the picture `choose-a-length` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
The bars of the advertised and the effective length, the curve of retrieved facts and the share of the last training stage are drawn for the eye.
Left out: the count in words, the compute that grows with the length, the larger model's numbers, and the cache at inference, which chapter 7 counts.
