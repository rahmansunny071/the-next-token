// Post-training by copying, the eleventh story: merging an adapter or keeping it apart, the steps and settings of a run, and what goes wrong.
// Every number is from chapter 4, section 3, "Merging", "Training with LoRA: the steps and the settings" and "What goes wrong with LoRA".
PLAY.add('copying-11-merge', `
# Merging an adapter, and training with one | card: Merging
source: ch04_post_training.md, section 3 "Parameter-efficient tuning: LoRA"

topic: Add it into the weights
> picture | merge-add
~ multiply | @thin
Guide: Multiply the two thin matrices once, multiply the result by the scale, and add it to the frozen matrix.
~ same | @sum
Guide: Save the sum as the new weights, and throw the adapter away. The 12,288 numbers have become part of 589,824.
~ speed | @merged
Guide: The merged model has the same shape, the same file size and the same speed as the original.
door: formula | merged
math: To see why this gives the same output, press Show the math.
topic: Or keep it as a small file
> picture | merge-files
~ full | @Ten
Guide: Ten tasks were ten full models. For a model of 4 billion weights, that is ten files of 8 gigabytes.
~ small | @adapters
Guide: With adapters, it is one model of 8 gigabytes, and ten small files of 66 megabytes. A server holds the model once, and switches adapters between requests.
~ price | @price
Guide: The price is a little extra work at each adapted layer.
door: derivation | ten-tasks
math: To see the count, press Show the math.
topic: Merge first, quantise afterwards
> picture | merge-order
~ order | @model
= You want a merged model at 4 bits. What comes first? | Merge, then round to 4 bits | Round to 4 bits, then merge
~ first | @Merge
Guide: Merge first. The change of an adapter is small. Added to weights that have already been rounded to 4 bits, much of it is rounded away.
~ room | @room
Guide: But the merge needs room for the full-precision model. A machine that trained comfortably with QLoRA may not have it.
topic: The steps of a run
> picture | merge-steps
~ freeze | @Freeze
Guide: Freeze every weight.
~ wrap | @Wrap
Guide: Wrap each chosen matrix: put it into a new layer, with one thin matrix of small random numbers and one of zeros beside it.
~ hand | @optimizer
Guide: Give the optimizer only the thin matrices.
~ train | @Train
Guide: Train as usual, and save the adapter alone, or merge it.
topic: The settings
> picture | merge-settings
~ rank | @rank
Guide: For a change of format or style, a rank of 4 to 8 is typical. For a new skill, 16 to 64.
~ low | @low
Guide: Start low, and raise it if the training loss will not fall.
~ rate | @learning
Guide: The learning rate is about ten times higher than when all weights are trained. The adapter starts at no change and is small, so it needs larger steps.
door: derivation | settings
math: To see all the settings, press Show the math.
topic: What goes wrong
> picture | merge-wrong
~ same | @exactly
= The adapted model gives exactly the answers of the base model. Why? | The rank is too high | The zero matrix never moved | The learning rate is too high
~ zero | @zeros
Guide: The thin matrix of zeros is still zero. The optimizer was not given the adapter. So print the number of trainable parameters before the run.
~ base | @nonsense
Guide: If an adapter gives nonsense, it may sit on a different base model. It is a correction to one specific set of weights.
~ recap | @merge
say aloud: Why do you merge before you quantise? || The change is small. In weights that are already rounded, much of it is rounded away.
~ open
leaves open: So much for the method. What did a real run look like?
topic: Find what went wrong yourself
> picture | merge-yourself
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    merged: `<div class="math"><i>x W</i><sub>0</sub> + <span class="frac"><span><i>α</i></span><span><i>r</i></span></span> <i>x A B</i> = <i>x</i> (<i>W</i><sub>0</sub> + <span class="frac"><span><i>α</i></span><span><i>r</i></span></span> <i>A B</i>)</div>
      <p>The scale is the fixed number <i>α</i> / <i>r</i>, for example 16 / 8 = 2.</p>
      <table><tr><th></th><th>GPT-2 small's query matrix, rank 8</th><th>Qwen3-4B's query matrix, rank 8</th></tr><tr><td>The adapter, before merging</td><td>12,288 numbers</td><td>53,248 numbers</td></tr><tr><td><i>A B</i> multiplied out</td><td>768 × 768 = 589,824</td><td>2,560 × 4,096 = 10.5 million</td></tr><tr><td>The layer after merging</td><td>589,824</td><td>10.5 million</td></tr></table>
      <p class="mute">Chapter 4, section 3, "Merging".</p>`,
    'ten-tasks': `<p>For Qwen3-4B at rank 16, the file holds 33 million numbers, about 66 MB at 16 bits, beside a base model of 8 GB.</p>
      <table><tr><th></th><th>Ten tasks</th></tr><tr><td>Every task a full model</td><td>ten files of 8 GB</td></tr><tr><td>With adapters</td><td>one base model of 8 GB, and ten files of 66 MB</td></tr></table>
      <p class="mute">Chapter 4, section 3, "Merging".</p>`,
    settings: `<table><tr><th>Setting</th><th>Typical value</th><th>How to choose</th></tr>
      <tr><td>Rank <i>r</i></td><td>4 to 8 for a change of format or style, 16 to 64 for a new skill</td><td>Start low. Above 64 rarely helps, and a larger adapter memorises a small dataset more easily</td></tr><tr><td><i>α</i></td><td><i>r</i> or 2<i>r</i></td><td>Set once and leave</td></tr><tr><td>Learning rate</td><td>around 10<sup>−4</sup> to 2 × 10<sup>−4</sup></td><td>About ten times higher than when all weights are trained</td></tr><tr><td>Which matrices</td><td>Query and value at least</td><td>More matrices at a lower rank often does better than fewer at a higher rank</td></tr><tr><td>Which blocks</td><td>Every block</td><td>The top blocks only when memory or time is short</td></tr><tr><td>Dropout on the adapter's input</td><td>0.05 to 0.1</td><td>For small datasets, against memorising</td></tr></table>
      <p class="mute">Chapter 4, section 3, "Training with LoRA: the steps and the settings".</p>`,
  },
});
