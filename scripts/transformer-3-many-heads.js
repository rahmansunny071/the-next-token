// The transformer, the third story: why a layer asks several questions at once.
// Every number is from chapter 2, sections 4 and 10.
PLAY.add('transformer-3-many-heads', `
# Several questions at once | card: Many heads
source: ch02_transformer.md, sections 4 "Many heads" and 10 "From 2017 to current LLMs: decoder only, and the norm moves", part "The first one, with its numbers: GPT-2 small"

topic: One set of weights, one answer
> picture | one-head
~ single | @average
Guide: One attention gives a position one set of weights, and so one average of the values. That is a single answer to a single question.
~ refers | @refers
~ said | @said
Guide: But "it" in this sentence needs two things. It needs to know what it refers to, "animal", and what is being said about it, "tired".
topic: What one head does badly
> picture | blur
~ half | @half
~ blend | @blur
Guide: One softmax must share. The weights sum to 1, so looking at both words gives each about half. The result is a blur, in which neither is cleanly available.
~ thing | @animal
~ state | @tired
~ same | @same
Guide: And one value matrix must serve every purpose. From "animal" you want which thing it is. From "tired" you want what state it is in. One head takes both in the same way.
door: derivation | half
math: To see the blur as a sum, press Show the math.
topic: Heads, side by side
> picture | two-heads
~ heads | @heads
~ look | @queries
~ take | @values
Guide: So the layer runs several attentions side by side, called heads. Each head has its own queries and keys, so it can look somewhere different. It has its own values, so it can take something different.
~ first | @animal
~ second | @tired
~ side | @results
Guide: One head can put all its weight on "animal", while another puts all its weight on "tired". Nothing is averaged away. The results sit side by side.
door: formula | head
math: To see one head as a formula, press Show the math.
topic: The width is divided
> picture | split-width
~ split | @12
~ whole | @whole
~ size | @64
Guide: The heads split the width of the model between them. In GPT-2 small a vector has 768 numbers, and there are 12 heads. Every head reads the whole vector, and makes its queries, keys and values 64 numbers long.
~ join | @side
~ mix | @mixes
Guide: What the heads return is laid side by side, 768 numbers again. A last matrix mixes that into one vector.
= Do 12 heads need more weights than one head of the full width? | more | the same | fewer
~ count | @same
Guide: They need the same. Many heads do not add weights, they share them out among separate questions.
~ price | @price
Guide: That has a price. Each question is asked with a smaller vector, and so with a cruder notion of what is relevant.
door: formula | split
door: derivation | samecount
math: To see why the count stays the same, press Show the math.
topic: What heads turn out to ask
> picture | head-kinds
~ kind | 0 | @previous
~ kind | 1 | @verb
~ kind | 2 | @animal
Guide: When trained models are examined, their heads ask very different questions. One always looks at the previous token. In another, a verb finds its object. In another, "it" finds "animal".
~ kind | 3 | @earlier
Guide: One finds an earlier occurrence of the same context, and looks at what followed it. After "Harry Pot", it looks at "ter".
~ kind | 4 | @evenly
~ kind | 5 | @parks
Guide: One spreads its weight almost evenly, and gathers a rough summary of the topic. And one parks its weight on a token that carries little, because it has nothing to contribute here.
topic: Three cautions
> picture | cautions
~ random | @random
~ emerge | @emerges
Guide: Nobody assigns these roles. All heads are built the same way, and start from random weights. What each one does emerges from training, and differs from one model to the next.
~ messy | @clean
Guide: Many heads are not clean. A head often does several things, or something with no tidy description.
~ remove | @removed
Guide: And heads are partly redundant. After training, a large share of them can be removed with little loss in quality.
~ again | @answer
say aloud: Why several heads, and not one? || One head has one set of weights, so it averages what it looks at into a blur. Several heads can look at different places, and take different things.
~ order
leaves open: Every head compares what the tokens contain. Would it notice if the words changed places?
topic: Point the heads yourself
> picture | heads-yourself
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    split: `<p>With <i>h</i> heads, each one works with vectors of this length:</p>
      <div class="math"><i>d<sub>k</sub></i> = <i>d</i><sub>model</sub> / <i>h</i> = 768 / 12 = 64</div>
      <p>The results are laid side by side, and the output matrix <i>W</i><sup>O</sup> mixes them:</p>
      <div class="math">MHA(<i>X</i>) = Concat(head<sub>1</sub>, …, head<sub>h</sub>) <i>W</i><sup>O</sup></div>
      <p class="mute">Chapter 2, section 4, "How it is built", and section 10.</p>`,
    head: `<p>Head <i>i</i> runs attention with three matrices of its own:</p>
      <div class="math">head<sub>i</sub> = Attention(<i>X</i> <i>W</i><sub>i</sub><sup>Q</sup>, <i>X</i> <i>W</i><sub>i</sub><sup>K</sup>, <i>X</i> <i>W</i><sub>i</sub><sup>V</sup>)</div>
      <p class="mute">Chapter 2, section 4, "How it is built".</p>`,
    half: `<p>A head returns one weighted average of the values <i>v</i>. When it looks at both words, each gets about half:</p>
      <div class="math">out ≈ ½ <i>v</i><sub>animal</sub> + ½ <i>v</i><sub>tired</sub></div>
      <p>Both values come from the same matrix <i>W</i><sup>V</sup>.</p>
      <p class="mute">Chapter 2, section 4, "What one head cannot do".</p>`,
    samecount: `<p>A head has three matrices, for its queries, keys and values. Each takes a vector of <i>d</i><sub>model</sub> numbers and returns one of <i>d</i><sub>k</sub> numbers. For all <i>h</i> heads that is</p>
      <div class="math">3 × <i>h</i> × <i>d</i><sub>model</sub> × <i>d</i><sub>k</sub></div>
      <p>The heads split the width, so <i>d</i><sub>k</sub> = <i>d</i><sub>model</sub> / <i>h</i>, and the <i>h</i> cancels:</p>
      <div class="math">3 × <i>h</i> × <i>d</i><sub>model</sub> × <i>d</i><sub>model</sub> / <i>h</i> = 3 × <i>d</i><sub>model</sub><sup>2</sup></div>
      <p>The output matrix adds one more <i>d</i><sub>model</sub><sup>2</sup>, so the total is 4 × <i>d</i><sub>model</sub><sup>2</sup>, however many heads there are.</p>
      <p class="mute">Chapter 2, section 4, "Does this cost more parameters than one big head?"</p>`,
  },
});
