// Pretraining, the sixth story: everything a training step has to hold at once.
// Every number is from chapter 3, section 3, "What the step costs in memory" to "Gradient accumulation".
PLAY.add('pretraining-6-memory', `
# What does a training step hold in memory? | card: What a training step holds in memory
source: ch03_pretraining.md, section 3 "One training step"

topic: Four numbers for every weight
> picture | four-numbers
~ weight | @weight
~ averages | @Adam's
~ gradient | @gradient
Guide: For every weight, training holds the weight itself, Adam's two averages, and the gradient.
~ bytes | @4
Guide: Each of them takes 4 bytes, so that is 16 bytes per weight, before a single activation.
~ total | @2.0
Guide: For the 124 million weights of GPT-2 small that is 2.0 gigabytes. Running the model needs only 0.25.
door: derivation | state
math: To see the training state counted, press Show the math.
topic: The scores for every position
> picture | score-sheet
~ sheet | @score
Guide: The model's output is one score for every entry of the vocabulary, at every position.
~ size | @206
Guide: For one sequence of 1,024 tokens that is 206 megabytes, nearly as large as the whole model's weights.
~ why | @768
Guide: The vocabulary is the reason: 50,257 numbers per position, where the others have 768 or 3,072.
door: derivation | logits
math: To see the scores counted, press Show the math.
topic: What every block keeps
> picture | kept-blocks
~ keep | @kept
Guide: The backward pass needs what each block computed, so all of it is kept.
~ block | @14
Guide: One block of GPT-2 small keeps at least 14 megabytes for one sequence. All 12 blocks keep about 170.
~ running | @running
Guide: When the model is only running there is no backward pass, so one copy is overwritten on the way up.
door: derivation | blocks
math: To see one block counted, press Show the math.
topic: Now a batch of 32
> picture | grow-the-batch
~ one | @2.4
Guide: With one sequence, the step holds 2.4 gigabytes, and most of it is the training state.
= With a batch of 32, what grows? | the training state | the scores and the activations | everything
~ many | @scores
Guide: Only the scores and the activations grow. The training state scales with the model, and they scale with the data.
~ sum | @14
Guide: So the step now holds 14 gigabytes.
door: calculator | batch
math: To see each part at both batches, press Show the math.
topic: Compute it again, or keep it
> picture | recompute
~ inputs | @input
Guide: What if the step does not fit? Activation checkpointing keeps only the input of each block, and throws away what is inside.
~ again | @recomputed
Guide: On the way back, a block's inside is recomputed from its saved input, just when it is needed.
~ price | @third
Guide: That is about one third more compute, in exchange for most of the activation memory.
door: derivation | checkpointing
math: To see how much memory is left, press Show the math.
topic: A big batch in small parts
> picture | micro-batches
~ parts | @8
Guide: The first thing to try is another one. If a batch of 64 sequences does not fit, run 8 micro-batches of 8.
~ add | @add
Guide: After each one, do not update, and do not zero the gradients. They add up in place.
~ update | @one
Guide: Then take one optimiser step. The result is mathematically the same step as with the big batch. It only takes longer.
~ recap | @answer
say aloud: Why does training a model need so much more memory than running it? || It also holds a gradient and two averages for every weight, and it keeps the activations of every block for the backward pass.
~ next
leaves open: Weight decay was one way to hold back overfitting. What else can a training step do about it?
topic: Fill the memory yourself
> picture | memory-yourself
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    state: `<table><tr><th>What</th><th>Bytes per parameter</th><th>When it is in memory</th></tr>
      <tr><td>The weight, full precision</td><td>4</td><td>The whole run</td></tr>
      <tr><td>Adam's <i>m</i></td><td>4</td><td>The whole run</td></tr><tr><td>Adam's <i>v</i></td><td>4</td><td>The whole run</td></tr>
      <tr><td>The gradient</td><td>4</td><td>From the backward pass until the update has used it</td></tr>
      <tr><td><b>Total</b></td><td><b>16</b></td><td>Before a single activation</td></tr></table>
      <p>For GPT-2 small:</p>
      <div class="math">124 million × 16 bytes = 2.0 GB</div>
      <p>The weights alone, stored at 16 bits for inference, are 124 million × 2 bytes = 0.25 GB.</p>
      <p class="mute">Chapter 3, section 3, "What the step costs in memory".</p>`,
    logits: `<p>The scores are the logits. For one sequence they are <i>n</i> × <i>V</i> numbers, at 4 bytes each:</p>
      <div class="math">1,024 × 50,257 × 4 bytes = 206 MB</div>
      <p class="mute">Chapter 3, section 3, "Worked on a small, plain decoder".</p>`,
    blocks: `<p>One block, one sequence, at 2 bytes a number:</p>
      <table><tr><th>Tensor</th><th>Shape</th><th>Size</th></tr>
      <tr><td>The residual stream</td><td>1,024 × 768</td><td>1.6 MB</td></tr>
      <tr><td>The feed-forward network before its activation</td><td>1,024 × 3,072</td><td>6.3 MB</td></tr>
      <tr><td>The feed-forward network after its activation</td><td>1,024 × 3,072</td><td>6.3 MB</td></tr>
      <tr><td><b>One block, at least</b></td><td></td><td><b>14 MB</b></td></tr></table>
      <p>Over 12 blocks that is about 170 MB. It is "at least" because attention keeps tensors of its own.</p>
      <p class="mute">Chapter 3, section 3, "Worked on a small, plain decoder".</p>`,
    batch: `<table><tr><th>What</th><th>One sequence</th><th>Batch of 32</th><th>Grows with the batch?</th></tr>
      <tr><td>Training state</td><td>2.0 GB</td><td>2.0 GB</td><td>No</td></tr><tr><td>Logits</td><td>0.2 GB</td><td>6.6 GB</td><td>Yes</td></tr>
      <tr><td>Block activations</td><td>0.17 GB</td><td>5.4 GB</td><td>Yes</td></tr><tr><td><b>Total</b></td><td><b>2.4 GB</b></td><td><b>14 GB</b></td><td></td></tr></table>
      <p>For Qwen3-4B with one sequence of 8,192 tokens, the training state is 64 GB, the logits are 5.0 GB, and the block activations are about 20 GB.</p>
      <p class="mute">Chapter 3, section 3, "Worked on a small, plain decoder" and "The same count for Qwen3-4B".</p>`,
    checkpointing: `<p>For one sequence in GPT-2 small, the 170 MB of block activations drops to</p>
      <div class="math">12 saved inputs × 1.6 MB = about 19 MB</div>
      <p>plus one block's internals, 14 MB, at a time.</p>
      <p>Each block's forward pass runs twice instead of once. A step is about three forward passes of work, so one extra is about one third more compute.</p>
      <p class="mute">Chapter 3, section 3, "When the step does not fit in memory".</p>`,
  },
});
