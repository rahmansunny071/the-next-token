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
topic: One norm at the end
> picture | final-norm
~ grown | @uncontrolled
~ last | @final
Guide: But then the stream itself is never normalised, and what leaves the last layer has an uncontrolled size. So one final norm comes after it, just before the scores.
~ again | @answer
say aloud: What is the norm for? || It fixes the size of the vector before each part reads it. So both parts keep behaving the same way at every depth.
~ next
leaves open: Every part has now been told on its own. How do they work as one model?
topic: Turn the volume yourself
> picture | norm-yourself
> play
`, {
  doors: {
    layernorm: `<p>For one token's vector <i>x</i>, take the mean μ and the variance σ<sup>2</sup> of its numbers. Then</p>
      <div class="math">LN(<i>x</i>) = γ · (<i>x</i> − μ) / √(σ<sup>2</sup> + ε) + β</div>
      <p>γ and β are learned: a scale and a shift for each number. ε is a small constant that prevents division by zero.</p>
      <p>For (2, 4, 6, 8), with γ = 1 and β = 0: the mean is 5, the deviations are (−3, −1, 1, 3), and their squares average to 5, so σ = 2.236. The result is (−1.342, −0.447, 0.447, 1.342).</p>
      <p class="mute">Chapter 2, section 8, "LayerNorm: across the features of one token"</p>`,
  },
});
