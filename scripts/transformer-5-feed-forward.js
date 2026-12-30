// The transformer, the fifth story: the part of a layer that computes.
// Every number is from chapter 2, sections 6 and 10.
PLAY.add('transformer-5-feed-forward', `
# Something has to compute | card: The feed-forward network
source: ch02_transformer.md, sections 6 "The feed-forward network: something has to compute", 7 "Residual connections: what makes depth possible" and 10 "From 2017 to current LLMs: decoder only, and the norm moves", part "The first one, with its numbers: GPT-2 small"

topic: A blend cannot decide
> picture | ffn-blend
~ average | @average
Guide: Attention gives a weighted average of values. However cleverly the weights are chosen, the result is a blend.
~ stack | @stack
Guide: A stack of blends can move information around. It cannot decide.
~ network | @network
~ each | @separately
Guide: So in each layer, a small network follows attention. It is called the feed-forward network. It is applied to every position separately, with the same weights.
door: formula | ffn
math: To see this network as a formula, press Show the math.
topic: Wide in the middle
> picture | ffn-shape
~ was | @already
~ fetched | @fetched
Guide: It reads the token's vector after attention. That holds what the token already was, and what attention fetched for it.
~ expand | @3,072
~ bend | @activation
~ project | @second
Guide: In GPT-2 small the first matrix turns 768 numbers into 3,072, four times as many. An activation function follows. Then the second matrix brings them back to 768.
door: derivation | shapes
math: To see the shapes, step by step, press Show the math.
topic: The first matrix detects
> picture | ffn-detect
~ pattern | @pattern
~ scores | @score
Guide: Each of the 3,072 numbers in the middle belongs to a detector. A detector checks for one pattern, and its number is a score for how well the token's vector matches it.
~ relu | @relu
~ fires | @fires
Guide: The activation function ReLU keeps the score if it is positive, and makes it zero otherwise. So each detector either fires or stays silent.
door: formula | detector
math: To see the score of one detector, press Show the math.
topic: The second matrix writes
> picture | ffn-write
~ rows | @row
Guide: Each detector has a row in the second matrix, as wide as the model.
~ add | @adds
~ silent | @silent
Guide: A detector that fires adds its row to the output, multiplied by how strongly it fired. A silent detector adds nothing.
~ rules | @rules
Guide: So the layer is 3,072 rules, all of the form: if the input looks like this, add that.
door: formula | rules
math: To see the sum it writes, press Show the math.
topic: "Tower" after "Eiffel"
> picture | eiffel-tower
~ gather | @brought
Guide: Take "Tower" in "Eiffel Tower". Attention has brought "Eiffel" to it.
~ match | @match
~ bias | @bias
Guide: One detector can match the two together: this token is "Tower", and the previous token was "Eiffel". Its bias is set so that either one alone is not enough.
= Now take "Tower" without "Eiffel". Does the detector fire? | it fires | it stays silent
~ alone | @silent
Guide: It stays silent.
~ both | @both
~ write | @writes
Guide: It fires only for both. Then the second matrix writes what the pair implies.
door: derivation | either
math: To see the detector worked out in numbers, press Show the math.
topic: A curve with no dead cells
> picture | gelu-curve
~ flat | @zero
~ dead | @dead
Guide: ReLU has a weakness. For negative inputs its slope is exactly zero. A cell whose input is negative for every example gets no gradient, and can never recover. It is dead.
~ smooth | @gelu
~ small | @small
Guide: GPT-2 uses GELU in its place. It is a smooth curve that follows ReLU for large inputs, and has a small slope for negative ones. So no cell is ever completely cut off.
door: formula | gelu
math: To see the formula of this curve, press Show the math.
topic: Gather, then process
> picture | gather-process
~ between | @between
~ within | @within
Guide: So a layer has two jobs. Attention moves information between positions. The feed-forward network transforms information within each position.
~ share | @thirds
Guide: And this is where most of the weights are. Two thirds of a layer is the feed-forward network.
door: derivation | thirds
math: To see how two thirds comes out, press Show the math.
~ again | @answer
say aloud: What does each of the two do? || Attention brings the ingredients together, and the feed-forward network recognises what they add up to and writes down the consequence.
~ next
leaves open: Each of them adds its result to the token's vector. Why add to it, and not replace it?
topic: Set the detector yourself
> picture | detector-yourself
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    either: `<p>Say each of the two things scores 1, and the bias is −1.5.</p>
      <table><tr><th>What is there</th><th>Sum</th><th>After ReLU</th></tr>
      <tr><td>only one</td><td>1 − 1.5 = −0.5</td><td>0</td></tr>
      <tr><td>both</td><td>1 + 1 − 1.5 = 0.5</td><td>0.5</td></tr></table>
      <p class="mute">Chapter 2, sections 6 and 7.</p>`,
    rules: `<p>The output is the sum of the rows <i>r<sub>j</sub></i> of the second matrix, each multiplied by how strongly its detector fired, <i>a<sub>j</sub></i>:</p>
      <div class="math">FFN(<i>x</i>) = Σ<sub>j</sub> <i>a<sub>j</sub></i> <i>r<sub>j</sub></i> + <i>b</i><sub>2</sub></div>
      <p>A silent detector has <i>a<sub>j</sub></i> = 0, so its row adds nothing.</p>
      <p class="mute">Chapter 2, section 6, "Why two matrices: detect, then write".</p>`,
    detector: `<p>Detector <i>j</i> is column <i>w<sub>j</sub></i> of the first matrix, with its own bias <i>b<sub>j</sub></i>. Its score for the vector <i>x</i> is a dot product, and ReLU keeps it only if it is positive:</p>
      <div class="math"><i>a<sub>j</sub></i> = max(0, <i>x</i> · <i>w<sub>j</sub></i> + <i>b<sub>j</sub></i>)</div>
      <p class="mute">Chapter 2, section 6, "What "a direction" means".</p>`,
    shapes: `<p>An <i>a</i> × <i>b</i> matrix times a <i>b</i> × <i>c</i> matrix is <i>a</i> × <i>c</i>. For one token of GPT-2 small:</p>
      <table><tr><th>Step</th><th>Shape</th></tr>
      <tr><td>The token's vector</td><td>1 × 768</td></tr>
      <tr><td>Times the first matrix, 768 × 3,072</td><td>1 × 3,072</td></tr>
      <tr><td>The activation, number by number</td><td>1 × 3,072</td></tr>
      <tr><td>Times the second matrix, 3,072 × 768</td><td>1 × 768</td></tr></table>
      <p class="mute">Chapter 2, section 6, "Following the shapes", and section 10.</p>`,
    ffn: `<p>For one token's vector <i>x</i> after attention:</p>
      <div class="math">FFN(<i>x</i>) = ReLU(<i>x</i> <i>W</i><sub>1</sub> + <i>b</i><sub>1</sub>) <i>W</i><sub>2</sub> + <i>b</i><sub>2</sub></div>
      <div class="math">ReLU(<i>z</i>) = max(0, <i>z</i>)</div>
      <p class="mute">Chapter 2, section 6.</p>`,
    gelu: `<p>A good approximation of GELU, where σ is the sigmoid:</p>
      <div class="math">GELU(<i>z</i>) ≈ <i>z</i> · σ(1.702 <i>z</i>)</div>
      <p>It dips slightly below zero for negative inputs. ReLU is max(0, <i>z</i>).</p>
      <p class="mute">Chapter 2, section 6, "The division of labour"</p>`,
    thirds: `<p>The middle is four times as wide as the model, so the first matrix has <i>d</i><sub>model</sub> × 4<i>d</i><sub>model</sub> numbers and the second has 4<i>d</i><sub>model</sub> × <i>d</i><sub>model</sub>:</p>
      <div class="math">4<i>d</i><sub>model</sub><sup>2</sup> + 4<i>d</i><sub>model</sub><sup>2</sup> = 8<i>d</i><sub>model</sub><sup>2</sup></div>
      <p>Attention has 4<i>d</i><sub>model</sub><sup>2</sup>. So the feed-forward network holds 8 of every 12.</p>
      <p class="mute">Chapter 2, section 6, "The division of labour"</p>`,
  },
});
