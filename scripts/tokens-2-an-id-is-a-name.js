// Text becomes numbers, the second story: what an id selects, and how that row is learned.
// Every number is from chapter 1, sections 5, 7 and 8.
PLAY.add('tokens-2-an-id-is-a-name', `
# An id is a name | card: The embedding table
source: ch01_tokenization.md, sections 7 "From ids to vectors: where the embedding comes from" and 8 "What the vocabulary costs the model"

topic: A label, not a quantity
> picture | id-line
~ place | hug | 257 | @257
~ place | pug | 258 | @258
~ order | @order
Guide: A token's id is only a name. "hug" is 257 and "pug" is 258, because ids are handed out in the order the merges were learned.
~ more | @slightly
~ place | a | 97 | @97
~ labels | @label
Guide: As a quantity, "pug" would be slightly more than "hug", and far more than "a", which is 97. That means nothing. An id is a label, like a locker number.
topic: The id selects a row
> picture | id-row
~ select | @id
~ take | @vector
Guide: So the model keeps a table with one row for each token: the embedding table. The id only says which row to read. That row is the token's embedding vector.
~ size | @50,257
Guide: In GPT-2 small the table has 50,257 rows of 768 numbers.
~ random | @random
~ pair | @cat
Guide: Before training, every row is filled with small random numbers. At that point "cat" and "dog" are no more alike than any other pair.
door: formula | lookup
door: derivation | onehot
door: calculator | tablesize
math: To see the lookup, and the size of the table, press Show the math.
topic: Which rows learn
> picture | row-nudge
~ up | @loss
Guide: The rows are weights like any others. They are trained by the same loss as the rest of the model, at the same time.
~ down | @gradient
~ move | @nudged
Guide: The gradient flows back down through every layer. At the bottom it arrives at the rows that were looked up. Each of those rows is nudged in the direction that would have made the prediction better.
= What happens to the row of a token that is not in the text? | it moves a little | it does not move
~ still | @zero
Guide: It does not move. Its gradient is exactly zero.
~ many | @million
~ few | @five
Guide: So a token's vector is learned only from the places that token occurs. A token seen a million times has a well-trained vector. A token seen five times still has something close to its random starting values.
door: derivation | rowgradient
math: To see the gradient of one row, press Show the math.
topic: Why "cat" and "dog" end up alike
> picture | alike
~ follow | @both
Guide: Nothing tells the model that "cat" and "dog" are related. It falls out of the task. Both are followed by words like "sat" and "ran".
~ push | @pushes
Guide: To predict similar next tokens from each, the model needs to start from similar vectors. So gradient descent pushes the two rows towards each other.
~ company | @company
Guide: An old idea in linguistics says it like this: you shall know a word by the company it keeps.
topic: One row, whatever the sentence
> picture | bank
~ row | @same
Guide: The row for "bank" is the same in every sentence, by a river and in a robbery. It is only a starting point.
~ mix | @mix
~ top | @different
Guide: The layers of the model then mix in the surrounding tokens. So at the top of the model, the vector for "bank" is different in every sentence.
~ rare | @answer
say aloud: Why does a rare token end up with a poor vector? || Its row gets a gradient only when that token appears. So it stays close to its random starting values.
~ pieces
leaves open: The pieces decide what the model gets to see. What does that do to a model in use?
topic: Choose the text, watch the rows
> picture | rows-yourself
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    lookup: `<p>The vector of the token at position <i>t</i> is the row of the embedding table <i>E</i> that its id selects:</p>
      <div class="math"><i>x<sub>t</sub></i> = <i>E</i>[id<sub>t</sub>]</div>
      <p class="mute">Chapter 1, section 7, "The embedding table".</p>`,
    onehot: `<p>The honest way to hand a label to a network is a one-hot vector: a list of <i>V</i> numbers, one per vocabulary entry, all 0 except a single 1 at the token's id. With a toy vocabulary of 5, token 3 is</p>
      <div class="math">(0, 0, 0, 1, 0)</div>
      <p>It has two problems. It is enormous: 50,257 numbers per token for GPT-2. And it says every pair of tokens is equally unrelated: the dot product of any two different one-hot vectors is 0, so " cat" is exactly as far from " dog" as it is from " carburettor".</p>
      <p>Multiply it by a matrix, and all the zeros wipe out every row but one. So multiplying a one-hot vector by a matrix just selects a row. Nobody builds the one-hot vector: the model keeps the matrix, and reads the row directly.</p>
      <p class="mute">Chapter 1, section 7, "First attempt: one-hot vectors" and "The embedding table".</p>`,
    rowgradient: `<p>Row <i>v</i> of the table <i>E</i> was used at every position <i>t</i> where the token is <i>v</i>. So its gradient is the sum of the gradients arriving at those positions:</p>
      <div class="math">∂<i>L</i>/∂<i>E</i>[<i>v</i>] = Σ<sub>t : id<sub>t</sub> = v</sub> ∂<i>L</i>/∂<i>x</i><sub>t</sub></div>
      <p>If the token does not appear in the batch, the sum is empty and the gradient is exactly zero.</p>
      <p class="mute">Chapter 1, section 7, "How the gradient reaches a row".</p>`,
    tablesize: `<p>GPT-2 small's embedding table, alone, is</p>
      <div class="math">50,257 × 768 ≈ 38.6 million parameters</div>
      <p>That is 31% of a model of 124 million.</p>
      <p>The table grows with the vocabulary, and so does the output, which produces one score for every token of the vocabulary at every position.</p>
      <p class="mute">Chapter 1, section 8.</p>`,
  },
});
