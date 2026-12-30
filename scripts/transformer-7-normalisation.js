// The transformer, the seventh story: what keeps the size of the vector in check.
// Every number is from chapter 2, sections 7, 8, 10 and 11.
PLAY.add('transformer-7-normalisation', `
# Keeping the numbers in range | card: Normalisation
source: ch02_transformer.md, sections 7 "Residual connections: what makes depth possible", 8 "Normalisation: keeping the numbers in range", 10 "From 2017 to current LLMs: decoder only, and the norm moves" and 11 "From LayerNorm to RMSNorm"

topic: The vector grows
> picture | stream-grows
~ deposits | @bank
Guide: Every part adds to the token's vector, and none takes anything away. It is a bank account that only ever receives deposits.
~ measured | @36
~ size | @comes
Guide: Measure it on a stack of 36 small layers. The vector goes in with size 1, and comes out with size 4.5.
door: formula | deposits
math: To see the sum that keeps growing, press Show the math.
topic: Attention stops blending
> picture | sharp-softmax
~ product | @key
~ larger | @4.5
Guide: A score is a query times a key. If both are 4.5 times larger, the score is about 20 times larger.
~ scores | @scores
~ blend | @0.67
Guide: Say the scores of three tokens are 2, 1 and 0. The softmax gives the weights 0.67, 0.24 and 0.09. That is a blend of three tokens.
~ sharpen | @multiply
Guide: Now multiply the scores by 20. The first token gets all the weight. The head copies one token, and training cannot adjust it.
door: derivation | sharp
math: To see both softmaxes, press Show the math.
topic: A detector fires when it should not
> picture | loud-detector
~ parts | @two
~ quiet | @minus
Guide: Take the detector that needs two things to be present. Each scores 1, and the bias is minus 1.5. One alone gives minus 0.5, so it stays silent.
~ loud | @4.5
~ fires | @fires
Guide: With the vector 4.5 times larger, one alone gives 3, and the detector fires. The bias was set for a size that no longer holds.
~ meaning | @meaning
Guide: Nothing about the meaning of the vector changed. Only its size did.
door: derivation | loud
math: To see both sums, press Show the math.
topic: A volume control
> picture | layer-norm
~ volume | @volume
Guide: The fix is normalisation: a volume control in front of every part. It measures the actual vector each time, and rescales it.
~ vector | @take
Guide: GPT-2 uses LayerNorm. It works on each token's vector on its own. Take a vector of four numbers: 2, 4, 6 and 8.
~ centre | @subtract
~ divide | @divide
Guide: Their mean is 5. Subtract it from each number. Then divide by their spread, 2.236.
= Multiply every number by 5 before the norm. What comes out? | numbers 5 times larger | the same numbers
~ same | @same
Guide: The same numbers. LayerNorm keeps the pattern of a vector, and throws away its overall size.
door: formula | layernorm
math: To see the formula of LayerNorm, press Show the math.
topic: Where the norm goes
> picture | norm-place
~ post | @after
~ blocked | @gradient
Guide: The model of 2017 put the norm after each addition, on the stream itself. So the gradient has to pass through a norm at every addition.
~ pre | @front
~ clean | @additions
Guide: GPT-2 put it in front of each part, on the branch. The part reads a normalised copy, and the stream is touched by nothing but additions.
~ deep | @depth
Guide: Models built this way train at great depth. Every current LLM does it.
door: formula | place
math: To see the two places, as formulas, press Show the math.
topic: One norm at the end
> picture | final-norm
~ grown | @uncontrolled
~ last | @final
Guide: But then the stream itself is never normalised, and what leaves the last layer has an uncontrolled size. So one final norm comes after it, just before the scores.
door: formula | last
math: To see the last step, press Show the math.
~ again | @answer
say aloud: What is the norm for? || It fixes the size of the vector before each part reads it. So both parts keep behaving the same way at every depth.
~ next
leaves open: Every part has now been told on its own. How do they work as one model?
topic: Turn the volume yourself
> picture | norm-yourself
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    last: `<p>The scores are made from the normalised vectors of the last layer, <i>X<sub>L</sub></i>, and the embedding table <i>E</i>:</p>
      <div class="math">scores = LN<sub>final</sub>(<i>X<sub>L</sub></i>) <i>E</i><sup>⊤</sup></div>
      <p class="mute">Chapter 2, section 10, "The equations".</p>`,
    place: `<p>After the addition, on the stream, as in 2017:</p>
      <div class="math"><i>x</i><sub>l+1</sub> = LN( <i>x<sub>l</sub></i> + <i>F</i>(<i>x<sub>l</sub></i>) )</div>
      <p>In front of the part, on the branch, as in GPT-2:</p>
      <div class="math"><i>x</i><sub>l+1</sub> = <i>x<sub>l</sub></i> + <i>F</i>( LN(<i>x<sub>l</sub></i>) )</div>
      <p class="mute">Chapter 2, section 8, "Where the norm goes: the original choice", and section 10, "Post-norm and pre-norm side by side".</p>`,
    loud: `<p>One thing alone scores 1, and the bias is −1.5:</p>
      <div class="math">1 − 1.5 = −0.5, &nbsp; so it stays silent</div>
      <p>With the vector 4.5 times larger, the score grows and the bias does not:</p>
      <div class="math">4.5 − 1.5 = 3, &nbsp; so it fires</div>
      <p class="mute">Chapter 2, section 7, "What it does not fix".</p>`,
    sharp: `<p>A score is a product, so both factors count:</p>
      <div class="math">4.5 × 4.5 ≈ 20</div>
      <table><tr><th>Scores</th><th>Weights after the softmax</th></tr>
      <tr><td>(2, 1, 0)</td><td>(0.67, 0.24, 0.09)</td></tr>
      <tr><td>(40, 20, 0)</td><td>(1.00, 0.00, 0.00)</td></tr></table>
      <p class="mute">Chapter 2, section 7, "What it does not fix".</p>`,
    deposits: `<p>The vector at the top is the one at the bottom, plus everything that was added on the way:</p>
      <div class="math"><i>x<sub>L</sub></i> = <i>x</i><sub>0</sub> + <i>F</i><sub>1</sub>(<i>x</i><sub>0</sub>) + <i>F</i><sub>2</sub>(<i>x</i><sub>1</sub>) + … + <i>F<sub>L</sub></i>(<i>x</i><sub>L−1</sub>)</div>
      <p>In the measured stack of 36 layers, its size goes from 1 to 4.5.</p>
      <p class="mute">Chapter 2, section 7.</p>`,
    layernorm: `<p>For one token's vector <i>x</i>, take the mean μ and the variance σ<sup>2</sup> of its numbers. Then</p>
      <div class="math">LN(<i>x</i>) = γ · (<i>x</i> − μ) / √(σ<sup>2</sup> + ε) + β</div>
      <p>γ and β are learned: a scale and a shift for each number. ε is a small constant that prevents division by zero.</p>
      <p>For (2, 4, 6, 8), with γ = 1 and β = 0: the mean is 5, the deviations are (−3, −1, 1, 3), and their squares average to 5, so σ = 2.236. The result is (−1.342, −0.447, 0.447, 1.342).</p>
      <p class="mute">Chapter 2, section 8, "LayerNorm: across the features of one token"</p>`,
  },
});
