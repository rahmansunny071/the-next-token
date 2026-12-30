// Pretraining, the thirteenth story: what 16 bits can hold, and the one place where they are not enough.
// Every number is from chapter 3, section 8, "Precision".
PLAY.add('pretraining-13-precision', `
# How many bits does a number need? | card: Precision
source: ch03_pretraining.md, section 8 "Precision"

topic: What a number is made of
> picture | float-bits
~ parts | @sign
Guide: A floating-point number stores a sign, an exponent and a fraction, like scientific notation.
~ range | @range
Guide: The exponent bits set the range: how large and how small a number can be.
~ precision | @precision
Guide: The fraction bits set the precision: how finely numbers of a given size can be told apart.
topic: Everyone wants 16 bits
> picture | half-the-bits
~ half | @Halving
Guide: Halving the bits from 32 to 16 halves the memory, and the bytes moved.
~ fast | @twice
Guide: And accelerators multiply 16-bit matrices about twice as fast.
topic: Two ways to spend 16 bits
> picture | two-formats
~ fp16 | @fp16
Guide: The format fp16 keeps precision, and gives up range. The largest number it can hold is 65,504.
~ zero | @Gradients
Guide: Gradients in a deep network are routinely too small for it, so they round to zero. Then learning silently stops in parts of the model, unless the loss is scaled up before the backward pass.
~ bf16 | @bf16
Guide: The format bf16 keeps the full range of 32 bits, and gives up precision. It is the default for training large models on current hardware.
~ gaps | @price
Guide: The price: after 1.000, the next number it has is 1.008. There is nothing in between.
door: calculator | formats
math: To see the formats side by side, and how the loss is scaled, press Show the math.
topic: The update that vanishes
> picture | lost-update
~ add | @1.0
Guide: Now update a weight. The weight is 1.0, and the update is 0.001.
= In bf16, what is the new weight? | 1.0 | a little more than 1.0
~ vanish | @1.0
Guide: It is 1.0. The update is less than half the gap, so it rounds back.
~ stuck | @model
Guide: Every update is small compared with its weight. So a model whose weights live in bf16 simply stops learning.
topic: Keep a master copy
> picture | master-copy
~ master | @mixed
Guide: The answer is mixed precision. Keep a master copy of the weights in 32 bits.
~ cast | @cast
Guide: For each step, cast the weights down to bf16, and do the forward and backward passes there, where the speed is.
~ apply | @apply
Guide: Then apply the update to the master copy, where an update of 0.001 is thousands of gaps wide.
door: calculator | gaps
math: To see the gaps next to the update, press Show the math.
topic: Only an updated number needs high precision
> picture | used-or-updated
~ used | @Using
Guide: Using a weight in a multiplication needs about three significant digits, and 16 bits give that. Updating a weight needs far more, because the update is tiny beside the weight.
~ rule | @4
Guide: So a weight that is being trained is kept at 4 bytes. A weight that is only used can be kept at 2 bytes, or fewer.
~ why | @run
Guide: This is why a model takes 2 bytes a parameter to run, and many more to train.
~ recap | @answer
say aloud: Why keep a master copy of the weights in 32 bits? || An update is tiny beside its weight. In bf16 it rounds away.
~ next
leaves open: One device can hold only so much. What if the training state does not fit on it?
topic: Update a weight yourself
> picture | update-a-weight
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    formats: `<table><tr><th>Format</th><th>Bits</th><th>Exponent bits</th><th>Fraction bits</th><th>Largest value</th><th>Gap near 1</th></tr><tr><td>fp32</td><td>32</td><td>8</td><td>23</td><td>about 3 × 10<sup>38</sup></td><td>1.2 × 10<sup>−7</sup></td></tr><tr><td>fp16</td><td>16</td><td>5</td><td>10</td><td>65,504</td><td>0.001</td></tr><tr><td>bf16</td><td>16</td><td>8</td><td>7</td><td>about 3 × 10<sup>38</sup></td><td>0.008</td></tr></table>
      <p>One more bit is the sign.</p>
      <p><b>Loss scaling, for fp16.</b> A gradient of 10<sup>−9</sup> is stored as 0. Multiply the loss by 65,536, and that gradient becomes 6.6 × 10<sup>−5</sup>, which fp16 can hold. After the backward pass it is divided by 65,536 again, in a wider format, and the true 10<sup>−9</sup> is recovered.</p>
      <p class="mute">Chapter 3, section 8, "What a float is".</p>`,
    gaps: `<p>Near a weight of 1.0, an update of 0.001 is compared with the gap between neighbouring numbers:</p>
      <table><tr><th>Format</th><th>Gap near 1</th><th>The update of 0.001</th></tr><tr><td>bf16</td><td>0.008</td><td>rounds back to 1.0</td></tr><tr><td>fp32</td><td>1.2 × 10<sup>−7</sup></td><td>is thousands of gaps wide, and is kept</td></tr></table>
      <p>In bf16 the numbers 1.000, 1.008 and 1.016 exist, so 1.003 is stored as 1.000, and 1.005 as 1.008.</p>
      <p class="mute">Chapter 3, section 8, "The one thing that breaks, and mixed precision".</p>`,
  },
});
