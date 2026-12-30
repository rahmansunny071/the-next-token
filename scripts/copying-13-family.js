// Post-training by copying, the thirteenth story: the other ways to freeze a model and train something small, sorted by where the new numbers go.
// Every number is from chapter 4, section 3, "The rest of the PEFT family", counted on GPT-2 small.
PLAY.add('copying-13-family', `
# The other ways to train something small | card: The other ways
source: ch04_post_training.md, section 3 "Parameter-efficient tuning: LoRA"

topic: Where do the new numbers go?
> picture | family-where
~ freeze | @one
Guide: LoRA is one answer to: freeze the model, and train something small. To keep the others apart, ask where the trainable numbers are.
~ places | @input
Guide: They can be in the input, in new small layers inside each block, in a small part of the model's own weights, or beside its weight matrices, as with LoRA.
topic: In the input
> picture | family-input
~ prompt | @prompt
Guide: A prompt steers a model without changing any weight. But a written prompt is limited to vectors that belong to real tokens.
~ soft | @soft
Guide: A soft prompt drops that limit. It is a few vectors in front of the input that belong to no token, and only they are trained. This is prompt tuning.
~ count | @vectors
Guide: 20 vectors of 768 numbers are 15,360 numbers. That is little to steer 12 blocks from the input.
~ prefix | @Prefix
Guide: Prefix tuning gives every block its own learned keys and values. It works much better, and trains 368,640 numbers.
~ cost | @learned
Guide: These learned vectors use up context, cost compute on every request, and cannot be merged. But one frozen model can serve many tasks in the same batch.
door: derivation | input
math: To see both counts, press Show the math.
topic: In new layers inside each block
> picture | family-inside
~ adapter | @original
Guide: Adapters are the original method. A small network goes into the block: down from 768 numbers to 64, an activation, and back up to 768.
~ two | @after
Guide: One sits after the attention part and one after the feed-forward part of each block. That is 2.38 million numbers.
~ stuck | @activation
Guide: There is an activation inside it, so it cannot be merged. The model stays a little deeper and slower.
door: derivation | inside
math: For the count, and a smaller member of this family, press Show the math.
topic: In some of its own weights
> picture | family-own
~ bias | @method
Guide: Another method adds nothing. It trains only the bias terms of the model, 102,144 numbers in GPT-2 small.
~ last | @last
Guide: Or train only the last few blocks.
~ stop | @backward
Guide: Then the backward pass can stop at the lowest trained block. No other method here saves the memory of the activations that way.
door: derivation | own
math: To see the share of the model, press Show the math.
topic: Beside the matrices
> picture | family-beside
~ lora | @LoRA
Guide: LoRA sits beside a weight matrix, as a change in a compact form. At rank 8, on query and value, it is 294,912 numbers.
~ kin | @Others
Guide: Others are built on it. QLoRA stores the frozen model at 4 bits.
door: derivation | beside
math: To see the others that are built on LoRA, press Show the math.
topic: Why LoRA is in general use
> picture | family-why
~ guess | @adapter
= Why is an adapter slower in use than LoRA? | It trains more numbers | It cannot be merged | It takes up context
~ table | @merged
Guide: LoRA can be merged. After that it costs nothing in use, and it takes no context. Prompt tuning, prefix tuning and adapters do not have all three.
~ dial | @rank
Guide: Its rank is also a dial. Raising it moves smoothly toward training all the weights.
~ recap | @soft
say aloud: Why can a soft prompt not be merged into the weights? || It changes no weight. It is only extra vectors, in front of the input.
~ open
leaves open: All of this copies written answers. What if a larger model could show every token that it considered?
door: derivation | side
math: To see the methods side by side, press Show the math.
topic: Sort the methods yourself
> picture | family-yourself
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    input: `<div class="math">20 × 768 = 15,360</div>
      <p>That is 0.01% of GPT-2 small. For prefix tuning, 20 keys and 20 values of 768 numbers, in each of 12 blocks:</p>
      <div class="math">20 × 2 × 768 × 12 = 368,640</div>
      <p>That is 0.30%. A 100-token example with 20 learned vectors in front is a sequence of 120 vectors. 20 of GPT-2's 1,024 positions is little.</p>
      <p class="mute">Chapter 4, section 3, "Family 1: soft prompts".</p>`,
    inside: `<p>One adapter is 768 × 64 + 64 × 768 plus biases, 99,136 numbers. Two per block over 12 blocks is 2.38 million, 1.9% of the model.</p>
      <p>(IA)³ is the smallest of this family. It adds only learned vectors that rescale the keys, the values and the hidden layer of the feed-forward network:</p>
      <div class="math">768 + 768 + 3,072 = 4,608 numbers a block</div>
      <p>That is 55,296 in all, 0.04%. Rescaling the output of a matrix is the same as rescaling the matrix, so it can be merged.</p>
      <p class="mute">Chapter 4, section 3, "Family 2: inserted modules".</p>`,
    own: `<p>Training only the biases is called BitFit. GPT-2 small has 102,144 of them, 0.08% of the model. T5, Llama and Qwen have no biases, so there it has nothing to train.</p>
      <p class="mute">Chapter 4, section 3, "Family 3: selected weights".</p>`,
    beside: `<table><tr><th>Method</th><th>What it changes about LoRA</th></tr><tr><td>QLoRA</td><td>The frozen model is stored at 4 bits</td></tr><tr><td>rsLoRA</td><td>The scale is <i>α</i> / √<i>r</i> in place of <i>α</i> / <i>r</i></td></tr><tr><td>DoRA</td><td>Each weight matrix is split into a direction and a size. LoRA is applied to the direction, and the size is learned separately</td></tr><tr><td>AdaLoRA</td><td>The rank is moved during training toward the matrices that use it</td></tr><tr><td>VeRA</td><td><i>A</i> and <i>B</i> are random, frozen and shared by every layer. Only two small scaling vectors per layer are trained</td></tr></table>
      <p>All of these can be merged, as LoRA can.</p>
      <p class="mute">Chapter 4, section 3, "Family 4: low-rank updates".</p>`,
    side: `<table><tr><th>Method, on GPT-2 small</th><th>Trainable</th><th>Share</th><th>Merged?</th><th>Cost at inference</th><th>Uses context?</th></tr><tr><td>Prompt tuning, 20 vectors</td><td>15,360</td><td>0.01%</td><td>No</td><td>20 more positions</td><td>Yes</td></tr><tr><td>(IA)³</td><td>55,296</td><td>0.04%</td><td>Yes</td><td>None after merging</td><td>No</td></tr><tr><td>BitFit</td><td>102,144</td><td>0.08%</td><td>Does not apply</td><td>None</td><td>No</td></tr><tr><td>LoRA, rank 8 on query and value</td><td>294,912</td><td>0.24%</td><td>Yes</td><td>None after merging</td><td>No</td></tr><tr><td>Prefix tuning, 20 vectors</td><td>368,640</td><td>0.30%</td><td>No</td><td>20 more keys and values in every block</td><td>Yes</td></tr><tr><td>Adapters, width 64</td><td>2.38 million</td><td>1.9%</td><td>No</td><td>Two extra small layers in every block</td><td>No</td></tr><tr><td>LoRA, rank 16 on every matrix</td><td>2.65 million</td><td>2.1%</td><td>Yes</td><td>None after merging</td><td>No</td></tr></table>
      <p class="mute">Chapter 4, section 3, "Side by side, on GPT-2 small".</p>`,
  },
});
