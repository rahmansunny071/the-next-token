// How anything learns, the fourth story: what many layers do to the error, and the fixes.
// Every number is from chapter 0, sections 6 and 7.
PLAY.add('learning-4-many-layers', `
# Many layers, and the fixes | card: Many layers, and the fixes
source: ch00_preliminaries.md, sections 6 "Vanishing and exploding gradients" and 7 "The fixes, as a map forward" · ch03_pretraining.md, section 3 "One training step", for clipping

topic: One factor per layer
> picture | tower
~ walk | @back
Guide: In a deep network, the error walks back through every layer, and every layer multiplies it by a factor.
~ parts
~ weights | @weights
~ slope | @slope
Guide: Each factor has two parts: the layer's weights, and the slope of its activation function.
~ close
~ one | @multiplied
Guide: So the error at the first layer is the error at the top, multiplied by one factor per layer.
door: formula | product
math: To see the whole product, press Show the math.
topic: A little below 1, a little above
> picture | factors
~ spread | @below
Guide: Multiplying many numbers together is unforgiving. If the typical factor is a little below 1, the product shrinks with depth. If it is a little above 1, it grows.
~ factor | 0.9
~ value | 10 | 0.35 | @0.35
~ value | 50 | 0.005 | @0.005
~ value | 100 | 0.00003 | @100
Guide: At 0.9 per layer, the product is 0.35 after 10 layers and 0.005 after 50 layers. After 100 layers it is almost zero.
~ factor | 1.5
= Now the factor is 1.5 per layer. After 10 layers, the product is... | still close to 1 | far above 1
~ value | 10 | 58 | @58
~ value | 50 | 6 × 10⁸ | @grows
~ value | 100 | 4 × 10¹⁷ | @enormous
Guide: After 10 layers, the product is 58. It grows with every layer, and it becomes enormous.
~ factor | 1.0
~ value | 10 | 1
~ value | 50 | 1
~ value | 100 | 1
Guide: Only a factor of exactly 1 survives depth, and nothing in a plain network holds it there.
door: derivation | powers
math: To see more factors, and more layers, press Show the math.
topic: Vanishing
> picture | vanish
~ shrink | @shrinks
~ move | @barely
~ random | @random
~ name | @vanishing
Guide: When the product shrinks, the early layers receive a gradient that is almost zero. Their weights barely move, so they stay close to their random starting values. This is the vanishing gradient problem.
~ sigmoid
~ quarter | @0.25
~ million | @millionfold
Guide: Sigmoid makes it nearly certain. Its slope is never more than 0.25, so even with ideal weights each layer multiplies the error by at most a quarter. Ten sigmoid layers reduce the signal a millionfold.
door: derivation | quarter
math: To see ten quarters multiplied together, press Show the math.
topic: Exploding
> picture | explode
~ grow | @grows
~ throw | @throws
~ name | @exploding
Guide: When the product grows, gradients become enormous. One update throws the weights far across the landscape, and the loss jumps. This is the exploding gradient problem.
~ curve
Guide: It tends to show up suddenly, as a spike in a loss curve that had been falling smoothly.
> picture | factors
~ both
Guide: The two problems are one problem. A product of many factors does not stay near 1 unless something keeps it there.
door: derivation | growing
math: To see how fast it grows, press Show the math.
topic: The fixes
> picture | fixes
~ init | @weights
Guide: Each fix takes hold of one part of the product. Initialisation controls the weights at the start. The aim is for a layer's output to have the same spread as its input.
~ slope | @slope
Guide: Activations control the slope. ReLU and its relatives have a slope of 1 where they are active, in place of sigmoid's 0.25 at best.
~ residual | @path
Guide: Residual connections add a path that skips the product. The gradient gets a route back to every earlier layer that passes through no weights and no activation at all.
~ norm | @rescales
Guide: Normalisation keeps the scale steady during training. It rescales the values flowing through the network to a fixed size at every layer.
~ clip | @length
Guide: Gradient clipping is the emergency brake for explosions. If the gradient's overall length exceeds a threshold, the whole gradient is scaled down to that threshold. The direction is kept.
~ warm | @starts
Guide: Warm-up starts with a small learning rate and raises it over the first steps. That avoids large updates while the network is still far from any sensible state.
door: derivation | spread
door: derivation | skip
door: formula | clip
math: To see the math of these fixes, press Show the math.
topic: All of them at once
> picture | twelve
~ layers | @12
~ residual | @residual
~ norm | @normalisation
~ bend | @activation
Guide: GPT-2 small is 12 layers deep. Every one of them has two residual connections, two normalisation layers and an activation of the ReLU family. Models of this kind are trained with clipping and warm-up.
> picture | fixes
> all
~ brake | @answer:clipping
say aloud: Which of the fixes does nothing for vanishing gradients? || Gradient clipping. It only caps the size of the step.
> picture | cat-in
~ numbers | @numbers
~ ask | @text
leaves open: A network works on numbers. How does text become numbers?
topic: Sort the fixes
> picture | sort
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    clip: `<p>Gradient clipping. The length of the whole gradient <i>g</i>, over all weights at once, is</p>
      <div class="math">‖<i>g</i>‖ = √( Σ<sub>i</sub> <i>g<sub>i</sub></i><sup>2</sup> )</div>
      <p>If it exceeds a limit <i>c</i>, the whole gradient is multiplied by</p>
      <div class="math"><i>c</i> / ‖<i>g</i>‖</div>
      <p>All the numbers are scaled alike, so the direction is kept.</p>
      <p class="mute">Chapter 3, section 3, "Between the backward pass and the update: gradient clipping".</p>`,
    growing: `<p>At a factor of 1.5 per layer:</p>
      <table><tr><th>Layers</th><th>The product</th></tr>
      <tr><td>10</td><td>58</td></tr>
      <tr><td>50</td><td>6 × 10<sup>8</sup></td></tr>
      <tr><td>100</td><td>4 × 10<sup>17</sup></td></tr></table>
      <p>One update moves a weight by the learning rate times its gradient. So when the gradient is enormous, the update is too.</p>
      <p class="mute">Chapter 0, sections 4 and 6.</p>`,
    quarter: `<p>The slope of sigmoid is never more than 0.25. Over 10 layers, with ideal weights:</p>
      <div class="math">0.25 × 0.25 × … × 0.25 ≈ 10<sup>−6</sup>, &nbsp; with 10 factors</div>
      <p>That is a millionth of the signal.</p>
      <p class="mute">Chapter 0, section 6, "Vanishing".</p>`,
    powers: `<p>A factor used once per layer, over <i>L</i> layers, gives</p>
      <div class="math">factor<sup><i>L</i></sup></div>
      <table><tr><th>Factor per layer</th><th>After 10 layers</th><th>After 50 layers</th><th>After 100 layers</th></tr>
      <tr><td>0.25</td><td>10<sup>−6</sup></td><td>10<sup>−30</sup></td><td>10<sup>−60</sup></td></tr>
      <tr><td>0.9</td><td>0.35</td><td>0.005</td><td>0.00003</td></tr>
      <tr><td>1.0</td><td>1</td><td>1</td><td>1</td></tr>
      <tr><td>1.5</td><td>58</td><td>6 × 10<sup>8</sup></td><td>4 × 10<sup>17</sup></td></tr></table>
      <p class="mute">Chapter 0, section 6.</p>`,
    product: `<p>The error at the first layer, with <i>δ</i> for the error and <i>f</i>′ for the slope of the activation:</p>
      <div class="math"><i>δ</i><sub>1</sub> = ( <i>W</i><sub>2</sub><sup>⊤</sup> ⋯ ( <i>W<sub>L</sub></i><sup>⊤</sup> <i>δ<sub>L</sub></i> ⊙ <i>f</i>′(<i>z</i><sub><i>L</i>−1</sub>) ) ⋯ ) ⊙ <i>f</i>′(<i>z</i><sub>1</sub>)</div>
      <p>Every layer brings one weight matrix and one slope.</p>
      <p class="mute">Chapter 0, section 6, "A product of one factor per layer".</p>`,
    spread: `<p>Initialisation. With <i>n</i><sub>in</sub> inputs and each weight drawn with variance <i>σ</i><sup>2</sup>, the sum of <i>n</i><sub>in</sub> terms has variance <i>n</i><sub>in</sub> <i>σ</i><sup>2</sup> times that of the input. The spread is preserved when</p>
      <div class="math"><i>σ</i><sup>2</sup> = 1 / <i>n</i><sub>in</sub></div>
      <p>Xavier initialisation uses a compromise that also keeps the backward signal steady:</p>
      <div class="math"><i>σ</i><sup>2</sup> = 2 / (<i>n</i><sub>in</sub> + <i>n</i><sub>out</sub>)</div>
      <p>ReLU zeroes half its inputs and so halves the variance. He initialisation compensates:</p>
      <div class="math"><i>σ</i><sup>2</sup> = 2 / <i>n</i><sub>in</sub></div>
      <p class="mute">Chapter 0, section 7.</p>`,
    skip: `<p>Residual connections. A layer computes <i>x</i> + <i>F</i>(<i>x</i>) in place of <i>F</i>(<i>x</i>). Its derivative is</p>
      <div class="math">1 + <i>F</i>′(<i>x</i>)</div>
      <p>and that 1 gives the gradient a route back to every earlier layer.</p>
      <p class="mute">Chapter 0, section 7.</p>`,
  },
});
