# Script: Where does the text come from? (#98)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch03_pretraining.md, section 2 "Data". The last column gives the lines in that file.
Story: `#data`, the third story of "Pretraining".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Every stage is there for a reason** | | 286 to 298 |
| 1 | Crawl collects raw pages, code, books and papers. Extraction strips the menus, adverts and scripts, and leaves the main text. | opens with the picture `pipeline`, crawl, extract |  |
| 2 | Quality filtering drops spam and filler. Deduplication removes repeated documents. Decontamination removes documents that overlap with the tests. | filter, dedup, decon |  |
| 3 | Mixing sets the proportions of web text, code, books, maths and dialogue. Then the text is turned into tokens and packed into sequences. | mix, pack |  |
| | **2. The web repeats itself** | | 302 to 304 |
| 4 | The web is full of repeats: licence texts, templates, mirrored pages, quoted articles. | opens with the picture `copies`, many |  |
| 5 | A document seen a thousand times is memorised word for word, and the compute spent on it taught nothing new. | memorise |  |
| 6 | Exact copies are easy. A hash turns a document into a number, and the same text always gives the same number. Keep one document per hash. | exact |  |
| 7 | The same article with a different footer is the real problem. Its hash is different. | near |  |
| | **3. How similar are two documents?** | | 304 to 315 |
| 8 | Cut each document into short runs of words, called shingles. Here they are pairs of words. | opens with the picture `shingles`, cut |  |
| 9 | The two documents share 2 shingles, and there are 4 different shingles in all. That is a similarity of 0.5. | share |  |
| 10 | But comparing every pair of a billion documents is a billion times a billion comparisons. | pairs |  |
| 11 | *Math:* To see the similarity as a formula, press Show the math. | door: jaccard |  |
| | **4. Keep only the smallest hash** | | 306, 313 to 319 |
| 12 | MinHash avoids that. Hash every shingle, and keep only the smallest value in each document. | opens with the picture `minhash`, hash |  |
| 13 | Each of the four shingles has an equal chance to get the smallest value. | cases |  |
| 14 | *Guess:* In how many of the four cases do both documents keep the same value? |  |  |
| 15 | In 2 of the four: the two shingles they share. That is a probability of 0.5, which is exactly their similarity. | agree |  |
| 16 | So repeat with 128 different hash functions. Each document becomes a signature of 128 numbers, and the fraction that agrees estimates the similarity. | signature |  |
| 17 | *Math:* To see why the chance equals the similarity, press Show the math. | door: minhash |  |
| | **5. Compare only inside a bucket** | | 319 to 329 |
| 18 | Cut each signature into 16 bands of 8 numbers. Documents whose band matches exactly go into the same bucket. | opens with the picture `buckets`, bands |  |
| 19 | Only documents that share a bucket are compared. | compare |  |
| 20 | Two near-duplicates share a bucket 99.99% of the time. Two documents with a similarity of 0.3 do so 0.1% of the time. | chance |  |
| 21 | *Math:* To see the chance for each similarity, press Show the math. | door: buckets |  |
| | **6. Keep the test out of the training data** | | 331 to 333 |
| 22 | If a test's questions and answers are in the training data, a high score shows recall and nothing else. | opens with the picture `decontaminate`, recall |  |
| 23 | So the training set is searched for long runs of tokens that also stand in a test, for example runs of 13 tokens. | run |  |
| 24 | A document that contains such a run is treated as a copy of the question, and removed. | remove |  |
| | **7. Fill every position** | | 335 to 346 |
| 25 | Three documents of 300, 1,200 and 500 tokens have to go into sequences of 1,024. | opens with the picture `packing`, docs |  |
| 26 | Padding each document to the full length needs 4 sequences, and 51% of the positions are wasted. | pad |  |
| 27 | Packing joins the documents, with an end-of-text token after each one, and slices the stream. The first sequence is full. | pack |  |
| 28 | The other 979 tokens wait for the next documents. No position is wasted. | carry |  |
| 29 | *Math:* To see the tokens counted, press Show the math. | door: packing |  |
| | **8. One pass over the data** | | 288, 295, 348 |
| 30 | An epoch is one pass over the data. Pretraining a large language model takes close to one. | opens with the picture `epochs`, one |  |
| 31 | With trillions of tokens available, a new token teaches more than a repeated one. | fresh |  |
| 32 | Repeating the data about four times costs almost nothing in quality. Beyond that, each repeat is worth less, and memorisation rises. | four |  |
| 33 | *Say aloud:* Why is a test's text removed from the training data? *Answer:* Because the score would then measure memory, and not ability. | recap |  |
| 34 | *What this leaves open:* The sequences are full. What does the model do with one batch of them? | next |  |
| | **9. Skip a stage yourself** | | 290 to 298 |
| 35 | *Math:* All the math of this story is under Show the math. | opens with the picture `skip-a-stage` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
The hash values, the pages on the belt, the bands and the heights of the bars for a repeat are drawn for the eye.
Left out: the check run in reverse when a result is reported, which belongs to the evaluation stories.
