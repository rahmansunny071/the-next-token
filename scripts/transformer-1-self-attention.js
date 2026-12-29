// The transformer, the first story: how a position finds what it needs in the others.
// The four positions and every number are from chapter 2, section 3.
PLAY.add('transformer-1-self-attention', `
# How a token finds what it needs | card: Self-attention
source: ch02_transformer.md, section 3 "Self-attention"

topic: One vector, one token
> picture | seek
~ alone | @about
~ need | @collect
Guide: After the lookup in the embedding table, each vector knows about one token. To be useful, the vector for "it" has to collect information from "cat".
~ every | @self-attention
Guide: Self-attention is how each position collects what it needs from the others.
topic: A lookup made soft
> picture | soft-lookup
~ query | @query
~ match | @key
~ value | @value
Guide: Think of looking something up in a dictionary. You have a query, you find the entry whose key matches it, and you get back that entry's value.
~ soft | @every
~ blend | @blend
Guide: Attention is that lookup made soft. Every entry matches to a degree, and you get back a blend of all the values, weighted by how well each key matched.
topic: Three vectors from every token
> picture | three-vectors
~ matrices | @three
~ make | @tables
Guide: Each position makes three new vectors from its own. It uses three learned matrices, which are tables of weights.
~ role | 0 | @query
~ role | 1 | @key
~ role | 2 | @value
Guide: The query says what the position is looking for. The key says what it can be found by. The value is what it hands over if it is found.
~ noun | @noun
Guide: The roles are different. "it" is looking for a noun that can be tired. That is not what "it" should be found by, and not what it should contribute.
topic: How well does each key match?
> picture | key-scores
~ query | @query
~ dot | @dot
Guide: Take four positions, and the query of one of them. The match between a query and a key is their dot product: multiply them number by number, and add up.
= Which position has the key that matches this query best? | position 1 | position 3 | position 4
~ score | 2 | @3
~ score | 0 | @1
~ score | 1 | @2
~ score | 3 | @4
Guide: Position 3 gets a score of 2. Its key points exactly along the query. Positions 1 and 2 get a score of 1, and position 4 gets 0.
~ halve | @divided
Guide: Then every score is divided by 2, the square root of the key's length, 4.
topic: From scores to a blend
> picture | key-weights
~ softmax | @softmax
Guide: A softmax turns the scores into weights. They are positive, and they sum to 1.
~ largest | @largest
~ others | @0.235
Guide: Position 3 gets the largest weight, 0.387, but not all of it. Positions 1 and 2 get 0.235 each, and position 4 gets 0.143.
~ multiply | @multiplied
~ output | @output
Guide: Each value is multiplied by its weight, and the results are added up. That is the output: 0.622 and 0.622.
~ average | @average
Guide: Notice what kind of thing it is: an average of the values. Attention on its own never produces anything that is not a blend of what was already there.
topic: Every position at once
> picture | all-rows
~ fill | @same
~ row | @row
Guide: Every position does this at the same time. The result is a square of weights, with one row for each query. Each row sums to 1.
~ learn | @training
Guide: Training adjusts the three matrices until the right positions find each other.
door: formula | attention
door: derivation | scaling
~ it | @answer
say aloud: What do the query, the key and the value each say? || The query says what a position is looking for. The key says what it can be found by. The value is what it hands over.
~ ahead
leaves open: In this square, "The" also looks at "cat", which comes after it. May a model that predicts the next token do that?
topic: Turn the query yourself
> picture | query-yourself
> play
`, {
  doors: {
    attention: `<p>Stack the token vectors as the rows of a matrix <i>X</i>. The queries, keys and values of all positions are then</p>
      <div class="math"><i>Q</i> = <i>X</i> <i>W</i><sup>Q</sup> &nbsp;&nbsp; <i>K</i> = <i>X</i> <i>W</i><sup>K</sup> &nbsp;&nbsp; <i>V</i> = <i>X</i> <i>W</i><sup>V</sup></div>
      <p>and the whole mechanism is one line:</p>
      <div class="math">Attention(<i>Q</i>, <i>K</i>, <i>V</i>) = softmax( <i>Q</i><i>K</i><sup>T</sup> / √<i>d</i><sub>k</sub> ) <i>V</i></div>
      <p>In the worked example the softmax of (0.5, 0.5, 1.0, 0.0) is 1.649, 1.649, 2.718 and 1, each divided by their sum, 7.016.</p>
      <p class="mute">Chapter 2, section 3, "The mechanism, as a soft lookup" and "A worked example".</p>`,
    scaling: `<p>Suppose the components of a query and a key are independent, each with mean 0 and variance 1. Their dot product is a sum of <i>d</i><sub>k</sub> products, each with variance 1, so the variances add:</p>
      <div class="math">Var(<i>q</i> · <i>k</i>) = <i>d</i><sub>k</sub></div>
      <p>With <i>d</i><sub>k</sub> = 64, as in the original paper, the scores have a standard deviation of 8, and commonly differ by 16 or more. A softmax turns a difference of 16 into a ratio of about 9 million. One position gets essentially all the weight, and the slopes of the softmax are nearly 0. The model can no longer adjust where it looks.</p>
      <p>Dividing by the square root puts the variance back to 1, whatever the key size:</p>
      <div class="math">Var( <i>q</i> · <i>k</i> / √<i>d</i><sub>k</sub> ) = 1</div>
      <p class="mute">Chapter 2, section 3, "Why the scores are divided by the square root of the key size".</p>`,
  },
});
