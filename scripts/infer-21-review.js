// Inference, the last story: every technique in its group, and which one to reach for. Chapter 7, section 12.
PLAY.add('infer-21-review', `
# Which one do you reach for? | card: Review of the optimisations
source: ch07_inference.md, section 12 "Review: every optimisation in one table"

topic: Make the work smaller
> picture | rv-smaller
~ four | @of
Guide: Every technique of inference does one of four things. The first is to make the work smaller.
~ cache | @cache
Guide: The KV cache saves the work of computing earlier tokens again. Prefix caching does that for the beginning of a prompt.
~ bytes | @fewer
Guide: Quantisation makes the weights fewer bytes. Shared keys and values, summaries and windows make the cache smaller.
~ less | @layers
Guide: Distillation, pruning and shorter prompts leave out weights, layers and tokens.
~ pay | @pay
Guide: Most of these pay with a little quality.
topic: Get more from each pass
> picture | rv-more
~ read | @is
Guide: The second is to get more from each pass. The weights are read anyway.
~ batch | @Batching
Guide: Batching fills the pass with other people's tokens.
~ guess | @Speculative
Guide: Speculative decoding fills it with your own next tokens.
~ same | @same
Guide: Both use the same idle arithmetic, so one leaves less for the other.
topic: Allocate it better
> picture | rv-allocate
~ who | @third
Guide: The third is to allocate it better. Nothing becomes cheaper. What changes is who gets what, and when.
~ slots | @place
Guide: Continuous batching gives a free place to the next request at once.
~ blocks | @blocks
Guide: Paging gives out memory in blocks. Chunked prefill spreads a long prompt over many steps.
~ faster | @Does
= Does paging make a decode step faster? | Yes | No
~ no | @No
Guide: No. Empty room was never read. It raises throughput, because more requests fit.
topic: Shape the output
> picture | rv-shape
~ pick | @fourth
Guide: The fourth is to shape the output. Temperature, top-k, top-p, penalties and forced formats choose from scores that are already there.
~ free | @free
Guide: They are almost free, and they do not make the model better. Only beam search costs more, because it keeps several sequences.
topic: What has run out?
> picture | rv-out
~ see | @from
Guide: So start from what you see, and ask what has run out.
~ long | @long
Guide: The first token takes long on long prompts: compute has run out. Reach for prefix caching, or a shorter prompt.
~ gap | @slowly
Guide: Tokens come slowly, with few users: bandwidth, spent on the weights. Reach for quantisation, or speculative decoding.
~ many | @many
Guide: Tokens come slowly, with many users or long contexts: bandwidth again, spent on the caches. Reach for a smaller cache, or a smaller batch.
~ full | @refused
Guide: Requests are refused: the memory is full. Reach for paging, and count tokens.
~ none | @expensive
Guide: Tokens are expensive and the chip is mostly idle: nothing has run out. The batch is not full.
~ recap | @Prefill
say aloud: Prefill and decode run out of different things. What are they, and what do you do about each? || Prefill runs out of compute, so avoid it or spread it out. Decode runs out of bandwidth, so shrink the weights and the cache, or get more tokens from each read.
~ open
leaves open: The model can now answer quickly. How do you know whether its answers are good?
door: formula | three
math: To see the three limits as formulas, press Show the math.
topic: Find what has run out yourself
> picture | rv-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    three: `<div class="math"><i>t<sub>C</sub></i> = <span class="frac"><span>2<i>N</i> × tokens in the pass</span><span><i>P<sub>F</sub></i></span></span> &nbsp;&nbsp; <i>t<sub>M</sub></i> = <span class="frac"><span><i>b<sub>w</sub></i> + <i>R</i> <i>b</i><sub>seq</sub></span><span><i>M<sub>b</sub></i></span></span></div>
      <div class="math"><i>b<sub>w</sub></i> + <i>R</i> <i>b</i><sub>seq</sub> + overhead ≤ memory</div>
      <p>Memory appears twice, because it is two limits. Bandwidth is how long the bytes take to read. Space is whether they fit at all.</p>
      <table><tr><th>What you see</th><th>What has run out</th><th>Reach for</th></tr><tr><td>TTFT is high on long prompts</td><td>Compute</td><td>Prefix caching, prompt compression</td></tr><tr><td>Text freezes when a long prompt arrives</td><td>Compute, at the wrong moment</td><td>Chunked prefill, or disaggregation</td></tr><tr><td>TPOT is high at a small batch</td><td>Bandwidth, spent on <i>b<sub>w</sub></i></td><td>Weight quantisation, speculative decoding</td></tr><tr><td>TPOT is high at a large batch or long context</td><td>Bandwidth, spent on <i>R</i> <i>b</i><sub>seq</sub></td><td>A model with GQA, MLA or sparse attention, an 8-bit cache, shorter context, a smaller batch</td></tr><tr><td>Requests are refused or preempted</td><td>Capacity</td><td>Paging, a token budget, quantising the weights or the cache, moving idle caches out</td></tr><tr><td>Cost per token is high and the chip is mostly idle</td><td>Nothing. The batch is not full</td><td>Continuous batching, and more traffic per machine</td></tr></table>
      <p class="mute">Chapter 7, section 12.</p>`,
  },
});
