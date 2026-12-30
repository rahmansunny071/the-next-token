// Inference, the seventeenth story: leaving out layers, tokens, weights and whole runs. Chapter 7, section 10.
PLAY.add('infer-17-less', `
# More ways to do less work | card: Hybrid models, pruning and semantic caching
source: ch07_inference.md, section 10 "The arithmetic, worked end to end"

topic: Layers without a cache
> picture | le-hybrid
~ state | @can
Guide: Some layers can keep a state of fixed size, and no cache. Each new token updates the state, and the old tokens are not kept.
~ kinds | @Mamba
Guide: Mamba and linear attention are the two common kinds. A model that mixes them with ordinary attention layers is called a hybrid.
~ falls | @27
Guide: If 27 of the 36 layers of Qwen3-4B were like that, the growing cache at 32,000 tokens would fall from 4.7 to 1.2 gigabytes.
~ price | @back
Guide: The price: exact recall of something far back is harder.
topic: A smaller model
> picture | le-small
~ student | @trains
Guide: Distillation trains a small model to copy a large one, and then serves the small one.
~ quick | @billion
Guide: With 1 billion parameters, a token takes 0.7 milliseconds, and not 2.7.
~ price | @training
Guide: The price is a training run, and lower quality outside of what it was trained to copy.
topic: Taking parts out
> picture | le-prune
~ layers | @parts
Guide: Pruning removes parts of the model. Structured pruning takes out whole layers or heads, so there is less to read.
~ zeros | @single
Guide: Unstructured pruning sets single weights to zero, wherever they are small.
~ save | @Does
= Does an ordinary chip save anything on those zeros? | Yes | No
~ no | @No
Guide: No. The matrix keeps its shape, and the zeros are read and multiplied like any other number.
door: calculator | sizes
math: To see the bytes and times of these three, press Show the math.
topic: Fewer tokens in the prompt
> picture | le-prompt
~ words | @sends
Guide: Prompt compression sends fewer tokens. A small model removes the words that carry little.
~ cut | @2,000
Guide: A prompt of 2,000 tokens cut to 800 is prefilled in 32 milliseconds, and not 80. Its cache shrinks too.
~ risk | @needed
Guide: The risk is that something needed is cut.
topic: An answer from before
> picture | le-semantic
~ vector | @turns
Guide: Semantic caching turns a question into a vector, and compares it with earlier ones. If one is close enough, its saved answer is returned, and the model does not run.
~ paris | @Flights
= Flights to Paris, and flights from Paris. Would their vectors be close? | Yes, very | No
~ wrong | @Very
Guide: Very close. And they need different answers. Prefix caching has no such risk, because it needs identical tokens.
topic: Caches that wait, and many adapters
> picture | le-wait
~ away | @is
Guide: Someone who is reading an answer is not using their cache. It can be moved to the machine's ordinary memory, and back when they write again.
~ back | @38
Guide: Bringing back 1.2 gigabytes takes 38 milliseconds. Computing it again takes 330.
~ base | @twelve
Guide: And twelve customers with their own fine-tuned models can share one base model, each with a small adapter: 8.8 gigabytes, and not 96.
~ recap | @What
say aloud: What is the difference between structured and unstructured pruning? || Structured pruning removes whole layers or heads, so the matrices are smaller. Unstructured pruning sets single weights to zero, and saves nothing unless the format and the chip can skip them.
~ open
leaves open: There are many ways now. How do you know in advance what a machine will manage?
door: calculator | stack
math: To see these numbers together, press Show the math.
topic: Apply them yourself
> picture | le-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    sizes: `<p>Qwen3-4B on the reference accelerator:</p>
      <table><tr><th></th><th>Before</th><th>After</th></tr><tr><td>27 of 36 layers with a fixed state: growing cache at 32,000 tokens</td><td>4.7 GB</td><td>1.2 GB</td></tr><tr><td>A student with 1 billion parameters: weights</td><td>8.0 GB</td><td>2 GB</td></tr><tr><td>The student: time per token at batch 1</td><td>2.7 ms</td><td>0.7 ms</td></tr><tr><td>Removing 9 of the 36 layers: weights</td><td>8.0 GB</td><td>6.2 GB</td></tr><tr><td>Removing 9 of the 36 layers: time per token</td><td>2.7 ms</td><td>2.1 ms</td></tr></table>
      <p class="mute">Chapter 7, section 10, "More ways to make the work smaller".</p>`,
    stack: `<table><tr><th></th><th>Before</th><th>After</th></tr><tr><td>A prompt of 2,000 tokens cut to 800: prefill</td><td>80 ms</td><td>32 ms</td></tr><tr><td>The same request's cache</td><td>0.29 GB</td><td>0.12 GB</td></tr><tr><td>A cache of 8,192 tokens, 1.2 GB: computed again, or copied back at 32 GB/s</td><td>330 ms</td><td>38 ms</td></tr><tr><td>Twelve fine-tuned models, or one with twelve adapters of 66 MB</td><td>96 GB</td><td>8.8 GB</td></tr></table>
      <p class="mute">Chapter 7, section 10, "More ways to make the work smaller".</p>`,
  },
});
