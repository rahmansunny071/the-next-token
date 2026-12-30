// Inference, the thirteenth story: temperature, top-k, top-p and the draw. Chapter 7, section 8.
PLAY.add('infer-13-sampling', `
# What reaches the draw | card: Temperature, top-k and top-p
source: ch07_inference.md, section 8 "Sampling"

topic: Temperature
> picture | sa-heat
~ bars | @has
Guide: The model has given its next token four choices: 64%, 24%, 9% and 3%.
~ cold | @low
Guide: Before the draw, these can be reshaped. A low temperature makes the top token stronger: at one half, it has 87%.
~ hot | @high
Guide: A high temperature makes them more alike: at two, the top token has 46%, and the last one gets 10%.
~ order | @order
Guide: The order never changes. Only the distances do.
~ zero | @zero
Guide: Temperature zero means to take the top token, every time.
door: formula | temperature
math: To see how temperature enters the formula, press Show the math.
topic: The long tail
> picture | sa-tail
~ many | @vocabulary
Guide: A real vocabulary has tens of thousands of tokens that are each almost impossible. Together, they are not.
~ once | @once
Guide: Draw from that tail once in a long answer, and the text goes wrong from there.
topic: Top-k
> picture | sa-topk
~ keep | @the
Guide: Top-k keeps the k most probable tokens, and the others get exactly zero.
~ grow | @share
Guide: With two kept, their share grows until it is everything again: 73% and 27%.
~ fixed | @fixed
Guide: But k is fixed. After: The capital of France is, there is one sensible token. After: My favourite food is, there are hundreds.
door: formula | topk
math: To see the share worked out, press Show the math.
topic: Top-p
> picture | sa-topp
~ add | @It
Guide: Top-p adapts. It goes down the list, and adds up the probabilities.
~ stop | @keeps
Guide: It keeps a token as long as the ones before it add up to less than, say, 90%.
~ three | @Our
= Our tokens have 64%, 24%, 9% and 3%. How many are kept? | Two | Three
~ kept | @Three
Guide: Three. Before the third there is 88%, which is still less. The fourth is dropped.
door: calculator | topp
math: To see what comes before each token, press Show the math.
topic: The draw
> picture | sa-draw
~ line | @the
Guide: One of the kept tokens is now picked, at random, in proportion to its probability.
~ pick | @second
Guide: With top-k and two tokens, a random number of 0.80 picks the second.
~ again | @differently
Guide: So the same prompt can continue differently each time. Top-k and top-p only decide who may take part.
topic: The order matters
> picture | sa-order
~ first | @is
Guide: The order is fixed: temperature first, then top-k, then top-p, then the draw.
~ two | @Take
Guide: Take a top-p of 80%. At temperature one, two tokens are kept.
~ hot | @third
Guide: At temperature two the list is flatter, and a third one gets in.
~ use | @code
Guide: For code, the temperature is usually low, up to 0.3. For conversation it is about 0.7, and for stories about 1.
~ recap | @Why
say aloud: Why can top-p be better than top-k? || The number of tokens it keeps adapts: one or two when the model is sure, and many when it is not.
~ open
leaves open: Always taking the top token looks safe. Is it?
door: calculator | order
math: To see both temperatures side by side, press Show the math.
topic: Set the sampler yourself
> picture | sa-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    temperature: `<p>The scores <i>z</i> are divided by the temperature <i>T</i> before the softmax:</p>
      <div class="math"><i>p<sub>i</sub></i> = <span class="frac"><span><i>e</i><sup><i>z<sub>i</sub></i> / <i>T</i></sup></span><span>Σ<sub><i>j</i></sub> <i>e</i><sup><i>z<sub>j</sub></i> / <i>T</i></sup></span></span></div>
      <p>For the scores (2, 1, 0, −1):</p>
      <table><tr><th>Temperature</th><th>Probabilities</th></tr><tr><td>0.5</td><td>0.87, 0.12, 0.02, 0.00</td></tr><tr><td>1</td><td>0.64, 0.24, 0.09, 0.03</td></tr><tr><td>2</td><td>0.46, 0.28, 0.17, 0.10</td></tr></table>
      <p class="mute">Chapter 7, section 8, "Temperature".</p>`,
    topk: `<p>Top-k with <i>k</i> = 2 sets the scores of the others to −∞, and applies the softmax again:</p>
      <div class="math">0.64 / (0.64 + 0.24) = 0.73</div>
      <p class="mute">Chapter 7, section 8, "Top-k and top-p".</p>`,
    topp: `<p>Keep a token if the total probability of the tokens before it is less than <i>p</i> = 0.9:</p>
      <table><tr><th>Token</th><th>Probability</th><th>Before it</th><th></th></tr><tr><td>1</td><td>0.64</td><td>0</td><td>Kept</td></tr><tr><td>2</td><td>0.24</td><td>0.64</td><td>Kept</td></tr><tr><td>3</td><td>0.09</td><td>0.88</td><td>Kept</td></tr><tr><td>4</td><td>0.03</td><td>0.97</td><td>Dropped</td></tr></table>
      <p>After that the three have 67%, 24% and 9%.</p>
      <p class="mute">Chapter 7, section 8, "Top-k and top-p".</p>`,
    order: `<p>With <i>p</i> = 0.8:</p>
      <table><tr><th>Temperature</th><th>Probabilities</th><th>Kept</th></tr><tr><td>1</td><td>0.64, 0.24, 0.09, 0.03</td><td>Two tokens</td></tr><tr><td>2</td><td>0.46, 0.28, 0.17, 0.10</td><td>Three tokens</td></tr></table>
      <p class="mute">Chapter 7, section 8, "Order of operations".</p>`,
  },
});
