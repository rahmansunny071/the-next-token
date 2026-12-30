// Post-training by copying, the tenth story: which matrices and blocks get an adapter, and what happens to the memory of training.
// Every number is from chapter 4, section 3, from "Which matrices" to "The one case where the activations do shrink", with QLoRA.
PLAY.add('copying-10-adapters', `
# Where the adapters go, and what they save | card: Adapters and memory
source: ch04_post_training.md, section 3 "Parameter-efficient tuning: LoRA"

topic: Which matrices
> picture | adapt-matrices
~ list | @chosen
Guide: LoRA is applied to a chosen list of matrices. Each one on the list gets an adapter of its own, and the others stay frozen without one.
~ two | @query
Guide: The LoRA paper chose the query and value matrices of every block. At rank 8, that is 0.29 million numbers in GPT-2 small.
~ every | @Every
Guide: Every matrix, at rank 16, is 2.65 million: 2.1% of the model. That is common now, and usually better.
door: derivation | count-matrices
math: To see the count for each matrix, press Show the math.
topic: Which blocks
> picture | adapt-blocks
~ all | @blocks
Guide: The list can also leave blocks out. An adapter in every block is the default.
~ top | @top
Guide: Adapters in the top blocks only save memory and time. That fits a change close to the output, such as a format or a style.
~ skill | @skill
Guide: It does not fit a new skill, because the lower blocks then cannot change how the input is read.
door: derivation | count-blocks
math: To see the count for the top quarter, press Show the math.
topic: What a frozen weight still needs
> picture | adapt-bytes
~ four | @trained
Guide: A trained weight takes 16 bytes: the weight itself, its gradient, and the two averages of Adam.
~ frozen | @frozen
= A frozen weight is never updated. Which of the four does it still need? | All four | The weight and its gradient | Only the weight
~ one | @weight
Guide: Only the weight itself, because the forward pass multiplies by it. That leaves 4 bytes.
~ coarse | @precision
Guide: And a number needs high precision only if it is updated. Updates are tiny, and a coarse number would lose them. A frozen weight can be coarse, so 2 bytes are enough.
door: derivation | lost-update
math: To see an update that is lost, press Show the math.
topic: The memory of a run
> picture | adapt-memory
~ full | @all
Guide: With all weights trained, GPT-2 small holds 2.0 gigabytes for its weights, gradients and averages.
~ lora | @LoRA
Guide: With LoRA, the frozen model takes 0.25 and the adapter 0.04. Together that is 0.29, barely more than running the model.
door: derivation | memory
math: To see the count, press Show the math.
topic: What LoRA does not shrink
> picture | adapt-through
~ down | @backward
Guide: The values kept for the backward pass stay almost the same. To reach an adapter in block 1, the gradient has to travel down from the loss, through every block.
~ road | @road
Guide: The frozen weights are the road that it travels on. They are used, and they are not updated.
~ two | @layer
Guide: At each layer there are two gradients: one for the weights, and one to hand down to the layer below. Freezing removes only the first.
door: derivation | two-gradients
math: To see the two gradients, press Show the math.
topic: The one case where they do shrink
> picture | adapt-early
~ stop | @blocks
Guide: Put adapters only in blocks 10, 11 and 12. The gradient passes those three, and stops. Nothing below needs one.
~ kept | @forward
Guide: Blocks 1 to 9 still run in the forward pass, but their values are not kept. About three quarters of that memory goes away.
topic: One step further: QLoRA
> picture | adapt-qlora
~ four | @frozen
Guide: QLoRA stores the frozen model at 4 bits a weight. Each weight can take only 16 different values, but it never has to absorb an update.
~ drop | @takes
Guide: The frozen part of GPT-2 small takes only about 0.06 gigabytes now, and not 0.25. The adapter stays at 16 bits and learns as before.
~ cost | @cost
Guide: The cost: the forward pass is a little slower, and the frozen model slightly less accurate.
~ recap | @frozen
say aloud: The weights are frozen. Why is the backward pass still long? || The gradient has to travel through them, down to the lowest adapter.
~ open
leaves open: The run is over. What do you do with the adapter?
topic: Place the adapters yourself
> picture | adapt-yourself
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    'count-matrices': `<table><tr><th>Matrix of GPT-2 small</th><th>Its shape</th><th><i>A</i>, rank 16</th><th><i>B</i>, rank 16</th><th><i>A</i> and <i>B</i></th></tr>
      <tr><td><i>W<sup>Q</sup></i>, <i>W<sup>K</sup></i>, <i>W<sup>V</sup></i>, <i>W<sup>O</sup></i></td><td>768 × 768</td><td>12,288</td><td>12,288</td><td>24,576 each</td></tr><tr><td><i>W</i><sub>1</sub></td><td>768 × 3,072</td><td>12,288</td><td>49,152</td><td>61,440</td></tr><tr><td><i>W</i><sub>2</sub></td><td>3,072 × 768</td><td>49,152</td><td>12,288</td><td>61,440</td></tr></table>
      <div class="math">one block = 4 × 24,576 + 2 × 61,440 = 221,184</div><div class="math">221,184 × 12 blocks = 2.65 million, 2.1% of 124.4 million</div><div class="math">query and value, rank 8: 2 × 12,288 × 12 blocks = 0.29 million, 0.24%</div>
      <p>For Qwen3-4B, rank 16 on every matrix is 917,504 × 36 blocks = 33.0 million, 0.82%. The wider the model, the smaller the adapter is beside it.</p>
      <p class="mute">Chapter 4, section 3, "Which matrices".</p>`,
    'count-blocks': `<table><tr><th>Rank 16 on every matrix</th><th>GPT-2 small, blocks 10 to 12 of 12</th><th>Qwen3-4B, blocks 28 to 36 of 36</th></tr>
      <tr><td>Trainable parameters</td><td>221,184 × 3 = 0.66 million, down from 2.65 million</td><td>917,504 × 9 = 8.3 million, down from 33.0 million</td></tr><tr><td>Blocks the backward pass travels through</td><td>3 of 12</td><td>9 of 36</td></tr></table>
      <p class="mute">Chapter 4, section 3, "Which blocks".</p>`,
    'lost-update': `<p>Take a weight of 1.0 and an update of 0.001. In the 2-byte format used for large models, the nearest values to 1.0 are 0.008 apart, so 1.0 + 0.001 rounds straight back to 1.0. In the 4-byte format they are about 0.0000001 apart, and the update is recorded.</p>
      <table><tr><th>Where</th><th>Is the weight updated?</th><th>Bytes per weight</th></tr><tr><td>Pretraining, or full SFT</td><td>yes</td><td>4</td></tr><tr><td>LoRA: the frozen model</td><td>no</td><td>2</td></tr><tr><td>LoRA: the adapter</td><td>yes</td><td>4</td></tr><tr><td>QLoRA: the frozen model</td><td>no</td><td>half a byte</td></tr></table>
      <p class="mute">Chapter 4, section 3, "What it does to the memory budget".</p>`,
    memory: `<table><tr><th></th><th>GPT-2 small</th><th>Qwen3-4B</th></tr>
      <tr><td>All weights trained</td><td>124.4 million × 16 = 2.0 GB</td><td>4.02 billion × 16 = 64 GB</td></tr><tr><td>LoRA: the frozen model</td><td>124.4 million × 2 = 0.25 GB</td><td>4.02 billion × 2 = 8.0 GB</td></tr><tr><td>LoRA: the adapter, rank 16 on every matrix</td><td>2.65 million × 16 = 0.04 GB</td><td>33.0 million × 16 = 0.53 GB</td></tr><tr><td><b>LoRA, total</b></td><td><b>0.29 GB</b></td><td><b>8.6 GB</b></td></tr></table>
      <p class="mute">Chapter 4, section 3, "What it does to the memory budget".</p>`,
    'two-gradients': `<p>One adapted layer:</p><div class="math"><i>h</i> = <i>x W</i><sub>0</sub> + <span class="frac"><span><i>α</i></span><span><i>r</i></span></span> (<i>x A</i>) <i>B</i></div>
      <p>The backward pass arrives with the gradient of the loss with respect to <i>h</i>. From it come two things. The gradient with respect to the weights is skipped for <i>W</i><sub>0</sub>, and computed for <i>A</i> and <i>B</i>. The gradient with respect to the input <i>x</i> is found by multiplying by <i>W</i><sub>0</sub>, transposed, plus a small term from <i>A</i> and <i>B</i>. The layers below are waiting for it.</p>
      <table><tr><th>Item, GPT-2 small</th><th>All weights trained</th><th>LoRA at rank 16</th></tr><tr><td>Weight gradients</td><td>124.4 million numbers</td><td>2.65 million numbers</td></tr><tr><td>AdamW's two averages</td><td>2 × 124.4 million</td><td>2 × 2.65 million</td></tr><tr><td>Activations kept</td><td>all 12 blocks</td><td>all 12 blocks, nearly unchanged</td></tr></table>
      <p class="mute">Chapter 4, section 3, "What it does to the memory budget".</p>`,
  },
});
