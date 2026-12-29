# Script: Opening scene 4, text becomes numbers (#21)

The script as built. The maintainer said to go ahead without a stop for markup.
The last column gives the line in `ch01_tokenization.md`.
"Joined" means that the words between the chapter's own phrases are mine. "Mine" means that the whole line is my wording.

Story: `#opening`, straight after scene 3, which ends on "Books are static text, and a computer can only compute. How does reading become learning?"

**One continuous change.** "the cat" stays on screen from topic 1 to topic 5. Each stage grows out of the one above it, so that at the end the whole journey stands in one picture. Every topic opens with the stages reached so far already in place, so the outline can jump to it.

## What is said, and what moves

### 1. Text on one side, numbers on the other
Opens on: the page of scene 3 at the edge of the machine that shows only numbers.

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| 1 | A model computes on numbers, and people write text. | "people" lights the page. "numbers" lights the machine. | 12 |
| 2 | So text has to become a list of numbers, and at the far end a list of numbers has to become text again. | Words leave the page and turn into numbers on their way in. On the far side numbers come out and turn into words. | 41, 42, joined |

### 2. Every letter is stored as numbers
Opens on: "the cat" in large letters, with the space drawn as an empty box.

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| 3 | Take "the cat". Every letter is stored in a computer as one or more bytes, numbers from 0 to 255. | The letters move apart, each into its own box. A dot runs along a line from 0 to 255. | 73, 78, joined |
| 4 | "t" is 116, "h" is 104, "e" is 101, and a space is 32. | Under each box its number drops into place as it is said. | 79 |
| 5 | So "the cat" is this list of bytes. | The other numbers drop in: 116, 104, 101, 32, 99, 97, 116. | 74, joined |

### 3. A few pieces in place of many bytes
Opens on: the row of bytes, with the letters small above it.

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| 6 | With one token for every byte, every sequence is as long as it can be. So bytes that often appear side by side are merged into one piece. | The row stretches out. Then "t", "h" and "e" slide together, and so do the space, "c", "a" and "t". | 112, 113, 156, joined |
| 7 | Each piece is a token, and each token has its own number, a token id. "the cat" becomes two ids: one for "the", and one for "cat" with the space in front of it. | Two boxes close, labelled "id for the" and "id for cat". They hold no numbers, as agreed on #54. | 62, 75, 212, joined |
| 8 | Cutting text into tokens and giving each its id is called tokenization. | The word appears beside the arrow from bytes to ids. | mine |
| 9 | An id is a name, not a quantity. It is a label, like a locker number. | The two boxes become the doors of two lockers. | 335, 340 |

### 4. From an id to a vector
Opens on: the two ids, and a tall table beside them.

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| 10 | A model cannot use the ids as they are. So each id selects one row of a table, called the embedding table. | Each id slides to the table, and its row lights up. | 332, 333, 377, 378, joined |
| 11 | That row is a list of numbers, the token's vector. In GPT-2 small the table has 50,257 rows of 768 numbers. | The two rows slide out as long strips of coloured cells. The table's edges are labelled 50,257 and 768. | 76, 379, 387, 388, joined |
| 12 | *Guess:* Where do the numbers in the table come from? (someone designs them / the spelling of the token / they are learned) | The table's cells flicker. The story goes on after a few seconds, picked or not. | 390, 392, 393, joined |
| 13 | They are learned. Nobody designs them, and they are not computed from the spelling of the token. At the start they are random. | A designer's pencil and the letters "c a t" are both turned away. On "random" every cell takes a colour at random. | 392, 393, 395 |

### 5. The whole journey
Opens on: "the cat", its bytes, its two ids and its two vectors, one under the other.

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| 14 | Text, bytes, token ids, vectors. That is the whole journey of "the cat". | Each stage lights up as it is named. | 68, 73 to 76 |
| 15 | *Say aloud:* Why can a model not use a token id as it is? | A pause to answer. | mine, on 332 and 335 |
| 16 | *Answer:* An id is a name, not a quantity. It is a label, like a locker number. | The locker doors come back for a moment. | 335, 340 |
| 17 | *What this leaves open:* The text is numbers now, and the numbers in the table are random. So what is the learning? | The two vectors slide into the model, and its lights stay dark. Leads to scene 5. | mine; the question is from #21 |

## Behind the math door

- **The formula:** `x_t = E[id_t]`, the row of the table `E` for the token at position `t`. (line 382)
- **The derivation:** the chapter's toy table of 5 rows and 3 columns. The one-hot vector for token 3, (0, 0, 0, 1, 0), times the table gives row 3, (0.7, −0.3, 0.2). (lines 344 to 377)

## Every number

| Number | Where it is used | Chapter line |
|---|---|---|
| 0 to 255, the values of a byte | 3 | 78 |
| 116, 104, 101, 32 | 4 | 79 |
| 116, 104, 101, 32, 99, 97, 116 | 5, in the picture | 74 |
| two ids | 7 | 75 |
| 50,257 rows of 768 numbers | 11 | 388 |

The vectors are strips of coloured cells with no numbers, because the chapter gives none for these two tokens.

## Files it will touch

`scripts/opening-4-text-becomes-numbers.js`, `pictures/opening-4.js`, the recordings in `voice/`, the opening's card and the script tags in `index.html`, and the table of samples in `README.md`.
