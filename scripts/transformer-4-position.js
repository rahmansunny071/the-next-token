// The transformer, the fourth story: how the model knows where each token is.
// Every number is from chapter 2, sections 5, 10 and 12.
PLAY.add('transformer-4-position', `
# Where is each token? | card: Position
source: ch02_transformer.md, sections 5 "Position: attention cannot tell order", 10 "From 2017 to current LLMs: decoder only, and the norm moves", part "The first one, with its numbers: GPT-2 small", and 12 "From added positions to RoPE"

topic: Attention cannot tell order
> picture | order-blind
~ score | @score
Guide: The score between two tokens depends only on what they contain. Nothing in it says which came first.
~ shuffle | @shuffle
~ blend | @same
Guide: Shuffle the tokens, and each one gets the same blend as before, just moved to its new place.
~ same | @man
Guide: To attention, "dog bites man" and "man bites dog" are the same three words in a bag. The model has to be told where each token is.
topic: A row for every position
> picture | position-table
~ table | @second
~ rows | @position
Guide: GPT-2 small has a second table for this. The first table has a row for every token. This one has a row for every position, 1,024 of them.
~ add | @added
Guide: The row for the position is added to the row for the token, before the first layer. So "cat" in one place starts as a different vector from "cat" in another.
~ learned | @learned
Guide: Its rows are learned in training, like those of the first table.
topic: What the table cannot do
> picture | table-end
= What if a text is longer than 1,024 tokens? | the table adds a row | there is no row for it
~ end | @no
Guide: There is no row for the next position. The limit is hard.
~ mixed | @mixed
Guide: There is another drawback. The position is mixed into the content once, at the bottom.
~ token | @57
~ back | @wants
Guide: And the row says "this is token 57". What attention usually wants is how far back the other token is.
topic: Later models turn an arrow
> picture | rope-turn
~ later | @later
~ gpt | @gpt-2
Guide: Later models, such as Qwen3, use RoPE instead. GPT-2 small does not. RoPE adds nothing to the token's vector.
~ arrows | @arrows
~ angle | @angle
Guide: Picture a query and a key as two arrows. Their dot product depends on their lengths, and on the angle between them.
~ turn | @turns
Guide: Just before the dot product, RoPE turns each arrow by its position. At position 0 it is not turned. At position 1 it is turned once, and at position 2 twice.
topic: Same distance, same score
> picture | rope-cases
~ first | @query
~ dot | @opposite
Guide: Say each turn is 90 degrees. The query is at position 1, and the key is at position 3. The arrows point in opposite directions, and their dot product is minus 1.
~ move | @five
~ still | @still
Guide: Now move both of them five positions along. Both arrows have changed, and the dot product is still minus 1.
~ far | @far
Guide: So the score depends on how far apart the two tokens are, and not on where they sit.
door: derivation | offset
topic: A row of clocks
> picture | rope-clocks
~ pairs | @pairs
~ run | @speed
Guide: A real query has more than two numbers. RoPE splits them into pairs, and each pair is its own arrow, turning at its own speed. Think of a row of clocks.
~ fast | @first
~ slow | @slowest
Guide: The first pair tells neighbouring tokens apart. The slowest tell apart positions thousands of tokens away.
door: formula | clocks
topic: In every layer
> picture | rope-layers
~ layers | @every
Guide: The turn happens in every attention layer, and not once at the bottom. So the distance is freshly available at every depth.
~ values | @values
Guide: The values are never turned. Position decides where a token looks, and not what it reads.
~ formula | @learned
Guide: And nothing here is learned. The angles come from the position and a fixed formula.
~ again | @answer
say aloud: Why does attention have to be told where each token is? || A score depends only on what the two tokens contain. Nothing in it says which came first.
~ next
leaves open: Attention can now find the right tokens and blend what they hold. But a blend cannot decide anything. What does?
topic: Move the tokens yourself
> picture | position-yourself
> play
`, {
  doors: {
    offset: `<p>Turn the query by <i>m</i>θ and the key by <i>n</i>θ, where <i>m</i> and <i>n</i> are their positions and θ is a fixed angle for one position.</p>
      <p>Now turn both of them back by <i>m</i>θ. Two arrows turned by the same amount keep their lengths and the angle between them, so their dot product does not change. The query is back where it started, and the key is left with a turn of (<i>n</i> − <i>m</i>)θ:</p>
      <div class="math"><i>R</i><sup>(m)</sup><i>q</i> · <i>R</i><sup>(n)</sup><i>k</i> = <i>q</i> · <i>R</i><sup>(n − m)</sup><i>k</i></div>
      <p>Only the distance <i>n</i> − <i>m</i> is left.</p>
      <p class="mute">Chapter 2, section 12, "The idea: turn by position, then take the dot product"</p>`,
    clocks: `<p>A query of <i>d</i><sub>k</sub> numbers is split into <i>d</i><sub>k</sub> / 2 pairs. Pair <i>i</i> turns by this angle for each position:</p>
      <div class="math">θ<sub>i</sub> = 10000<sup>−2i / d<sub>k</sub></sup></div>
      <p>The first pair has <i>i</i> = 0, so it turns one full radian per position. Every later pair turns more slowly. The score is the sum over the pairs, and each pair depends only on the distance, so the whole score does.</p>
      <p class="mute">Chapter 2, section 12, "From two numbers to a real head"</p>`,
  },
});
