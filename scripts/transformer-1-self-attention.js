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
door: formula | blend
math: To see the blend as a formula, press Show the math.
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
door: formula | three
math: To see the three products, press Show the math.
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
door: derivation | dots
door: derivation | scaling
math: To see why the square root is there, press Show the math.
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
door: derivation | weights
math: To see every number of this blend, press Show the math.
topic: Every position at once
> picture | all-rows
~ fill | @same
~ row | @row
Guide: Every position does this at the same time. The result is a square of weights, with one row for each query. Each row sums to 1.
~ learn | @training
Guide: Training adjusts the three matrices until the right positions find each other.
door: formula | attention
math: To see all of attention in one line, press Show the math.
~ it | @answer
say aloud: What do the query, the key and the value each say? || The query says what a position is looking for. The key says what it can be found by. The value is what it hands over.
~ ahead
leaves open: In this square, "The" also looks at "cat", which comes after it. May a model that predicts the next token do that?
topic: Turn the query yourself
> picture | query-yourself
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    weights: `<p>The softmax raises <i>e</i> to each score, and divides by the sum:</p>
      <div class="math"><i>A<sub>j</sub></i> = <i>e</i><sup><i>S<sub>j</sub></i></sup> / Σ <i>e</i><sup><i>S</i></sup></div>
      <p>For the scores 0.5, 0.5, 1.0 and 0.0 that is 1.649, 1.649, 2.718 and 1. Their sum is 7.016, so the weights are 0.235, 0.235, 0.387 and 0.143.</p>
      <div class="math">0.235 (1, 0) + 0.235 (0, 1) + 0.387 (1, 1) + 0.143 (0, 0) = (0.622, 0.622)</div>
      <p class="mute">Chapter 2, section 3, "A worked example".</p>`,
    dots: `<p>The query is <i>q</i> = (1, 1, 0, 0). Multiply it number by number with each key, add up, and divide by √4 = 2.</p>
      <table><tr><th>Position</th><th>Key</th><th><i>q</i> · <i>k</i></th><th>Divided by 2</th></tr>
      <tr><td>1</td><td>(1, 0, 0, 0)</td><td>1</td><td>0.5</td></tr>
      <tr><td>2</td><td>(0, 1, 0, 0)</td><td>1</td><td>0.5</td></tr>
      <tr><td>3</td><td>(1, 1, 0, 0)</td><td>2</td><td>1.0</td></tr>
      <tr><td>4</td><td>(0, 0, 0, 0)</td><td>0</td><td>0.0</td></tr></table>
      <p class="mute">Chapter 2, section 3, "A worked example".</p>`,
    three: `<p>Multiply the token's vector <i>x<sub>i</sub></i> by each of the three learned matrices:</p>
      <div class="math"><i>q<sub>i</sub></i> = <i>x<sub>i</sub></i> <i>W</i><sup>Q</sup> &nbsp;&nbsp; <i>k<sub>i</sub></i> = <i>x<sub>i</sub></i> <i>W</i><sup>K</sup> &nbsp;&nbsp; <i>v<sub>i</sub></i> = <i>x<sub>i</sub></i> <i>W</i><sup>V</sup></div>
      <p class="mute">Chapter 2, section 3, "The mechanism, as a soft lookup".</p>`,
    blend: `<p>The output of position <i>i</i> is the blend of all the values <i>v<sub>j</sub></i>. <i>A<sub>ij</sub></i> is how well the query of <i>i</i> matched the key of <i>j</i>:</p>
      <div class="math">out<sub>i</sub> = Σ<sub>j</sub> <i>A<sub>ij</sub></i> <i>v<sub>j</sub></i></div>
      <p>The weights <i>A<sub>ij</sub></i> of one query are positive, and they sum to 1.</p>
      <p class="mute">Chapter 2, section 3, "The mechanism, as a soft lookup".</p>`,
    attention: `<p>Stack the token vectors as the rows of a matrix <i>X</i>. The queries, keys and values of all positions are then</p>
      <div class="math"><i>Q</i> = <i>X</i> <i>W</i><sup>Q</sup> &nbsp;&nbsp; <i>K</i> = <i>X</i> <i>W</i><sup>K</sup> &nbsp;&nbsp; <i>V</i> = <i>X</i> <i>W</i><sup>V</sup></div>
      <p>and the whole mechanism is one line:</p>
      <div class="math">Attention(<i>Q</i>, <i>K</i>, <i>V</i>) = softmax( <i>Q</i> <i>K</i><sup>⊤</sup> / √<i>d<sub>k</sub></i> ) <i>V</i></div>
      <p class="mute">Chapter 2, section 3, "The mechanism, as a soft lookup".</p>`,
    scaling: `<p>Suppose the components of a query and a key are independent, each with mean 0 and variance 1. Their dot product is a sum of <i>d</i><sub>k</sub> products, each with variance 1, so the variances add:</p>
      <div class="math">Var(<i>q</i> · <i>k</i>) = <i>d</i><sub>k</sub></div>
      <p>With <i>d</i><sub>k</sub> = 64, as in the original paper, the scores have a standard deviation of 8, and commonly differ by 16 or more. A softmax turns a difference of 16 into a ratio of about 9 million. One position gets essentially all the weight, and the slopes of the softmax are nearly 0. The model can no longer adjust where it looks.</p>
      <p>Dividing by the square root puts the variance back to 1, whatever the key size:</p>
      <div class="math">Var( <i>q</i> · <i>k</i> / √<i>d</i><sub>k</sub> ) = 1</div>
      <p class="mute">Chapter 2, section 3, "Why the scores are divided by the square root of the key size".</p>`,
  },
});
