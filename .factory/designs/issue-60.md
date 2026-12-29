# Script: An id is a name (#60)

Built from this script on the maintainer's word to go with the recommended choices.
Source: `ch01_tokenization.md`, sections 7 and 8; the ids 257 and 258 are section 5's merges. The last column gives the line in that file. "Joined" means that the words between the chapter's own phrases are mine.
Story: `#embedding`, the second story of "Text becomes numbers". The opening shows a label, a row and a random start; this story says why an id cannot be a quantity and how a row is learned.

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. A label, not a quantity** | | |
| 1 | A token's id is only a name. "hug" is 257 and "pug" is 258, because ids are handed out in the order the merges were learned. | Both stand almost on one spot of a number line. | 337, 338 |
| 2 | As a quantity, "pug" would be slightly more than "hug", and far more than "a", which is 97. That means nothing. An id is a label, like a locker number. | "a" joins them; the line gives way to three lockers. | 338 to 340 |
| | **2. The id selects a row** | | |
| 3 | So the model keeps a table with one row for each token: the embedding table. The id only says which row to read. That row is the token's embedding vector. | The id lights up a row, and the row comes out. | 376 to 379 |
| 4 | In GPT-2 small the table has 50,257 rows of 768 numbers. | The sizes are written on the table. | 387, 388 |
| 5 | Before training, every row is filled with small random numbers. At that point "cat" and "dog" are no more alike than any other pair. | The table goes pale and random. | 395 to 398 |
| | **3. Which rows learn** | | |
| 6 | The rows are weights like any others. They are trained by the same loss as the rest of the model, at the same time. | "the", "cat" and "sat" go up through the layers to the loss. | 399 to 401 |
| 7 | The gradient flows back down through every layer. At the bottom it arrives at the rows that were looked up. Each of those rows is nudged in the direction that would have made the prediction better. | The way back; three rows change. | 402 to 405 |
| 8 | *Guess:* What happens to the row of a token that is not in the text? (it moves a little / it does not move) | | 422 |
| 9 | It does not move. Its gradient is exactly zero. | The other two rows stand still. | 422, 423 |
| 10 | So a token's vector is learned only from the places that token occurs. A token seen a million times has a well-trained vector. A token seen five times still has something close to its random starting values. | One row becomes strong, one stays pale. | 432 to 434 |
| | **4. Why "cat" and "dog" end up alike** | | |
| 11 | Nothing tells the model that "cat" and "dog" are related. It falls out of the task. Both are followed by words like "sat" and "ran". | The same words hang on both. | 438, 439 |
| 12 | To predict similar next tokens from each, the model needs to start from similar vectors. So gradient descent pushes the two rows towards each other. | Two arrows turn towards each other. | 439 to 441 |
| 13 | An old idea in linguistics says it like this: you shall know a word by the company it keeps. | The words beside both swell. | 441 to 443 |
| | **5. One row, whatever the sentence** | | |
| 14 | The row for "bank" is the same in every sentence, by a river and in a robbery. It is only a starting point. | One row goes into two sentences. | 469 to 473 |
| 15 | The layers of the model then mix in the surrounding tokens. So at the top of the model, the vector for "bank" is different in every sentence. | Two different vectors come out. | 473 to 476 |
| 16 | *Say aloud:* Why does a rare token end up with a poor vector? | | 614 |
| 17 | *Answer:* Its row gets a gradient only when that token appears. So it stays close to its random starting values. | One nudge on a pale row. | 505 to 508 |
| 18 | *What this leaves open:* The pieces decide what the model gets to see. What does that do to a model in use? | Leads to #61. | mine |
| | **6. Choose the text, watch the rows.** No voice. Tokens go into a text, and a step moves only their rows. | | 357 to 372, 424 to 430 |

Doors: one-hot vectors and why the product selects a row; the gradient of a row; the size of the table, 38.6 million parameters.
Topic 6 uses the chapter's table of 5 rows (line 368) and its check (lines 425 to 430): the loss is the sum of the numbers read, so each number of a row has a slope of 1 for each time its token is in the text. The step of 0.1 is this story's choice.
The colours of the rows, the two arrows and "a million" on the row of "the" are drawn for the eye. Word2Vec, weight tying and the cost at the output are left out: the first two belong with later stories, and the third is chapter 3's.
