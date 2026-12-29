# Script: How a token finds what it needs (#62)

Built from this script on the maintainer's word to go with the recommended choices.
Source: `ch02_transformer.md`, section 3 "Self-attention", without its part "Masks" (#63). The last column gives the line in that file. "Joined" means that the words between the chapter's own phrases are mine.
Story: `#attention`, the first story of "The transformer". The opening shows that "it" collects from "cat"; this story shows how.

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. One vector, one token** | | |
| 1 | After the lookup in the embedding table, each vector knows about one token. To be useful, the vector for "it" has to collect information from "cat". | A path from "cat" to "it". | 307 to 310 |
| 2 | Self-attention is how each position collects what it needs from the others. | Paths between all the words. | 310, 311 |
| | **2. A lookup made soft** | | |
| 3 | Think of looking something up in a dictionary. You have a query, you find the entry whose key matches it, and you get back that entry's value. | One entry answers. | 315, 316 |
| 4 | Attention is that lookup made soft. Every entry matches to a degree, and you get back a blend of all the values, weighted by how well each key matched. | Every entry answers, each by its share. | 316 to 318 |
| | **3. Three vectors from every token** | | |
| 5 | Each position makes three new vectors from its own. It uses three learned matrices, which are tables of weights. | Three matrices, three vectors. | 320, 321 |
| 6 | The query says what the position is looking for. The key says what it can be found by. The value is what it hands over if it is found. | Each is named. | 331 to 333 |
| 7 | The roles are different. "it" is looking for a noun that can be tired. That is not what "it" should be found by, and not what it should contribute. | | 335 to 337 |
| | **4. How well does each key match?** | | |
| 8 | Take four positions, and the query of one of them. The match between a query and a key is their dot product: multiply them number by number, and add up. | The query is laid on the first key. | 339, 383, joined |
| 9 | *Guess:* Which position has the key that matches this query best? | | 393 |
| 10 | Position 3 gets a score of 2. Its key points exactly along the query. Positions 1 and 2 get a score of 1, and position 4 gets 0. | The scores. | 392 to 398 |
| 11 | Then every score is divided by 2, the square root of the key's length, 4. | 0.5, 0.5, 1.0, 0.0. | 390 |
| | **5. From scores to a blend** | | |
| 12 | A softmax turns the scores into weights. They are positive, and they sum to 1. | The bars grow. | 340, 341 |
| 13 | Position 3 gets the largest weight, 0.387, but not all of it. Positions 1 and 2 get 0.235 each, and position 4 gets 0.143. | | 392 to 398 |
| 14 | Each value is multiplied by its weight, and the results are added up. That is the output: 0.622 and 0.622. | The values run together. | 400 to 402 |
| 15 | Notice what kind of thing it is: an average of the values. Attention on its own never produces anything that is not a blend of what was already there. | | 404 to 407 |
| | **6. Every position at once** | | |
| 16 | Every position does this at the same time. The result is a square of weights, with one row for each query. Each row sums to 1. | The square fills. | 353, 354, 374, 375 |
| 17 | Training adjusts the three matrices until the right positions find each other. | "it" comes to find "cat". | 377 to 379 |
| 18 | *Say aloud:* What do the query, the key and the value each say? | | 331 to 333 |
| 19 | *Answer:* The query says what a position is looking for. The key says what it can be found by. The value is what it hands over. | The row of "it". | 331 to 333 |
| 20 | *What this leaves open:* In this square, "The" also looks at "cat", which comes after it. May a model that predicts the next token do that? | The row of "The". Leads to #63. | mine |
| | **7. Turn the query yourself.** No voice. The worked example, with a query to change. | | 388 to 402 |

Doors: the formula; why the scores are divided by the square root of the key size.
Scores, weights and outputs are computed by the page from the chapter's query, keys and values. The colours of topic 3, the lines of topic 2 and the square of topic 6 are drawn for the eye; the rows of the square do sum to 1.
