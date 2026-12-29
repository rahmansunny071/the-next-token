# Script: Where is each token? (#65)

Built from this script on the maintainer's word to go with the recommended choices.
Source: `ch02_transformer.md`, sections 5 and 12; GPT-2 small's numbers from section 10. The last column gives the line in that file. "Joined" means that the words between the chapter's own phrases are mine.
Story: `#position`, the fourth story of "The transformer".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Attention cannot tell order** | | |
| 1 | The score between two tokens depends only on what they contain. Nothing in it says which came first. | Paths between "dog", "bites" and "man". | 713, 714 |
| 2 | Shuffle the tokens, and each one gets the same blend as before, just moved to its new place. | Each word moves, and its blend with it. | 714, 715 |
| 3 | To attention, "dog bites man" and "man bites dog" are the same three words in a bag. The model has to be told where each token is. | Two equal bags. | 715 to 717, 720, 721 |
| | **2. A row for every position** | | |
| 4 | GPT-2 small has a second table for this. The first table has a row for every token. This one has a row for every position, 1,024 of them. | The second table beside the first. | 783 to 785; 1836 |
| 5 | The row for the position is added to the row for the token, before the first layer. So "cat" in one place starts as a different vector from "cat" in another. | "cat" at positions 1 and 3. | 785, 786; joined |
| 6 | Its rows are learned in training, like those of the first table. | The rows change. | 783, 784 |
| | **3. What the table cannot do** | | |
| 7 | *Guess:* What if a text is longer than 1,024 tokens? | | 787, 788 |
| 8 | There is no row for the next position. The limit is hard. | An empty row, 1,024. | 787, 788 |
| 9 | There is another drawback. The position is mixed into the content once, at the bottom. | The row goes in under 12 layers. | 792; 1983 to 1985 |
| 10 | And the row says "this is token 57". What attention usually wants is how far back the other token is. | | 1986, 1987 |
| | **4. Later models turn an arrow** | | |
| 11 | Later models, such as Qwen3, use RoPE instead. GPT-2 small does not. RoPE adds nothing to the token's vector. | The two ways, named. | 2062, 2080; 1836 |
| 12 | Picture a query and a key as two arrows. Their dot product depends on their lengths, and on the angle between them. | Two arrows and their angle. | 2009, 2010 |
| 13 | Just before the dot product, RoPE turns each arrow by its position. At position 0 it is not turned. At position 1 it is turned once, and at position 2 twice. | Three dials. | 2012 to 2014, 2051, 2052 |
| | **5. Same distance, same score** | | |
| 14 | Say each turn is 90 degrees. The query is at position 1, and the key is at position 3. The arrows point in opposite directions, and their dot product is minus 1. | Case A. | 2023, 2028 |
| 15 | Now move both of them five positions along. Both arrows have changed, and the dot product is still minus 1. | Case B. | 2029 to 2033 |
| 16 | So the score depends on how far apart the two tokens are, and not on where they sit. | | 1976, 1977 |
| | **6. A row of clocks** | | |
| 17 | A real query has more than two numbers. RoPE splits them into pairs, and each pair is its own arrow, turning at its own speed. Think of a row of clocks. | Five dials at five speeds. | 2070, 2071, 2077 |
| 18 | The first pair tells neighbouring tokens apart. The slowest tell apart positions thousands of tokens away. | | 2077 to 2079 |
| | **7. In every layer** | | |
| 19 | The turn happens in every attention layer, and not once at the bottom. So the distance is freshly available at every depth. | Queries and keys turn in each layer. | 2060, 2061 |
| 20 | The values are never turned. Position decides where a token looks, and not what it reads. | The values stay. | 2063, 2064 |
| 21 | And nothing here is learned. The angles come from the position and a fixed formula. | | 2066 |
| 22 | *Say aloud:* Why does attention have to be told where each token is? | | 713 |
| 23 | *Answer:* A score depends only on what the two tokens contain. Nothing in it says which came first. | | 713, 714 |
| 24 | *What this leaves open:* Attention can now find the right tokens and blend what they hold. But a blend cannot decide anything. What does? | Leads to #66. | 824 to 827 |
| | **8. Move the tokens yourself.** No voice. A toggle between GPT-2 small's table and RoPE, and dials for the positions and the angle. | | 783 to 788, 2023 to 2033 |

Doors: why only the distance is left (2035 to 2041, and 2016, 2086 for its reasons); the speeds of the pairs (2070 to 2080).
In both cases the key comes after the query, which the causal mask would forbid. They are the chapter's cases, and the rule is the same in both directions.
The sines and cosines of the 2017 paper are left out of the main stream. Rows of the tables, the turn of 40 degrees in topic 4 and the speeds of the five clocks after the first are drawn for the eye. The last topic computes its angles and dot products.
