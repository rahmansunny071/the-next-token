// Inference, the third story: what one pass moves, keeps and throws away. Chapter 7, section 1.
PLAY.add('infer-3-pass', `
# One pass, and what it keeps | card: One pass over the weights
source: ch07_inference.md, section 1 "The two phases"

topic: Three places a weight can be
> picture | ps-places
~ disk | @can
Guide: A weight can be in three places. The disk holds everything. The weights are copied from there once, when the server starts.
~ hbm | @memory
Guide: The second is the chip's memory. The reference accelerator has 80 gigabytes of it, and the weights stay there for as long as the server runs.
~ units | @third
Guide: The third is beside the arithmetic units, where the multiplying happens. There is room there for about 50 megabytes.
~ move | @arithmetic
Guide: The move from the disk happens once. The move from memory to the arithmetic units happens on every pass.
topic: GPT-2 small in six pieces
> picture | ps-pieces
~ big | @of
Guide: The weights of GPT-2 small take a quarter of a gigabyte. That is five times too large for the place beside the arithmetic units.
~ cut | @pieces
Guide: So they go through in pieces. The picture cuts GPT-2 small into six: three blocks at a time, and then the output layer in two halves.
~ run | @first
Guide: The first piece comes in, is used on every token of the pass, and is dropped to make room for the next.
~ end | @last
Guide: The token comes out only after the last piece. By then the first piece was dropped long ago.
~ again | @The
= The next pass starts. Is the first piece still there? | Yes, it stayed | No, it is fetched again
~ fetch | @It
Guide: It is fetched again. Every pass, prefill or decode, costs one full read of the weights.
door: calculator | pieces
math: To see the six pieces in numbers, press Show the math.
topic: What stays while the weights stream past
> picture | ps-stays
~ result | @stays
Guide: One thing stays beside the arithmetic units from start to end: the running result, one vector for each token in the pass.
~ small | @8
Guide: For the five prompt tokens that is 8 kilobytes. The weights that stream past it are a quarter of a gigabyte.
~ change | @Each
Guide: Each piece changes those vectors, and is dropped.
~ paris | @output
Guide: After the last piece, the output layer turns the last token's vector into Paris.
topic: What is kept, and what is thrown away
> picture | ps-keep
~ make | @block
Guide: In each block, a token gets a query, a key and a value.
~ throw | @query
Guide: The query is thrown away. It was only for the token's own attention.
~ save | @key
Guide: The key and the value are saved, because later tokens attend to them.
~ rest | @outputs
Guide: The outputs of the feed-forward network are added to the token's vector, and thrown away too.
~ why | @causal
Guide: This loses nothing. A later token reads an earlier one only through its key and value, and the causal mask means that these never change.
topic: The same three passes
> picture | ps-passes
~ prefill | @Prefill
Guide: Prefill reads all the weights, and does the arithmetic of five tokens on them.
~ one | @Decode
Guide: Decode step one reads the same weights again, and does the arithmetic of one token.
~ cache | @cache
Guide: It also reads the keys and values of the five earlier tokens, and adds its own to the cache.
~ grow | @grows
Guide: The cache grows by one token with every pass, and it links each pass to the next.
~ recap | @Why
say aloud: Why does a decode step read all the weights again? || Only about 50 megabytes fit beside the arithmetic units, so every piece was dropped to make room for the next.
~ open
leaves open: The keys and values are kept for every token, in every block. How much memory does that take?
door: calculator | perbyte
math: To see the arithmetic for each byte, press Show the math.
topic: Move a pass along yourself
> picture | ps-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    pieces: `<p>GPT-2 small in 16 bits: 2 bytes and, for one token, 2 FLOPs for each weight.</p>
      <table><tr><th>Piece</th><th>Weights</th><th>Bytes fetched</th><th>FLOPs for one token</th></tr><tr><td>1: blocks 1 to 3</td><td>21,263,616</td><td>42.5 MB</td><td>42,527,232</td></tr><tr><td>2: blocks 4 to 6</td><td>21,263,616</td><td>42.5 MB</td><td>42,527,232</td></tr><tr><td>3: blocks 7 to 9</td><td>21,263,616</td><td>42.5 MB</td><td>42,527,232</td></tr><tr><td>4: blocks 10 to 12</td><td>21,263,616</td><td>42.5 MB</td><td>42,527,232</td></tr><tr><td>5 and 6: the output layer</td><td>38,597,376</td><td>77.2 MB, so 38.6 MB each</td><td>77,194,752</td></tr><tr><td>The whole pass</td><td>123,651,840</td><td>247.3 MB</td><td>247,303,680</td></tr></table>
      <p>The cut into exactly six is for the picture. A real chip fetches a continuous stream in much smaller units.</p>
      <p class="mute">Chapter 7, section 1, "Inside one pass".</p>`,
    perbyte: `<p>FLOPs per byte is the arithmetic of the pass divided by the bytes it reads:</p>
      <div class="math">prefill, 5 tokens: <span class="frac"><span>5 × 124 million × 2 FLOPs</span><span>124 million × 2 bytes</span></span> = 5</div>
      <div class="math">one decode step, 1 token: <span class="frac"><span>1 × 124 million × 2 FLOPs</span><span>124 million × 2 bytes</span></span> = 1</div>
      <p>The 124 million and the 2 cancel, so FLOPs per byte is the number of tokens in the pass.</p>
      <table><tr><th></th><th>Prefill</th><th>Decode 1</th><th>Decode 2</th></tr><tr><td>In the cache after it</td><td>184 KB</td><td>221 KB</td><td>258 KB</td></tr></table>
      <p class="mute">Chapter 7, section 1, "Inside one pass".</p>`,
  },
});
