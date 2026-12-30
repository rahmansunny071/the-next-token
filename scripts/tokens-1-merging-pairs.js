// Text becomes numbers, the first story: where the pieces come from, and why a space goes in front of a word.
// The texts, the merges and every number are from chapter 1, sections 3 to 5.
PLAY.add('tokens-1-merging-pairs', `
# Where the pieces come from | card: Byte-pair encoding
source: ch01_tokenization.md, sections 3 "The idea: start from bytes and merge what is common", 4 "Two refinements that make it practical" and 5 "Training, worked by hand"

topic: Merge what stands side by side
> picture | neighbours
~ pair | @side
Guide: The pieces come from a compressor's idea. If two symbols often appear side by side, give the pair its own symbol. This is byte-pair encoding.
~ bytes | @bytes
~ vocab | @vocabulary
Guide: Start with the text as bytes. The vocabulary is the 256 byte values, with ids 0 to 255.
~ sweep | @neighbouring
Guide: Then count every pair of neighbouring symbols, and take the most frequent pair.
~ th | @twice
~ merge | t | h | 256 | @256
Guide: Here "t" then "h" appears twice, in the two copies of "the". The pair gets the next free id, 256, and that id replaces every copy of the pair.
~ merge | th | e | 257 | @257
Guide: Now "th" then "e" appears twice. That becomes id 257, "the". The text has become shorter, and the vocabulary has grown by two.
door: derivation | pairs
math: To see the same merges on the numbers, press Show the math.
topic: From letters to whole words
> picture | dial
~ common | @common
~ less | @less
Guide: Carry on for tens of thousands of merges over a large corpus. Common words become single tokens, and less common words are a few pieces.
~ never | @never
~ raw | @raw
Guide: A string never seen before falls back to smaller pieces and, at worst, to raw bytes. So nothing is ever unknown.
~ none | @no
~ unlimited | @unlimited
Guide: The number of merges is the dial. With no merges, every byte is its own token. With unlimited merges, almost every word is its own token.
door: formula | size
math: To see the size of the vocabulary, press Show the math.
topic: Where the space goes
> picture | spaces
~ eleven | @11
Guide: Where do the spaces go? If each space is its own token, this sentence is 11 tokens, and nearly half of them are spaces.
~ attach | @attached
Guide: With each space attached to the word that follows it, the sentence is 6 tokens.
~ apart
= Could we throw the spaces away, and put them back later? | yes | no
~ drop | @once
~ same | @same
~ keep | @following
Guide: No. Once words are split into pieces, "apart" and "a part" would come back the same. Attaching the space to the following word keeps it exact.
~ quirk | @different
~ unrelated | @unrelated
Guide: The cost is a quirk. "the" with a space in front and "the" without one are different tokens. To the model these are unrelated ids. It has to learn from data that they mean nearly the same thing.
door: formula | ratio
math: To see what the shorter text saves, press Show the math.
topic: Cut into words first
> picture | chunks
~ cut | @chunks
~ front | @space
Guide: Before any merging, the text is cut into chunks. A chunk is a word with the space before it, if there is one.
~ table | @table
~ first | @first
Guide: Equal chunks go into a table, with a count for each. The first "hug" has no space in front, so it is a different chunk from the other two.
~ inside | @inside
Guide: Pairs are only merged inside a chunk. So no token holds the end of one word and the start of the next.
topic: Three merges, by hand
> picture | hand
~ tally | u | g | @u
Guide: Now count the pairs, each weighted by its chunk's count. "u" then "g" is in three of the chunks. One, plus two, plus two, is 5.
~ tally | h | u | @h
~ merge | u | g | 256 | @256
Guide: The next largest is "h" then "u", with 3. So "u" and "g" are merged, and "ug" becomes id 256.
~ recount
~ merge | h | ug | 257 | @257
Guide: Count again. "h" then "ug" has 3, and nothing else has more than 2. So "hug" becomes id 257.
door: derivation | weighted
math: To see the counts, added up, press Show the math.
topic: A tie
> picture | tie
~ three | @tied
Guide: Count once more, for the third merge. Now three pairs are tied at 2.
~ rule | @rule
Guide: A tie needs a rule, or two people training on the same text would get different tokenizers. The rule here is to take the pair whose two pieces, compared as byte strings, are greatest.
= Which pair wins? | the space and "hug" | the space and "p" | "p" and "ug"
~ left | @left
~ wins | @greatest
~ merge | p | ug | 258 | @258
Guide: Compare the left pieces first: a space, a space, and "p". The letter "p" is the greatest, so "pug" becomes id 258.
topic: What training returns
> picture | returns
~ vocab | @vocabulary
~ merges | @list
~ order | @ordered
Guide: Training returns two things. One is the vocabulary, a table from each id to the bytes it stands for. The other is the list of merges, in the order they were learned. That ordered list is the tokenizer.
door: derivation | faster
math: To see what all this counting costs, press Show the math.
~ all | @answer
say aloud: Why start from bytes, and not from characters? || Every possible input is a sequence of bytes, and all 256 bytes are tokens. So every possible input can be encoded.
~ model
leaves open: Every piece has an id now. What does a model do with an id?
topic: Merge the pairs yourself
> picture | bpe
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    weighted: `<p>A pair's count is the sum of the counts of the chunks it is in.</p>
      <table><tr><th>Pair</th><th>Chunks</th><th>Count</th></tr>
      <tr><td>"u" then "g"</td><td>"hug" 1, " hug" 2, " pug" 2</td><td>1 + 2 + 2 = 5</td></tr>
      <tr><td>"h" then "u"</td><td>"hug" 1, " hug" 2</td><td>1 + 2 = 3</td></tr></table>
      <p>After "u" and "g" have become "ug", "h" then "ug" is in the same two chunks:</p>
      <div class="math">1 + 2 = 3</div>
      <p class="mute">Chapter 1, section 5.</p>`,
    size: `<p>Every merge adds one entry to the 256 byte values. After <i>M</i> merges the size of the vocabulary is</p>
      <div class="math"><i>V</i> = 256 + <i>M</i></div>
      <p>With no merges, <i>V</i> = 256. A vocabulary of 259 means three merges.</p>
      <p class="mute">Chapter 1, sections 3 and 5.</p>`,
    pairs: `<p>"the cat in the hat" starts with the bytes</p>
      <div class="math">116, 104, 101, 32, 99, 97, 116, …</div>
      <p>The pair (116, 104) is "t" then "h". It appears twice, so it becomes one symbol:</p>
      <div class="math">(116, 104) → 256</div>
      <p>Then "th" and "e" appear side by side twice:</p>
      <div class="math">(256, 101) → 257</div>
      <p class="mute">Chapter 1, section 3.</p>`,
    ratio: `<p>The compression ratio <i>R</i> is the number of bytes of text, <i>B</i>, for each token of the <i>T</i> tokens it becomes.</p>
      <div class="math"><i>R</i> = <i>B</i> / <i>T</i></div>
      <p>"the cat sat on the mat" is 22 bytes. With each space as its own token:</p>
      <div class="math">22 / 11 = 2.0</div>
      <p>With each space attached to the word that follows it:</p>
      <div class="math">22 / 6 ≈ 3.7</div>
      <p>Attention cost grows with the square of the length, so going from 11 tokens to 6 cuts it by more than three. One token per byte has the worst possible ratio, 1.</p>
      <p class="mute">Chapter 1, sections 1, 2 and 4.</p>`,
    faster: `<p>The version in this story recounts every pair in every chunk for every merge. With <i>M</i> merges, <i>W</i> distinct chunks and an average chunk length of <i>L</i> symbols, the work is about</p>
      <div class="math"><i>M</i> × <i>W</i> × <i>L</i></div>
      <p>A merge changes almost nothing: only the chunks that contain the merged pair change. So a fast trainer keeps the pair counts from one merge to the next, keeps an index from each pair to the chunks containing it, and after a merge adjusts only those counts.</p>
      <p class="mute">Chapter 1, section 5, "What this costs, and how real trainers go faster".</p>`,
  },
});
