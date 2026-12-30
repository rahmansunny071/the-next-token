// Opening, scene 4. "the cat" goes from text to bytes to ids to vectors: chapter 1's own example.
// The ids carry labels and the vectors carry colours, because the chapter gives no numbers for them.
PLAY.add('opening-4-text-becomes-numbers', `
# Text becomes numbers | card: Tokenization
source: ch01_tokenization.md, "Overview: what you are learning here", "The question", 1 "What a tokenizer must do", 2 "Three obvious choices, and why each fails", 3 "The idea: start from bytes and merge what is common", 4 "Two refinements that make it practical" and 7 "From ids to vectors: where the embedding comes from"

topic: Text on one side, numbers on the other
> picture | sides
~ numbers | @numbers
~ people | @people
Guide: A model computes on numbers, and people write text.
~ become | @become
~ back | @far
Guide: So text has to become a list of numbers, and at the far end a list of numbers has to become text again.
topic: Every letter is stored as numbers
> picture | bytes
~ apart | @letter
~ range | @0
Guide: Take "the cat". Every letter is stored in a computer as one or more bytes, numbers from 0 to 255.
~ number | 116 | 0 | @116
~ number | 104 | 1 | @104
~ number | 101 | 2 | @101
~ number | 32 | 3 | @32
Guide: "t" is 116, "h" is 104, "e" is 101, and a space is 32.
~ rest
Guide: So "the cat" is this list of bytes.
topic: A few pieces in place of many bytes
> picture | pieces
~ long | @every
~ merge | @merged
Guide: With one token for every byte, every sequence is as long as it can be. So bytes that often appear side by side are merged into one piece.
~ tokens | @token
~ ids | @two
Guide: Each piece is a token, and each token has its own number, a token id. "the cat" becomes two ids: one for "the", and one for "cat" with the space in front of it.
~ name | @tokenization
Guide: Cutting text into tokens and giving each its id is called tokenization.
~ lockers | @label
Guide: An id is a name, not a quantity. It is a label, like a locker number.
topic: From an id to a vector
> picture | table
~ select | @selects
Guide: A model cannot use the ids as they are. So each id selects one row of a table, called the embedding table.
~ vector | @list
~ size | @50,257
Guide: That row is a list of numbers, the token's vector. In GPT-2 small the table has 50,257 rows of 768 numbers.
~ flicker
= Where do the numbers in the table come from? | someone designs them | the spelling of the token | they are learned
~ refuse | 0 | @designs
~ refuse | 1 | @spelling
~ random | @random
Guide: They are learned. Nobody designs them, and they are not computed from the spelling of the token. At the start they are random.
door: formula | lookup
door: derivation | onehot
math: To see how an id selects a row, press Show the math.
topic: The whole journey
> picture | journey
~ stage | 0 | @text
~ stage | 1 | @bytes
~ stage | 2 | @token
~ stage | 3 | @vectors
Guide: Text, bytes, token ids, vectors. That is the whole journey of "the cat".
~ lockers | @answer
say aloud: Why can a model not use a token id as it is? || An id is a name, not a quantity. It is a label, like a locker number.
~ enter
~ wonder | @learning
leaves open: The text is numbers now, and the numbers in the table are random. So what is the learning?
`, {
  doors: {
    lookup: `<p>The vector of the token at position <i>t</i> is the row of the embedding table <i>E</i> that its id selects.</p>
      <div class="math"><i>x</i><sub>t</sub> = <i>E</i>[id<sub>t</sub>]</div>
      <p class="mute">Chapter 1, section 7, "The embedding table".</p>`,
    onehot: `<p>A one-hot vector is all 0 except for a single 1 at the token's id. With a toy vocabulary of 5, token 3 is</p>
      <div class="math">(0, 0, 0, 1, 0)</div>
      <p>Multiply it by a table of 5 rows and 3 columns. All the zeros wipe out every row but one:</p>
      <div class="math">0.2 &nbsp; -0.1 &nbsp; 0.4<br>0.0 &nbsp; 0.3 &nbsp; -0.2<br>-0.5 &nbsp; 0.1 &nbsp; 0.1<br><b>0.7 &nbsp; -0.3 &nbsp; 0.2</b><br>0.1 &nbsp; 0.1 &nbsp; -0.4</div>
      <div class="math">= (0.7, -0.3, 0.2)</div>
      <p>So multiplying a one-hot vector by a matrix just selects a row. The model reads the row directly.</p>
      <p class="mute">Chapter 1, section 7, "First attempt: one-hot vectors" and "The embedding table".</p>`,
  },
});
