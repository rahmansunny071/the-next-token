// Post-training by copying, the ninth story: the two thin matrices of LoRA, how they start, their scale, and what they amend.
// Every number is from chapter 4, section 3, from "Step 4: how LoRA stores the change" to "What kind of thing LoRA is".
PLAY.add('copying-9-lora', `
# LoRA: two thin matrices beside a frozen one | card: LoRA
source: ch04_post_training.md, section 3 "Parameter-efficient tuning: LoRA"

topic: The two thin matrices
> picture | lora-scale
~ frozen | @query
Guide: Keep the query matrix of GPT-2 small frozen, and choose a rank of 8.
~ first | @first
Guide: The first thin matrix holds 8 patterns to check the input for, one in each column. The second holds 8 vectors to add to the output, one in each row.
~ count | @numbers
Guide: Each has 6,144 numbers. Together they are 2.1% of the frozen matrix, and they are everything that trains. The pair is called an adapter.
door: formula | the-adapter
door: derivation | adapter-count
math: To see the adapter as a formula, and the count, press Show the math.
topic: The way of an input through the layer
> picture | lora-way
~ main | @token's
Guide: A token's vector goes through the frozen matrix, as before.
~ side | @beside
Guide: And beside it, through the adapter. The first thin matrix makes 8 numbers: how strongly the input matches each pattern.
~ add | @second
Guide: The second makes the vector to add from those 8 numbers. Added to the output of the frozen matrix, that is the result of the layer.
door: formula | the-layer
math: To see what the layer computes, press Show the math.
topic: How do the two start?
> picture | lora-start
~ ask | @thin
= How should the two thin matrices start? | Both at zero | Both random | One random, the other zero
~ zero | @zeros
Guide: One random, the other all zeros. Then the change is zero at the start, and the model computes exactly what the pretrained model computes.
~ away | @moves
Guide: Training starts from a model that already works, and moves away from it a little at a time.
topic: Why not both at zero?
> picture | lora-both-zero
~ product | @adapter
Guide: Let the adapter be one number times another. How far does the product move when you nudge the second one?
~ three | @first
Guide: If the first is 3, a nudge of 0.1 moves the product by 0.3. If the first is 0, the product does not move at all.
~ wait | @zero
Guide: So with both at zero, neither has a gradient. Each is waiting for the other, and nothing ever moves.
~ noise | @random
Guide: And with both random, every adapted layer adds noise from the first forward pass, and the first steps are spent undoing the damage.
door: derivation | starts
math: To see the nudges, and the three ways to start, press Show the math.
topic: A scale for the push
> picture | lora-alpha
~ sum | @rank
Guide: A higher rank adds up more pairs of a pattern and a vector. If each adds 0.1, then rank 8 pushes with 0.8, and rank 64 with 6.4.
~ hard | @harder
Guide: So a higher rank would push 8 times harder, as if the learning rate had been raised 8 times.
~ divide | @divide
Guide: So divide by the rank. Now the rank changes only how many patterns there are, and not how hard they push. One fixed number then sets the strength.
door: formula | alpha
door: derivation | alpha-table
math: To see the scale, press Show the math.
topic: An amendment, and not a new part
> picture | lora-role
~ parts | @Attention
Guide: Attention organises information. The feed-forward network processes it. LoRA has no role of its own: it takes on the role of the matrix it is attached to.
~ query | @query
Guide: On the query and key matrices, it changes what a token searches for, and what it can be found by.
~ value | @value
Guide: On the value and output matrices, it changes what gets moved once a match is made.
~ ffn | @feed-forward
Guide: On the feed-forward matrices, it changes which patterns trigger, and what they write.
topic: What it can teach
> picture | lora-teach
~ adds | @adds
Guide: LoRA adds, and does not replace: every pattern that pretraining learned still triggers. And it can be taken off again.
~ rewire | @re-wires
Guide: It re-wires features that the model has. That suits a format, a tone or a habit. For a large body of new facts, the rank must go up, or all the weights must be trained.
~ same | @SFT
Guide: SFT with LoRA is one run, with the same conversations, the same mask and the same loss. Only the update goes to the adapter.
~ recap | @start
say aloud: Why does one of the two matrices start at zero? || So that the change is zero at first, and the run starts from the model that already works.
~ open
leaves open: A block has several matrices. Which of them get an adapter?
topic: Choose the start yourself
> picture | lora-yourself
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    'the-adapter': `<div class="math">Δ<i>W</i> = <span class="frac"><span><i>α</i></span><span><i>r</i></span></span> <i>A B</i></div>
      <p><i>A</i> has <i>d</i><sub>in</sub> rows and <i>r</i> columns: the <i>r</i> patterns to check the input for. <i>B</i> has <i>r</i> rows and <i>d</i><sub>out</sub> columns: the <i>r</i> vectors to add to the output. The product <i>A B</i> is never stored during training.</p>
      <p class="mute">Chapter 4, section 3, "Step 4: how LoRA stores the change".</p>`,
    'adapter-count': `<table><tr><th>Matrix</th><th>Shape</th><th>GPT-2 small's query matrix, <i>r</i> = 8</th><th>Qwen3-4B's query matrix, <i>r</i> = 8</th></tr>
      <tr><td><i>W</i><sub>0</sub>, frozen</td><td><i>d</i><sub>in</sub> × <i>d</i><sub>out</sub></td><td>768 × 768 = 589,824</td><td>2,560 × 4,096 = 10,485,760</td></tr><tr><td><i>A</i></td><td><i>d</i><sub>in</sub> × <i>r</i></td><td>768 × 8 = 6,144</td><td>2,560 × 8 = 20,480</td></tr><tr><td><i>B</i></td><td><i>r</i> × <i>d</i><sub>out</sub></td><td>8 × 768 = 6,144</td><td>8 × 4,096 = 32,768</td></tr><tr><td><b>The adapter</b></td><td></td><td><b>12,288</b></td><td><b>53,248</b></td></tr><tr><td>Share of <i>W</i><sub>0</sub></td><td></td><td>2.1%</td><td>0.5%</td></tr></table>
      <p class="mute">Chapter 4, section 3, "Step 4: how LoRA stores the change".</p>`,
    'the-layer': `<div class="math"><i>x W</i><sub>0</sub> + <span class="frac"><span><i>α</i></span><span><i>r</i></span></span> (<i>x A</i>) <i>B</i></div>
      <p><i>x</i> has <i>d</i><sub>in</sub> numbers, <i>x A</i> has <i>r</i> numbers, and multiplying by <i>B</i> turns those into <i>d</i><sub>out</sub> numbers.</p>
      <p>The LoRA paper and PyTorch write a token's vector as a column, with the matrix on its left. Every shape is then turned on its side, and the product reads <i>B A</i>. In both ways of writing, <i>A</i> is next to the input, and <i>B</i> is the one that starts at zero.</p>
      <p class="mute">Chapter 4, section 3, "Step 4: how LoRA stores the change".</p>`,
    starts: `<table><tr><th><i>a</i></th><th><i>b</i> before</th><th><i>b</i> after</th><th>Product before</th><th>Product after</th><th>The product moved by</th></tr>
      <tr><td>3</td><td>0</td><td>0.1</td><td>0</td><td>0.3</td><td>0.3</td></tr><tr><td>3</td><td>2</td><td>2.1</td><td>6</td><td>6.3</td><td>0.3</td></tr><tr><td>0</td><td>2</td><td>2.1</td><td>0</td><td>0</td><td>0</td></tr></table>
      <p>So the gradient of <i>b</i> is proportional to <i>a</i>, and the gradient of <i>a</i> is proportional to <i>b</i>.</p>
      <table><tr><th>Start</th><th>The change at step 0</th><th>Gradient of <i>a</i></th><th>Gradient of <i>b</i></th></tr><tr><td><i>a</i> random, <i>b</i> random</td><td>random</td><td>not zero</td><td>not zero</td></tr><tr><td><i>a</i> = 0, <i>b</i> = 0</td><td>zero</td><td>zero</td><td>zero</td></tr><tr><td><b><i>a</i> random, <i>b</i> = 0</b></td><td><b>zero</b></td><td>zero at first</td><td><b>not zero</b></td></tr></table>
      <p>In the last row <i>b</i> moves on the first step. Once <i>b</i> is no longer zero, <i>a</i> gets a gradient too.</p>
      <p class="mute">Chapter 4, section 3, "How A and B start, and why".</p>`,
    alpha: `<div class="math">scale = <span class="frac"><span><i>α</i></span><span><i>r</i></span></span></div>
      <p><i>α</i> is chosen once. In practice it is set to <i>r</i> or 2<i>r</i> and then left alone. It acts like a second learning rate, so tune one of them and not both.</p>
      <p class="mute">Chapter 4, section 3, "What α is for".</p>`,
    'alpha-table': `<table><tr><th>Rank <i>r</i></th><th>Sum of the pairs</th><th>Divided by <i>r</i></th></tr>
      <tr><td>8</td><td>8 × 0.1 = 0.8</td><td>0.1</td></tr><tr><td>16</td><td>16 × 0.1 = 1.6</td><td>0.1</td></tr><tr><td>64</td><td>64 × 0.1 = 6.4</td><td>0.1</td></tr></table>
      <table><tr><th>Rank <i>r</i></th><th><i>α</i></th><th>The output is multiplied by <i>α</i> / <i>r</i></th></tr><tr><td>8</td><td>16</td><td>2</td></tr><tr><td>16</td><td>16</td><td>1</td></tr><tr><td>16</td><td>32</td><td>2</td></tr><tr><td>64</td><td>128</td><td>2</td></tr></table>
      <p>This assumes that every pair pushes the same way, which is the worst case. In a trained adapter the pairs partly cancel, so dividing by the full <i>r</i> shrinks a high-rank adapter a little too much.</p>
      <p class="mute">Chapter 4, section 3, "What α is for".</p>`,
  },
});
