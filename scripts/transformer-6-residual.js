// The transformer, the sixth story: why each part adds to the vector and does not replace it.
// Every number is from chapter 2, sections 7 and 10.
PLAY.add('transformer-6-residual', `
# A path around every part | card: Residual connections
source: ch02_transformer.md, sections 7 "Residual connections: what makes depth possible" and 10 "From 2017 to current LLMs: decoder only, and the norm moves", part "The first one, with its numbers: GPT-2 small"

topic: Deeper networks were worse
> picture | deeper-worse
~ stack | @stack
Guide: A model is a stack of layers. More layers can represent more, so a deeper network should never be worse.
~ worse | @higher
Guide: In 2015 the opposite was seen in image networks. A plain network with 56 layers had a higher training error than one with 20.
~ copy | @unchanged
Guide: The extra layers had an easy way to do no harm: pass along what they were given, unchanged. They did not manage even that.
topic: "Do nothing" is hard
> picture | do-nothing
~ apart | @apart
~ build | @builds
Guide: Think of a layer as a machine that takes a message apart, and builds a new one from the pieces.
= To do nothing, what must this machine build? | nothing at all | exactly the same message
~ same | @exactly
Guide: It must build exactly the same message, for every message it could ever be given. That is a precise piece of work.
~ garble | @random
Guide: Training begins with small random weights. So a plain layer garbles the message a little, and many layers garble it a lot.
door: formula | plain
math: To see what doing nothing asks of a layer, press Show the math.
topic: Learn the change
> picture | learn-change
~ change | @difference
~ around | @back
Guide: The fix is to ask the layer for something else. Do not ask for the result. Ask for the difference between the result and the input, and add the input back.
~ copies | @one
~ skip | @around
Guide: One copy of the input goes through. Another copy goes around, straight to the addition, untouched. This is the skip connection.
~ zero | @zero
Guide: Now doing nothing is easy. The difference is zero, and small weights give zero.
door: formula | change
math: To see the one plus sign that does it, press Show the math.
topic: Going up, a stream
> picture | residual-stream
~ parts | @both
Guide: The transformer has this path around both parts of a layer, attention and the feed-forward network. GPT-2 small has 12 layers, with two additions in each.
~ up | @up
~ name | @stream
Guide: So a token's vector travels up, and every part adds to it. Nothing is replaced. This is called the residual stream.
~ sum | @plus
Guide: The final vector is the original embedding, plus the sum of everything every layer added.
door: derivation | stream
math: To see the whole sum, press Show the math.
topic: Coming down, the gradient
> picture | gradient-around
~ plain | @plain
Guide: Training sends a gradient the other way, from the loss back to every layer. In a plain stack each layer multiplies it, and it can fade.
~ floor | @around
Guide: With the additions there is a path around every part, and nothing on that path makes the gradient smaller. The bottom layer receives it undiminished.
door: derivation | paths
math: To see every path the gradient can take, press Show the math.
topic: Measured on 36 layers
> picture | measured-stack
~ setup | @36
Guide: You can measure this. Take a stack of 36 small layers, and compare the gradient at the first layer with the gradient at the last.
~ without | @billionths
Guide: In the plain stack, the first layer gets four billionths of what the last one gets. It would effectively never learn.
~ with | @3.0
Guide: With the path around, it gets 3.0 times as much as the last. The two are of the same order.
door: derivation | measured
math: To see both measurements, press Show the math.
~ again | @answer
say aloud: What does adding the input back do? || Going up, the input passes through unchanged. Coming down, the gradient does.
~ next
leaves open: Every layer adds something, and no layer takes anything away. What happens to the size of the vector?
topic: Send a message through yourself
> picture | stack-yourself
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    measured: `<p>A stack of 36 layers, measured both ways:</p>
      <table><tr><th>Stack</th><th>Gradient at layer 1 ÷ gradient at layer 36</th></tr>
      <tr><td>Plain: <i>x</i><sub>l+1</sub> = <i>F</i>(<i>x<sub>l</sub></i>)</td><td>0.000000004</td></tr>
      <tr><td>With the path around: <i>x</i><sub>l+1</sub> = <i>x<sub>l</sub></i> + <i>F</i>(<i>x<sub>l</sub></i>)</td><td>3.0</td></tr></table>
      <p>Even a mild factor fades when it is multiplied 36 times:</p>
      <div class="math">0.9<sup>36</sup> ≈ 0.02</div>
      <p class="mute">Chapter 2, section 7, "Second way to see it: the backward pass".</p>`,
    stream: `<p>Write out what a few additions compute:</p>
      <div class="math"><i>x</i><sub>1</sub> = <i>x</i><sub>0</sub> + <i>F</i><sub>1</sub>(<i>x</i><sub>0</sub>)</div>
      <div class="math"><i>x</i><sub>2</sub> = <i>x</i><sub>1</sub> + <i>F</i><sub>2</sub>(<i>x</i><sub>1</sub>) = <i>x</i><sub>0</sub> + <i>F</i><sub>1</sub>(<i>x</i><sub>0</sub>) + <i>F</i><sub>2</sub>(<i>x</i><sub>1</sub>)</div>
      <div class="math"><i>x<sub>L</sub></i> = <i>x</i><sub>0</sub> + <i>F</i><sub>1</sub>(<i>x</i><sub>0</sub>) + <i>F</i><sub>2</sub>(<i>x</i><sub>1</sub>) + … + <i>F<sub>L</sub></i>(<i>x</i><sub>L−1</sub>)</div>
      <p class="mute">Chapter 2, section 7, "First way to see it: the forward pass, as a stream".</p>`,
    change: `<p>Say the ideal output is <i>H</i>(<i>x</i>). The layer computes only the difference, and the input is added back:</p>
      <div class="math"><i>y</i> = <i>x</i> + <i>F</i>(<i>x</i>), &nbsp; so <i>F</i>(<i>x</i>) = <i>H</i>(<i>x</i>) − <i>x</i></div>
      <p>To do nothing it needs <i>F</i>(<i>x</i>) = 0.</p>
      <p class="mute">Chapter 2, section 7, "The fix: learn the change, not the result".</p>`,
    plain: `<p>A plain layer replaces its input <i>x<sub>l</sub></i> with what it computes:</p>
      <div class="math"><i>x</i><sub>l+1</sub> = <i>F</i>(<i>x<sub>l</sub></i>)</div>
      <p>To do nothing it needs <i>F</i>(<i>x</i>) = <i>x</i>, for every <i>x</i>.</p>
      <p class="mute">Chapter 2, section 7.</p>`,
    paths: `<p>Write <i>x</i><sub>l+1</sub> = <i>x</i><sub>l</sub> + <i>F</i>(<i>x</i><sub>l</sub>). How much the output changes with the input is then</p>
      <div class="math"><i>I</i> + ∂<i>F</i> / ∂<i>x</i><sub>l</sub></div>
      <p><i>I</i> means: pass the gradient back exactly as it arrived. For two layers, with <i>J</i><sub>1</sub> and <i>J</i><sub>2</sub> for the two changes, multiply out:</p>
      <div class="math">(<i>I</i> + <i>J</i><sub>2</sub>)(<i>I</i> + <i>J</i><sub>1</sub>) = <i>I</i> + <i>J</i><sub>1</sub> + <i>J</i><sub>2</sub> + <i>J</i><sub>2</sub> · <i>J</i><sub>1</sub></div>
      <p>Each term is a path the gradient can take: around both layers, through the first only, through the second only, or through both. A plain network has only the last one. The path around everything contributes exactly <i>I</i>.</p>
      <p>This fixes a gradient that vanishes, not one that explodes: the other paths are added on top.</p>
      <p class="mute">Chapter 2, section 7, "Second way to see it: the backward pass"</p>`,
  },
});
