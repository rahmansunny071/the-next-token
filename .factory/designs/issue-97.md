# Script: How unsure is the model? (#97)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch03_pretraining.md, section 1 "The objective". The last column gives the lines in that file.
Story: `#perplexity`, the second story of "Pretraining".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Perplexity: a number of choices** | | 197 to 211 |
| 1 | A model that cannot decide among 10 tokens, and gives each one tenth of the probability, has a loss of 2.3. | opens with the picture `choices`, loss, ten |  |
| 2 | Perplexity runs that backwards. Handed a loss of 2.3, it says: that is what an even 10-way choice would have scored. | back |  |
| 3 | A perplexity of 1 is certainty. A model that knows nothing has the size of the vocabulary, 50,257 for GPT-2 small. Training pushes the number down. | ends |  |
| 4 | *Math:* To see perplexity as a formula, press Show the math. | door: perplexity |  |
| | **2. Choices change from place to place** | | 213 |
| 5 | After "Once", almost all the probability goes to "upon". That is one choice. | opens with the picture `plausible`, once |  |
| 6 | After "Once upon a time there was a", hundreds of nouns could follow. Nearly all the rest of the vocabulary has been ruled out. | nouns |  |
| 7 | So the vocabulary is fixed, and the number of choices is how many tokens the model still finds plausible at one position. | fixed |  |
| | **3. What an average hides** | | 215 to 228 |
| 8 | Take four predictions from a story. At two of them the model is certain. At the other two it cannot choose among 100 tokens. | opens with the picture `four-steps`, certain, lost |  |
| 9 | *Guess:* What is the perplexity of this text? |  |  |
| 10 | It is 10, because uncertainty along a text multiplies. The text could have gone 10,000 ways, and four even 10-way choices also make 10,000. | multiply |  |
| 11 | So a perplexity of 10 does not mean mildly unsure everywhere. The model can be perfect on the easy half of a text, and lost on the hard half. | lesson |  |
| 12 | *Math:* To see how four predictions make 10, press Show the math. | door: fourpredictions |  |
| | **4. One word, two tokenizers** | | 230 to 248 |
| 13 | Two models are equally good. Both think "unbelievable" has a 1 in 16 chance of coming next. | opens with the picture `two-tokenizers`, word |  |
| 14 | For model A it is one token, so this is one 16-way choice. | one |  |
| 15 | For model B it is two tokens, and each one has a chance of 1 in 4. A quarter of a quarter is again 1 in 16. | two |  |
| 16 | So model A has a perplexity of 16, and model B has 4. Model B did not predict the word any better. It took two easy steps where A took one hard step. | scores |  |
| 17 | It is like comparing two runners by minutes per lap, when one runs on a 400-metre track and the other on a 200-metre track. | track |  |
| 18 | *Math:* To see both perplexities worked out, press Show the math. | door: sixteen |  |
| | **5. A bit is one yes-or-no question** | | 254 to 270 |
| 19 | I am thinking of one of 16 equally likely words, and you may only ask yes-or-no questions. The best you can do is to cut the options in half each time. | opens with the picture `halving`, sixteen |  |
| 20 | 8 are left, then 4, then 2, then 1. That took four questions, so 1 in 16 is 4 bits. | halve |  |
| 21 | Model A spent 4 bits on its one token. Model B spent 2 bits on each of its two tokens. The total for the word is the same. | both |  |
| 22 | *Math:* To see how a loss becomes bits, press Show the math. | door: bits |  |
| | **6. Bits per byte** | | 250 to 252, 274, 282 |
| 23 | Now divide by something no tokenizer can change. "unbelievable" has 12 letters, and a plain English letter takes one byte. So it is 12 bytes, however it is cut. | opens with the picture `per-byte`, letters |  |
| 24 | 4 bits over 12 bytes is 0.33 bits per byte, for both models. Same word, same probability, same score. | divide |  |
| 25 | Plain text takes 8 bits per byte. A model at 1 bit per byte could store the same text in one eighth of the space. | compress |  |
| | **7. One total divided by another** | | 276 |
| 26 | Say the next word is "luck". It is 4 bytes, and the model spends 6 bits on it. | opens with the picture `totals`, words |  |
| 27 | Add up the bits, add up the bytes, and divide the first total by the second. 10 bits over 16 bytes is 0.63. | total |  |
| 28 | The average of the two words' own scores would be 0.92. It lets a 4-byte word count as much as a 12-byte one. | plain |  |
| 29 | *Math:* To see both ways of averaging, press Show the math. | door: totals |  |
| 30 | *Say aloud:* Why can two models with different tokenizers not be compared by perplexity? *Answer:* Perplexity counts choices per token, and the two models do not agree on what a token is. Bits per byte divides by the bytes, which every model shares. | recap |  |
| 31 | *What this leaves open:* The model can only be as good as the text it predicts. Where does that text come from? | next |  |
| | **8. Cut the word yourself** | | computed in the page |
| 32 | *Math:* All the math of this story is under Show the math. | opens with the picture `cut-the-word` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
The perplexity and the bits per byte of the word the viewer cuts are computed, with the chance of the whole word shared evenly over its tokens. The words that stay plausible in the vocabulary are drawn for the eye.
Left out: charts in bits per byte, which belong to the story on the scaling ladder.
