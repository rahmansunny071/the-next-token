// Pretraining, the third story: how raw pages become full sequences of tokens.
// Every number is from chapter 3, section 2, "Data".
PLAY.add('pretraining-3-data', `
# Where does the text come from? | card: The data pipeline
source: ch03_pretraining.md, section 2 "Data"

topic: Every stage is there for a reason
> picture | pipeline
~ crawl | @Crawl
~ extract | @Extraction
Guide: Crawl collects raw pages, code, books and papers. Extraction strips the menus, adverts and scripts, and leaves the main text.
~ filter | @filtering
~ dedup | @Deduplication
~ decon | @Decontamination
Guide: Quality filtering drops spam and filler. Deduplication removes repeated documents. Decontamination removes documents that overlap with the tests.
~ mix | @Mixing
~ pack | @tokens
Guide: Mixing sets the proportions of web text, code, books, maths and dialogue. Then the text is turned into tokens and packed into sequences.
topic: The web repeats itself
> picture | copies
~ many | @licence
Guide: The web is full of repeats: licence texts, templates, mirrored pages, quoted articles.
~ memorise | @memorised
Guide: A document seen a thousand times is memorised word for word, and the compute spent on it taught nothing new.
~ exact | @hash
Guide: Exact copies are easy. A hash turns a document into a number, and the same text always gives the same number. Keep one document per hash.
~ near | @footer
Guide: The same article with a different footer is the real problem. Its hash is different.
topic: How similar are two documents?
> picture | shingles
~ cut | @pairs
Guide: Cut each document into short runs of words, called shingles. Here they are pairs of words.
~ share | @2
Guide: The two documents share 2 shingles, and there are 4 different shingles in all. That is a similarity of 0.5.
~ pairs | @every
Guide: But comparing every pair of a billion documents is a billion times a billion comparisons.
door: formula | jaccard
math: To see the similarity as a formula, press Show the math.
topic: Keep only the smallest hash
> picture | minhash
~ hash | @hash
Guide: MinHash avoids that. Hash every shingle, and keep only the smallest value in each document.
~ cases | @smallest
Guide: Each of the four shingles has an equal chance to get the smallest value.
= In how many of the four cases do both documents keep the same value? | 1 | 2 | 4
~ agree | @share
Guide: In 2 of the four: the two shingles they share. That is a probability of 0.5, which is exactly their similarity.
~ signature | @128
Guide: So repeat with 128 different hash functions. Each document becomes a signature of 128 numbers, and the fraction that agrees estimates the similarity.
door: derivation | minhash
math: To see why the chance equals the similarity, press Show the math.
topic: Compare only inside a bucket
> picture | buckets
~ bands | @bands
Guide: Cut each signature into 16 bands of 8 numbers. Documents whose band matches exactly go into the same bucket.
~ compare | @compared
Guide: Only documents that share a bucket are compared.
~ chance | @share
Guide: Two near-duplicates share a bucket 99.99% of the time. Two documents with a similarity of 0.3 do so 0.1% of the time.
door: calculator | buckets
math: To see the chance for each similarity, press Show the math.
topic: Keep the test out of the training data
> picture | decontaminate
~ recall | @recall
Guide: If a test's questions and answers are in the training data, a high score shows recall and nothing else.
~ run | @13
Guide: So the training set is searched for long runs of tokens that also stand in a test, for example runs of 13 tokens.
~ remove | @removed
Guide: A document that contains such a run is treated as a copy of the question, and removed.
topic: Fill every position
> picture | packing
~ docs | @300
Guide: Three documents of 300, 1,200 and 500 tokens have to go into sequences of 1,024.
~ pad | @Padding
Guide: Padding each document to the full length needs 4 sequences, and 51% of the positions are wasted.
~ pack | @Packing
Guide: Packing joins the documents, with an end-of-text token after each one, and slices the stream. The first sequence is full.
~ carry | @979
Guide: The other 979 tokens wait for the next documents. No position is wasted.
door: derivation | packing
math: To see the tokens counted, press Show the math.
topic: One pass over the data
> picture | epochs
~ one | @epoch
Guide: An epoch is one pass over the data. Pretraining a large language model takes close to one.
~ fresh | @new
Guide: With trillions of tokens available, a new token teaches more than a repeated one.
~ four | @four
Guide: Repeating the data about four times costs almost nothing in quality. Beyond that, each repeat is worth less, and memorisation rises.
~ recap | @answer
say aloud: Why is a test's text removed from the training data? || Because the score would then measure memory, and not ability.
~ next
leaves open: The sequences are full. What does the model do with one batch of them?
topic: Skip a stage yourself
> picture | skip-a-stage
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    jaccard: `<table><tr><th></th><th>Text</th><th>Shingles</th></tr>
      <tr><td>Document A</td><td>"the cat sat on"</td><td>"the cat", "cat sat", "sat on"</td></tr>
      <tr><td>Document B</td><td>"the cat sat down"</td><td>"the cat", "cat sat", "sat down"</td></tr></table>
      <p>The similarity of two sets is their Jaccard similarity, the size of the intersection over the size of the union:</p>
      <div class="math"><span class="frac"><span>|<i>A</i> ∩ <i>B</i>|</span><span>|<i>A</i> ∪ <i>B</i>|</span></span> = <span class="frac"><span>2</span><span>4</span></span> = 0.5</div>
      <p>Comparing every pair of a billion documents is 10<sup>18</sup> comparisons.</p>
      <p class="mute">Chapter 3, section 2, "Deduplication, and the trick that makes it possible".</p>`,
    minhash: `<p>Consider all the shingles in <i>A</i> ∪ <i>B</i>. One of them has the smallest hash, and since the hash is random, each is equally likely to be it.</p>
      <p>The two documents share their minimum exactly when that smallest shingle lies in both sets, that is, in <i>A</i> ∩ <i>B</i>. So</p>
      <div class="math">P(same minimum) = <span class="frac"><span>|<i>A</i> ∩ <i>B</i>|</span><span>|<i>A</i> ∪ <i>B</i>|</span></span></div>
      <p>which is the Jaccard similarity.</p>
      <table><tr><th>Smallest hash</th><th>In both documents?</th><th>Same minimum?</th></tr>
      <tr><td>"the cat"</td><td>yes</td><td>yes</td></tr><tr><td>"cat sat"</td><td>yes</td><td>yes</td></tr>
      <tr><td>"sat on"</td><td>only A</td><td>no</td></tr><tr><td>"sat down"</td><td>only B</td><td>no</td></tr></table>
      <p class="mute">Chapter 3, section 2, "Deduplication, and the trick that makes it possible".</p>`,
    buckets: `<p>With 128 numbers cut into 16 bands of 8:</p>
      <table><tr><th>Similarity of the two documents</th><th>Chance they share at least one bucket</th></tr>
      <tr><td>0.9 (near-duplicates)</td><td>99.99%</td></tr><tr><td>0.5</td><td>6%</td></tr><tr><td>0.3</td><td>0.1%</td></tr></table>
      <p>Nearly every near-duplicate pair is found, and nearly every unrelated pair is never compared. That turns 10<sup>18</sup> comparisons into a job that finishes. The method is called locality-sensitive hashing.</p>
      <p class="mute">Chapter 3, section 2, "Deduplication, and the trick that makes it possible".</p>`,
    packing: `<table><tr><th>Method</th><th>Sequences used</th><th>Positions</th><th>Real tokens</th><th>Wasted on padding</th></tr>
      <tr><td>Pad each document</td><td>4 (the 1,200-token document needs 2)</td><td>4,096</td><td>2,000</td><td>51%</td></tr>
      <tr><td>Pack</td><td>1 full, and 979 tokens carried into the next</td><td>1,024 so far</td><td>1,024 so far</td><td>0%</td></tr></table>
      <p>With packing, the three documents and their three separator tokens form one stream:</p>
      <div class="math">300 + 1,200 + 500 + 3 = 2,003 tokens</div>
      <div class="math">2,003 − 1,024 = 979 tokens left</div>
      <p class="mute">Chapter 3, section 2, "Packing and epochs".</p>`,
  },
});
