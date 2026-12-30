// Inference, the fifth story: sharing keys and values, a summary, a window and a learned choice. Chapter 7, section 3.
PLAY.add('infer-5-smaller', `
# Four ways to a smaller cache | card: Multi-query, grouped-query and latent attention
source: ch07_inference.md, section 3 "The KV cache"

topic: Every head keeps its own
> picture | sm-own
~ twelve | @small
Guide: In GPT-2 small, one token offers 12 keys and 12 values, one of each for every head.
~ find | @head
Guide: So a head that follows grammar, and a head that follows what the word it refers to, can find the same token in different ways.
~ size | @768
Guide: Together that is 768 numbers of key, and as many of value.
topic: One for all: multi-query attention
> picture | sm-mqa
~ share | @goes
Guide: Multi-query attention goes to the other end. All 12 heads share one key and one value.
~ small | @twelfth
Guide: The cache falls to a twelfth.
~ lose | @questions
Guide: But the heads keep 12 different questions, and lose 12 different answers. The model loses some quality.
topic: Groups: grouped-query attention
> picture | sm-gqa
~ groups | @is
Guide: Grouped-query attention is the compromise. With 4 groups of 3 heads, a token still offers 4 keys and 4 values.
~ third | @third
Guide: The cache is a third of the size.
~ qwen | @Qwen3-4B
Guide: Qwen3-4B is built this way: 32 query heads in 8 groups of 4. Its cache is a quarter of the classical size, for almost no loss in quality.
door: calculator | shared
math: To see the three choices in bytes, press Show the math.
topic: Save a summary: multi-head latent attention
> picture | sm-mla
~ squeeze | @attention
Guide: Multi-head latent attention keeps all the heads, and saves something smaller: a short summary, from which all the keys and values can be made.
~ deep | @DeepSeek-V2
Guide: In DeepSeek-V2 the summary has 512 numbers, where the keys and values of all its heads have over 32,000.
~ why | @lost
Guide: Little is lost, because the heads all look at the same token, and their keys and values repeat much of the same.
~ pays | @arithmetic
Guide: It pays with more arithmetic. In decode, arithmetic is what sits idle.
door: derivation | latent
math: To see why the old tokens are never expanded, press Show the math.
topic: Read fewer tokens
> picture | sm-sparse
~ window | @store
Guide: Those ways store less for each token. Sparse attention reads fewer tokens. With a fixed window, a token sees only the last ones, and the older ones are deleted.
~ mix | @full
Guide: Most layers can use the window, while a few full layers still see everything.
~ learned | @scorer
Guide: Or a small scorer picks the tokens worth reading, wherever they are.
~ which | @The
= The scorer reads few tokens. Does it make the cache smaller? | Yes | No, it only reads less of it
~ keep | @It
Guide: It only reads less. It must keep every token, because the next one may choose any of them. It saves time and not space.
~ built | @these
Guide: All of these are decided before training.
~ recap | @What
say aloud: What does grouped-query attention share, and what does it cost? || Each group of query heads shares one key/value head. It costs almost nothing in quality.
~ open
leaves open: The bytes of a step are now counted. What does the person who waits for the answer notice?
door: calculator | window
math: To see the window at several lengths, press Show the math.
topic: Compare them yourself
> picture | sm-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    shared: `<p>GPT-2 small is built the first way. The other two rows show what sharing would do to it.</p>
      <table><tr><th></th><th>Key/value heads</th><th>Cache per token</th><th>For 1,024 tokens</th></tr><tr><td>Multi-head attention</td><td>12</td><td>36,864 bytes</td><td>37.7 MB</td></tr><tr><td>Grouped-query, 4 groups of 3</td><td>4</td><td>12,288 bytes</td><td>12.6 MB</td></tr><tr><td>Multi-query</td><td>1</td><td>3,072 bytes</td><td>3.1 MB</td></tr></table>
      <p>Qwen3-4B, at 8,192 tokens:</p>
      <table><tr><th></th><th>Key/value heads</th><th>Cache per token</th><th>Cache</th></tr><tr><td>Multi-head</td><td>32</td><td>576 KiB</td><td>4.8 GB</td></tr><tr><td>Grouped-query, the real model</td><td>8</td><td>144 KiB</td><td>1.2 GB</td></tr><tr><td>Multi-query</td><td>1</td><td>18 KiB</td><td>0.15 GB</td></tr></table>
      <p class="mute">Chapter 7, section 3, "Sharing keys and values between heads".</p>`,
    latent: `<p>A score is the query times the expanded key. The expanding matrix <i>W</i> can be moved to the other side:</p>
      <div class="math"><i>q</i> · (<i>W</i> <i>c</i>) = (<i>W</i><sup>T</sup> <i>q</i>) · <i>c</i></div>
      <p>So the one new query is converted once, and compared directly with the saved summaries. Position gets a small key of its own, of 64 numbers, because RoPE's rotation would break this shortcut.</p>
      <table><tr><th>DeepSeek-V2, if built with</th><th>Numbers per token, per layer</th><th>Cache per token</th></tr><tr><td>Multi-head attention</td><td>32,768</td><td>3.9 MB</td></tr><tr><td>Grouped-query, 4 heads share</td><td>8,192</td><td>983 KB</td></tr><tr><td>MLA, the real model</td><td>512 + 64 = 576</td><td>69 KB</td></tr></table>
      <p class="mute">Chapter 7, section 3, "Saving a summary: multi-head latent attention".</p>`,
    window: `<p>Qwen3-4B, if it had 5 window layers of 1,024 tokens for each full layer. The real one has 36 full layers.</p>
      <table><tr><th>Context</th><th>All 36 layers full</th><th>5 window layers per full one</th></tr><tr><td>1,024 tokens</td><td>0.15 GB</td><td>0.15 GB</td></tr><tr><td>8,192 tokens</td><td>1.21 GB</td><td>0.33 GB</td></tr><tr><td>32,000 tokens</td><td>4.72 GB</td><td>0.91 GB</td></tr><tr><td>128,000 tokens</td><td>18.9 GB</td><td>3.27 GB</td></tr></table>
      <p>With a learned choice of 2,048 tokens out of 32,000, the cache is still 4.72 GB, and only 0.30 GB of it is read per request.</p>
      <p class="mute">Chapter 7, section 3, "Sparse attention: reading fewer tokens".</p>`,
  },
});
