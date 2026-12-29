# Script: GPT-2 small, assembled (#69)

Built from this script on the maintainer's word to go with the recommended choices.
Source: `ch02_transformer.md`, section 10; the two stacks of 2017 from section 9; the count from section 15; Qwen3-4B from section 14. The last column gives the line in that file.
Story: `#assembled`, the eighth story of "The transformer". The picture follows the lab's diagram of the pre-norm decoder.

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. One stack in place of two** | | |
| 1 | The model of 2017 was built for translation. It had two stacks: an encoder that read the source sentence, and a decoder that wrote the target. | The two stacks, with wires between them. | 1340, 1341 |
| 2 | Remove the encoder. What is left in each layer is causal self-attention and the feed-forward network. A language model is simply a stack of those. | The encoder leaves; the decoder moves to the middle. | 1492 to 1494 |
| 3 | The prompt is not encoded separately. It is the first part of the sequence, and later positions read it. | A later token reads the prompt. | 1494, 1495 |
| | **2. A token gets its vector** | | |
| 4 | This is GPT-2 small. Follow one token. Its id picks a row from the embedding table, and the row has 768 numbers. | The table lights up. | 1642, 1657, 1658; 1816 to 1880 |
| 5 | The row for its position is added. This vector now starts its way up. | | 1657 to 1662 |
| | **3. Up through one layer** | | |
| 6 | At the first dot the vector splits. One copy goes around, untouched. The other is normalised, and then attention reads it, with 12 heads and the causal mask. | The vector and its copy move along the diagram. | 1644 to 1646 |
| 7 | What attention returns is added to the copy that went around. | | 1647 |
| 8 | The same steps happen again with the feed-forward network. Its result is added too, and that is one layer. | | 1648, 1649 |
| | **4. The same shape, 12 times** | | |
| 9 | The vector leaves the first layer and enters the next. There are 12 layers. | It climbs through 12 layers. | 1649; 1816 to 1880 |
| 10 | After every layer it still has 768 numbers. That is what allows the additions, and what allows the layer to be repeated. | | 1711, 1712 |
| | **5. Out comes the next token** | | |
| 11 | After the last layer comes the final norm. Then the embedding table is used again, this time to score the vector against every token. | Bars of scores. | 1682 to 1689 |
| 12 | That is one score for each of 50,257 entries. A softmax turns the scores into probabilities, and a token is picked. | The bars become probabilities. | 1689, 1690, 1810 to 1814 |
| 13 | The token is appended to the sequence, and the model runs again. | | 1810 to 1814 |
| | **6. Where the parameters are** | | |
| 14 | *Guess:* Where are most of the parameters of GPT-2 small? | | 1816 to 1880 |
| 15 | In the layers. They hold 68% of them, and the embedding table holds 31%. | A bar, drawn to size. | 1816 to 1880; 2525 |
| 16 | In all, the model has about 124 million parameters. | | 2509 to 2512 |
| 17 | *Say aloud:* What does a token's vector go through, from the bottom to the top? | | 1642 |
| 18 | *Answer:* It starts as an embedding plus a position. Then come 12 layers of attention and a feed-forward network, a final norm, and a score for every token. | The parts light up in order. | 1642 to 1690 |
| 19 | *What this leaves open:* Every one of these parameters is used for every token. Does it have to be so? | Leads to #70. | 2656 to 2664 |
| | **7. Walk through it yourself.** No voice. Click a part to see its size; Qwen3-4B on a toggle. | | 1816 to 1880, 2299 to 2316, 2565, 2580, 2618 |

Door: the count, one matrix at a time (2416 to 2512).
Every size is the chapter's. The strips, the scores and the probabilities are drawn for the eye; no model runs.
