# Script: Where the pieces come from (#59)

Built from this script on the maintainer's word to go with the recommended choices.
Source: `ch01_tokenization.md`, sections 3 to 5. The last column gives the line in that file. "Joined" means that the words between the chapter's own phrases are mine.
Story: `#pieces`, the first story of "Text becomes numbers". The opening shows that "the cat" becomes two pieces; this story says how the pieces are found, and does not tell bytes or ids again.

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Merge what stands side by side** | | |
| 1 | The pieces come from a compressor's idea. If two symbols often appear side by side, give the pair its own symbol. This is byte-pair encoding. | "the cat in the hat" in letters; "t" and "h" light up. | 155 to 157 |
| 2 | Start with the text as bytes. The vocabulary is the 256 byte values, with ids 0 to 255. | The first seven bytes; the vocabulary opens. | 159, 160 |
| 3 | Then count every pair of neighbouring symbols, and take the most frequent pair. | A frame passes over every pair. | 161, 162 |
| 4 | Here "t" then "h" appears twice, in the two copies of "the". The pair gets the next free id, 256, and that id replaces every copy of the pair. | Both pairs close up. | 162, 167 to 169 |
| 5 | Now "th" then "e" appears twice. That becomes id 257, "the". The text has become shorter, and the vocabulary has grown by two. | They close up again. | 169 to 171 |
| | **2. From letters to whole words** | | |
| 6 | Carry on for tens of thousands of merges over a large corpus. Common words become single tokens, and less common words are a few pieces. | Two bars lose their cuts. | 173 to 175 |
| 7 | A string never seen before falls back to smaller pieces and, at worst, to raw bytes. So nothing is ever unknown. | The third bar is cut small. | 175 to 177 |
| 8 | The number of merges is the dial. With no merges, every byte is its own token. With unlimited merges, almost every word is its own token. | The dial moves to each end. | 183, 184 |
| | **3. Where the space goes** | | |
| 9 | Where do the spaces go? If each space is its own token, this sentence is 11 tokens, and nearly half of them are spaces. | "the cat sat on the mat"; the spaces light up. | 208 to 211 |
| 10 | With each space attached to the word that follows it, the sentence is 6 tokens. | Every space joins its word. | 212, 213 |
| 11 | *Guess:* Could we throw the spaces away, and put them back later? (yes / no) | "apart" and "a part". | 218 |
| 12 | No. Once words are split into pieces, "apart" and "a part" would come back the same. Attaching the space to the following word keeps it exact. | The space drops out, then comes back on "part". | 218 to 221 |
| 13 | The cost is a quirk. "the" with a space in front and "the" without one are different tokens. To the model these are unrelated ids. It has to learn from data that they mean nearly the same thing. | Two tokens, two ids. | 223 to 226 |
| | **4. Cut into words first** | | |
| 14 | Before any merging, the text is cut into chunks. A chunk is a word with the space before it, if there is one. | "hug hug hug pug pug bun" falls into chunks. | 194, 233 |
| 15 | Equal chunks go into a table, with a count for each. The first "hug" has no space in front, so it is a different chunk from the other two. | The chunks go into the table. | 199, 236 to 243 |
| 16 | Pairs are only merged inside a chunk. So no token holds the end of one word and the start of the next. | A frame round every chunk. | 194, 203 |
| | **5. Three merges, by hand** | | |
| 17 | Now count the pairs, each weighted by its chunk's count. "u" then "g" is in three of the chunks. One, plus two, plus two, is 5. | The pair in each chunk, and the sum. | 246, 247 |
| 18 | The next largest is "h" then "u", with 3. So "u" and "g" are merged, and "ug" becomes id 256. | The pair closes up. | 247, 248 |
| 19 | Count again. "h" then "ug" has 3, and nothing else has more than 2. So "hug" becomes id 257. | The new counts, then the merge. | 250, 251 |
| | **6. A tie** | | |
| 20 | Count once more, for the third merge. Now three pairs are tied at 2. | The three pairs. | 253 |
| 21 | A tie needs a rule, or two people training on the same text would get different tokenizers. The rule here is to take the pair whose two pieces, compared as byte strings, are greatest. | | 254 to 257 |
| 22 | *Guess:* Which pair wins? | | 253 |
| 23 | Compare the left pieces first: a space, a space, and "p". The letter "p" is the greatest, so "pug" becomes id 258. | The left pieces light up; "p" wins. | 257, 258 |
| | **7. What training returns** | | |
| 24 | Training returns two things. One is the vocabulary, a table from each id to the bytes it stands for. The other is the list of merges, in the order they were learned. That ordered list is the tokenizer. | The two tables, and an arrow down the merges. | 279 to 282 |
| 25 | *Say aloud:* Why start from bytes, and not from characters? | | 600 |
| 26 | *Answer:* Every possible input is a sequence of bytes, and all 256 bytes are tokens. So every possible input can be encoded. | 256 boxes light up. | 180, 181 |
| 27 | *What this leaves open:* Every piece has an id now. What does a model do with an id? | An id at the model. Leads to #60. | mine |
| | **8. Merge the pairs yourself.** No voice. Pick the pair with the highest count, three times; the tie needs the rule. | | 601 |

Doors: the compression ratio; the cost of recounting, and what a fast trainer keeps.
The bars of topic 2 are not real words and carry no numbers. The pair counts of topics 5, 6 and 8 are computed by the page from the chapter's four chunks. In topic 1 "h" then "e" and "a" then "t" also appear twice; the chapter takes "t" then "h" without naming the tie, and its own tie rule gives the same pair.
