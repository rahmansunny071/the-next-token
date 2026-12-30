// The transformer, the second story: what a position may not look at.
// Every line is from chapter 2, section 3, part "Masks"; the four scores are the worked example's.
PLAY.add('transformer-2-masks', `
# What a token may not see | card: Masks
source: ch02_transformer.md, section 3 "Self-attention", parts "A worked example" and "Masks"

topic: No looking ahead
> picture | look-ahead
~ guess | @next
~ peek | @not
Guide: A model is trained to predict the next token from the tokens up to this one. So it must not see that next token.
~ every | @every
Guide: But attention, so far, lets every position look at every other one.
~ causal | @causal
Guide: The causal mask forbids it. A position may look at itself and at what came before, and at nothing that comes after.
topic: The square of allowed positions
> picture | causal-grid
~ rows | @row
~ columns | @column
Guide: Here is the causal mask as a square. Each row is one position, and each column is a position it may or may not look at.
~ fill | @first
Guide: The first position sees only itself. The second sees the first and itself. The last one sees them all.
~ one | @weight
Guide: The first position has a single weight, and that weight is 1. So its output is exactly its own value.
door: formula | allowed
math: To see the rule behind this square, press Show the math.
topic: Mask the scores
> picture | mask-row
~ forbid | @scores
~ infinity | @infinity
Guide: The mask is applied to the scores, before the softmax. The score of every forbidden position is set to minus infinity.
~ softmax | @softmax
~ sum | @sum
Guide: The softmax gives those positions a weight of exactly zero, and the remaining weights still sum to 1.
door: formula | infinity
math: To see what the softmax does with minus infinity, press Show the math.
topic: After the softmax is too late
> picture | mask-late
~ softmax
= What if we let the softmax run first, and then set the forbidden weights to zero? | the row still sums to 1 | the row sums to less than 1
~ zero | @no
~ sum | @1
Guide: Then the row no longer sums to 1. The order matters: mask the scores, before the softmax.
door: derivation | late
math: To see the missing share, press Show the math.
topic: Padding
> picture | padding
~ stack | @stacking
Guide: There is a second mask. A GPU processes many sentences at once, by stacking them into one block of numbers, with one row per sentence.
~ fill | @filled
~ nothing | @nothing
Guide: Every row of the block must be the same length, and real sentences are not. So the shorter ones are filled out with a dummy token, called padding. It carries no meaning, and nothing should attend to it.
~ grid | @padding
~ both | @together
Guide: The padding mask forbids it. Both masks can be used together: a position is allowed only if both allow it.
door: formula | both
math: To see both rules together, press Show the math.
~ again | @answer
say aloud: Why is the mask applied before the softmax? || So that the forbidden positions get a weight of exactly zero, and the remaining weights still sum to 1.
~ several
leaves open: Every position now has one set of weights. Is one set enough for a token that needs several things at once?
topic: Mask it yourself
> picture | mask-yourself
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    both: `<p>With both masks, position <i>i</i> may look at position <i>j</i> only if</p>
      <div class="math"><i>j</i> ≤ <i>i</i> &nbsp; and &nbsp; <i>j</i> is not padding</div>
      <p>Every other score is set to −∞ before the softmax.</p>
      <p class="mute">Chapter 2, section 3, "Masks".</p>`,
    late: `<p>The softmax makes all the weights of a row sum to 1:</p>
      <div class="math"><i>A</i><sub>i1</sub> + <i>A</i><sub>i2</sub> + … + <i>A<sub>in</sub></i> = 1</div>
      <p>Setting some of them to zero afterwards takes their share away, so what is left is</p>
      <div class="math">1 − (the weights that were removed)</div>
      <p class="mute">Chapter 2, section 3, "Masks".</p>`,
    allowed: `<p>Under the causal mask, position <i>i</i> may look at position <i>j</i> only if</p>
      <div class="math"><i>j</i> ≤ <i>i</i></div>
      <p>For the first position only <i>j</i> = 1 is left. Its single weight is 1, so its output is its own value.</p>
      <p class="mute">Chapter 2, section 3, "Masks".</p>`,
    infinity: `<p>The score of every forbidden position is set to −∞ before the softmax. Since</p>
      <div class="math"><i>e</i><sup>−∞</sup> = 0</div>
      <p>those positions add nothing to the sum that the softmax divides by. They get a weight of exactly zero, and the remaining weights still sum to 1.</p>
      <p class="mute">Chapter 2, section 3, "Masks".</p>`,
  },
});
