// Inference, the ninth story: memory given out in blocks, and blocks that are shared. Chapter 7, section 6.
PLAY.add('infer-9-paging', `
# Memory in small blocks | card: Paged attention and prefix caching
source: ch07_inference.md, section 6 "Paged attention, fragmentation and prefix caching"

topic: Reserved, and never used
> picture | pg-reserve
~ grow | @cache
Guide: A request's cache grows by one token at every step. Nobody knows in advance how long the answer will be.
~ book | @reserve
Guide: The simple way is to reserve room for the longest answer: 8,192 tokens, in one piece.
~ stop | @300
Guide: This request stopped at 300. The rest of its room was never used: 96%.
~ name | @internal
Guide: That waste is called internal fragmentation.
door: formula | waste
math: To see the share of wasted room, press Show the math.
topic: Free, and in the wrong places
> picture | pg-gaps
~ holes | @and
Guide: Requests come and go, and leave gaps. Here, ten gaps of 1 gigabyte are free.
~ fit | @A
= A new request needs one piece of 2.7 gigabytes. Does it fit? | Yes, 10 are free | No
~ no | @No
Guide: No. No single gap is large enough. That is external fragmentation.
topic: Blocks
> picture | pg-blocks
~ cut | @system
Guide: The operating system of a computer has an answer to this, and PagedAttention uses it. Divide the memory into small blocks, of 16 tokens each.
~ take | @needs
Guide: A request gets a block only when it needs one, and any free block will do.
~ table | @table
Guide: A block table records which blocks belong to the request, and in what order.
~ waste | @4
Guide: The request of 300 tokens takes 19 blocks, and wastes 4 places. Before, it wasted 7,892.
~ more | @several
Guide: So the same memory holds several times as many requests. A larger batch means more throughput.
door: formula | blocks
math: To see the blocks counted, press Show the math.
topic: The same beginning
> picture | pg-prefix
~ two | @begin
Guide: Many requests begin with the same tokens: a long system prompt, or a shared document.
~ never | @same
Guide: The keys and values of that beginning are the same too, because a token looks only at what came before it.
~ point | @point
Guide: So both block tables can point to the same blocks. Each request gets blocks of its own only from where they differ. This is prefix caching.
~ skip | @50
Guide: With 4,000 shared tokens and 50 new ones, only the 50 are prefilled.
topic: One word at the start
> picture | pg-start
~ match | @compares
Guide: The server compares the new prompt block by block, from the start. The first difference ends the match.
~ date | @Someone
= Someone writes today's date at the very start of the prompt. How much can be reused? | All but the first block | Nothing
~ none | @Nothing
Guide: Nothing. Every later token has looked at the date.
~ end | @end
Guide: So what varies between requests goes at the end of the prompt.
~ recap | @Why
say aloud: Why does paging raise throughput, though no step becomes faster? || The memory that is no longer wasted holds more requests, so the batch is larger.
~ open
leaves open: Blocks are given out only when they are needed. What if all of them are taken?
door: derivation | hash
math: To see how a match is found, press Show the math.
topic: Give out the blocks yourself
> picture | pg-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    waste: `<p>A block for 8,192 tokens, and a request that stopped at 300:</p>
      <div class="math">8,192 − 300 = 7,892 token slots, which is 96%</div>
      <p class="mute">Chapter 7, section 6, "The allocation problem" and "Paging".</p>`,
    blocks: `<p>With blocks of 16 tokens, 300 tokens need 19 blocks:</p>
      <div class="math">19 × 16 = 304 token slots, and 304 − 300 = 4 are wasted</div>
      <p>At most one block per sequence is partly filled.</p>
      <p class="mute">Chapter 7, section 6, "Paging".</p>`,
    hash: `<ol><li>For each block of the prompt, compute a hash of all the token ids from the start of the prompt up to the end of that block.</li><li>A table maps hashes to stored blocks.</li><li>Walk the blocks in order. Each hash that is found means one more block is reused.</li><li>The first miss ends the match, and prefill starts from there.</li></ol>
      <p>Two prompts share block 5 only if they agree on all of blocks 1 to 5.</p>
      <p class="mute">Chapter 7, section 6, "How prefix caching is done, and what to watch".</p>`,
  },
});
