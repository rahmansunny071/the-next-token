// Pretraining, the fourteenth story: the ways to cut one training run over many devices.
// Every number is from chapter 3, section 9, "Distributed training".
PLAY.add('pretraining-14-devices', `
# What if the model does not fit on one device? | card: Distributed training
source: ch03_pretraining.md, section 9 "Distributed training"

topic: Too large for one device
> picture | too-large
~ state | @1.1
Guide: A model with 70 billion parameters has 1.1 terabytes of training state: the weights, the gradients, and the two averages.
~ device | @80
Guide: The largest accelerators hold about 80 gigabytes. So training is spread over many devices, and there are several ways to cut it.
topic: Split the batch
> picture | split-batch
~ share | @batch
Guide: Data parallelism splits the batch. Take 64 sequences on 8 devices. Each device runs 8 sequences through its own full copy of the model.
~ average | @averaged
Guide: Then the gradients are averaged across the devices, and all of them apply the same update.
~ limit | @whole
Guide: Its limit is that every device must hold the whole model and its training state.
topic: Split the training state
> picture | split-state
~ slices | @state
Guide: Sharded data parallelism splits the state as well. Over 64 devices, the 1.1 terabytes become about 17 gigabytes on each.
~ gather | @layer
Guide: When a layer is about to run, the devices send each other their slices of that layer, run it, and discard the pieces they do not own.
~ price | @communication
Guide: The price is communication at every layer.
door: calculator | sharding
math: To see what is shared out at each stage, press Show the math.
topic: Split each matrix
> picture | split-matrix
~ cut | @matrix
Guide: Tensor parallelism splits each large weight matrix. A matrix with 4,096 columns, on 4 devices, gives each one a block of 1,024 columns, and a quarter of the product to compute.
~ links | @communication
Guide: It needs communication inside every layer. So it is used only among devices with very fast links, typically within one machine.
topic: Split the layers
> picture | split-layers
~ blocks | @layers
Guide: Pipeline parallelism splits the layers. With 36 blocks on 4 devices, the first holds blocks 1 to 9, the second 10 to 18, and so on.
~ idle | @problem
Guide: Its problem is idleness. While the first stage works on the batch, the others wait.
~ micro | @micro-batches
Guide: So split the batch into micro-batches that follow each other down the pipe. Some waiting is left at the start and at the end. It is called the pipeline bubble.
door: formula | bubble
math: To see how large the bubble is, press Show the math.
topic: Split the sequence
> picture | split-sequence
~ chunks | @sequence
Guide: Context parallelism splits the sequence. One sequence of 1 million tokens, on 8 devices, puts 125,000 positions on each.
~ ring | @ring
Guide: But in attention, each position needs the keys and values of the others. So the devices pass their keys and values around in a ring, one chunk at a time.
topic: Real runs combine them
> picture | combine-splits
~ machine | @common
Guide: A common arrangement is tensor parallelism inside a machine, where links are fast. Across machines, the layers or the training state are split. And the batch is split over the whole cluster.
~ gpt | @GPT-2
Guide: GPT-2 small needs none of this to fit. Its full training state is 2.0 gigabytes. The only reason to use several devices is speed, and splitting the batch does that.
~ recap | @answer
say aloud: What does each method split? || The batch, the training state, each matrix, the layers, or the sequence.
~ next
leaves open: One sequence can be too long for a device. Who decides how long a sequence may be?
topic: Run a pipeline yourself
> picture | run-a-pipeline
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    sharding: `<div class="math">70 × 10<sup>9</sup> parameters × 16 bytes = 1.1 terabytes</div>
      <p>Sharding comes in three stages. The idea is known as ZeRO, and PyTorch has it as FSDP, fully sharded data parallel.</p>
      <table><tr><th>Stage</th><th>Shared out across devices</th><th>Each device still holds in full</th></tr><tr><td>1</td><td>The two averages of the optimizer</td><td>Weights and gradients</td></tr><tr><td>2</td><td>The averages and the gradients</td><td>Weights</td></tr><tr><td>3</td><td>The averages, the gradients and the weights</td><td>Nothing</td></tr></table>
      <p class="mute">Chapter 3, section 9, "Distributed training".</p>`,
    bubble: `<p>With <i>p</i> stages and <i>M</i> micro-batches, the wasted time as a fraction of the useful work is</p>
      <div class="math"><span class="frac"><span><i>p</i> − 1</span><span><i>M</i></span></span></div>
      <p>With 4 stages and 16 micro-batches:</p>
      <div class="math"><span class="frac"><span>3</span><span>16</span></span> = 19%</div>
      <p>More micro-batches shrink it.</p>
      <p class="mute">Chapter 3, section 9, "Distributed training".</p>`,
  },
});
