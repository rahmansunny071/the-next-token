// Inference, the fourth story: the size of the KV cache, and what it does to a large batch. Chapter 7, section 3.
PLAY.add('infer-4-cache', `
# How big is the KV cache? | card: The size of the KV cache
source: ch07_inference.md, section 3 "The KV cache"

topic: Without a cache
> picture | kv-without
~ redo | @cache
Guide: Without a cache, each new token would mean running the whole sequence so far through the model again.
~ thousand | @1,000
Guide: Token 1,000 would process 999 tokens again, to add one.
~ half | @500
Guide: For an answer of 1,000 tokens, that is 500 times the necessary work.
door: formula | redo
math: To see where the 500 comes from, press Show the math.
topic: What one token leaves behind
> picture | kv-token
~ layer | @layer
Guide: Every layer has its own keys and values, so there is one cache for each layer.
~ heads | @head
Guide: In each layer, GPT-2 small has 12 heads, and every head keeps its own key and its own value.
~ sum | @36
Guide: All together, one token leaves 36 kibibytes. That is the memory of one token.
door: formula | size
math: To see the size as a formula, press Show the math.
topic: A full sequence, and the weights
> picture | kv-full
~ one | @sequence
Guide: A full sequence of 1,024 tokens holds 38 megabytes.
~ seven | @The
= The weights of GPT-2 small are 249 megabytes. How many such sequences hold more than that? | Seven | Forty-eight
~ bars | @Seven
Guide: Seven. After that, the model has more cache than weights.
~ qwen | @Qwen3-4B
Guide: In Qwen3-4B, one token leaves 144 kibibytes. There, seven sequences of 8,192 tokens hold more than the weights.
door: calculator | sizes
math: To see both models side by side, press Show the math.
topic: Why a larger batch stops helping
> picture | kv-stops
~ shared | @batch
Guide: In a batch, the weights are read once and shared. The caches are not. Each one is read in full, for its own request only.
~ grow | @8
Guide: With a batch of 8, most of what is read is already cache.
~ flat | @48
Guide: From 48 requests to 200, the batch is four times larger. The arithmetic for each byte hardly moves.
~ why | @once
Guide: Once the batch is large, the weights hardly count. Each new request brings its own work, and its own cache to read.
door: calculator | batch
math: To see the table for GPT-2 small, press Show the math.
topic: Long conversations
> picture | kv-long
~ short | @depends
Guide: The limit depends on the length of the context. In Qwen3-4B, at 2,000 tokens, a larger batch helps a lot.
~ far | @32,000
Guide: At 32,000 tokens it helps hardly at all. The same system stops scaling, with no bug and no change of settings.
~ recap | @The
say aloud: The same machine makes fewer tokens a second as conversations get longer. Is that a bug? || No. The cache has overtaken the weights in the bytes read for each step.
~ open
leaves open: If the cache is what a step reads, what could make it smaller?
door: calculator | context
math: To see the limit for each context length, press Show the math.
topic: Fill the cache yourself
> picture | kv-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    redo: `<p>Without a cache, an answer of |<i>A</i>| tokens processes</p>
      <div class="math">1 + 2 + … + |<i>A</i>| ≈ |<i>A</i>|<sup>2</sup> / 2 tokens</div>
      <p>For 1,000 tokens that is 500 times the necessary work.</p>
      <p class="mute">Chapter 7, section 3, "Why it exists".</p>`,
    size: `<p>The bytes that one token adds to the cache:</p>
      <div class="math"><i>b</i><sub>kv</sub> = 2 × <i>L</i> × <i>h</i><sub>kv</sub> × <i>d<sub>k</sub></i> × bytes per number</div>
      <p>2 for the key and the value, <i>L</i> layers, <i>h</i><sub>kv</sub> key/value heads, <i>d<sub>k</sub></i> numbers in one head, 2 bytes per number in 16 bits.</p>
      <p>GPT-2 small:</p><div class="math">2 × 12 × 12 × 64 × 2 = 36,864 bytes</div>
      <p>Qwen3-4B:</p><div class="math">2 × 36 × 8 × 128 × 2 = 147,456 bytes</div>
      <p class="mute">Chapter 7, section 3, "How big it is".</p>`,
    sizes: `<table><tr><th></th><th>One token</th><th>One sequence</th><th>The weights</th></tr><tr><td>GPT-2 small</td><td>36 KiB</td><td>1,024 tokens: 38 MB</td><td>249 MB</td></tr><tr><td>Qwen3-4B</td><td>144 KiB</td><td>8,192 tokens: 1.2 GB</td><td>8.0 GB</td></tr></table>
      <p>One sequence is the number of tokens times <i>b</i><sub>kv</sub>.</p>
      <p class="mute">Chapter 7, section 3, "How big it is".</p>`,
    batch: `<p>The batch size <i>R</i>, times the share of the bytes read that are weights:</p>
      <div class="math">intensity = <i>R</i> × <span class="frac"><span><i>b<sub>w</sub></i></span><span><i>b<sub>w</sub></i> + <i>R</i> <i>b</i><sub>seq</sub></span></span></div>
      <table><tr><th>Batch</th><th>Weights read</th><th>Cache read</th><th>Share that is weights</th><th>Intensity</th></tr><tr><td>1</td><td>249 MB</td><td>38 MB</td><td>87%</td><td>0.87</td></tr><tr><td>8</td><td>249 MB</td><td>304 MB</td><td>45%</td><td>3.6</td></tr><tr><td>48</td><td>249 MB</td><td>1,824 MB</td><td>12%</td><td>5.8</td></tr><tr><td>200</td><td>249 MB</td><td>7,600 MB</td><td>3.2%</td><td>6.3</td></tr></table>
      <p>However large the batch, it stays below 249 / 38 = 6.6.</p>
      <p class="mute">Chapter 7, section 3, "The correction to intensity is the batch size".</p>`,
    context: `<p>Qwen3-4B, with weights of 8.0 GB:</p>
      <table><tr><th>Context</th><th>One sequence's cache</th><th>Intensity at a batch of 48</th><th>Highest possible</th></tr><tr><td>2,000 tokens</td><td>0.29 GB</td><td>17</td><td>27</td></tr><tr><td>8,192 tokens</td><td>1.2 GB</td><td>5.8</td><td>6.7</td></tr><tr><td>32,000 tokens</td><td>4.7 GB</td><td>1.6</td><td>1.7</td></tr></table>
      <p class="mute">Chapter 7, section 3, "The correction to intensity is the batch size".</p>`,
  },
});
