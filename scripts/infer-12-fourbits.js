// Inference, the twelfth story: quantising a real model in 4 bits. Chapter 7, section 7.
PLAY.add('infer-12-fourbits', `
# Four bits, in practice | card: Per-group scales, calibration, GPTQ and AWQ
source: ch07_inference.md, section 7 "Quantisation"

topic: The middle or the tails
> picture | qp-tails
~ most | @Most
Guide: Most weights of a matrix lie close to zero. A few lie far out, near one.
~ cover | @reaches
Guide: In 4 bits there are only 15 levels. A scale that reaches the far ones has such wide steps that every ordinary weight rounds to zero.
~ clip | @covers
Guide: A scale that covers the ordinary ones keeps them, and the far ones are cut down.
~ choose | @choose
Guide: With the 255 levels of 8 bits there is room for both. With 15 you choose.
door: calculator | levels
math: To see both scales in numbers, press Show the math.
topic: A scale for each small group
> picture | qp-group
~ cut | @4-bit
Guide: So the 4-bit formats cut a row into groups of 32 or 64 weights, and give each group a scale of its own.
~ near | @neighbours
Guide: Now an outlier costs precision only among its few neighbours.
~ extra | @scales
Guide: The scales take room too. So a 4-bit weight really takes about 4.5 bits.
door: formula | half
math: To see where the half bit comes from, press Show the math.
topic: One layer at a time
> picture | qp-steps
~ measure | @quantise
Guide: To quantise a model, first measure it on the tasks that matter.
~ calib | @inputs
Guide: Then gather a few hundred inputs that look like real use. They are called calibration data.
~ layer | @layer
Guide: Go through the model one layer at a time: choose the scales, and round.
~ fix | @adjusts
Guide: GPTQ rounds the weights one at a time, and adjusts the rest to make up for the error. AWQ finds the weights that matter most, and protects them.
~ leave | @left
Guide: The embedding table, the final layer and the normalisation weights are often left at 8 or 16 bits.
~ again | @again
Guide: And then measure again.
topic: The damage is uneven
> picture | qp-uneven
~ where | @The
= The average over a benchmark hardly moves. Is the model unharmed? | Yes | Not everywhere
~ hurt | @Not
Guide: Not everywhere. Arithmetic, code and structured output need exactness, and they can get much worse.
~ task | @task
Guide: So look at each task separately, and give the worst few layers more bits.
topic: What it buys
> picture | qp-buys
~ read | @Qwen3-4B
Guide: For Qwen3-4B, one token reads 2.3 gigabytes, and no longer 8.
~ time | @milliseconds
Guide: For one token, 2.7 milliseconds become about 0.8.
~ spare | @multiplied
Guide: The weights must be multiplied back as they are used. That costs arithmetic, and decode has arithmetic to spare.
~ cache | @cache
Guide: The cache can be stored in 8 bits too. Then twice as many sequences fit.
~ recap | @Why
say aloud: Why is 4 bits riskier than 8, by more than the bits suggest? || With 15 levels you must choose between covering the outliers and keeping the ordinary weights apart. With 255 there is room for both.
~ open
leaves open: All of this was about how fast a token comes. Which token should it be?
topic: Choose the range yourself
> picture | qp-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    levels: `<p>Weights mostly between −0.1 and 0.1, with a few near 1.0, in 4 bits:</p>
      <table><tr><th>The scale covers</th><th>One step</th><th>The ordinary weights</th><th>The ones near 1.0</th></tr><tr><td>Up to 1.0</td><td>0.14</td><td>Every one rounds to 0</td><td>Kept</td></tr><tr><td>Up to 0.1</td><td>0.014</td><td>Kept</td><td>Cut down to 0.1</td></tr></table>
      <p class="mute">Chapter 7, section 7, "Outliers, and why per-channel scales matter".</p>`,
    half: `<p>A 16-bit scale and a 16-bit zero point for every 64 weights:</p>
      <div class="math">32 / 64 = 0.5 bits per weight, added to the 4</div>
      <p>The zero point is the integer that stands for the real number 0. It is for values that are not spread evenly around zero.</p>
      <p class="mute">Chapter 7, section 7, "Two refinements used in practice".</p>`,
  },
});
