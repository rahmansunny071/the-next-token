// The clinic: a symptom, time to choose what to check first, then the likely cause, the check and the fix.
// The cases are chapter 14, section 8. Each choice that is not the cause is the cause of another case.
PLAY.add('clinic-1-cache', `
# The clinic: cache and batching | card: The clinic: cache and batching
source: ch14_what_went_wrong.md, sections 8 "Inference: cache, batching and prefix caching" and 9 "Quantisation, sampling and speculative decoding"

topic: Nonsense after the first token
> picture | clinic-1-cache-1
~ see
Guide: With a KV cache, the first token is right, and the rest are nonsense.
check: What do you check first? | Caches that were never freed | *The new token's position | The temperature
~ why
Guide: The likely cause: the new token's position was taken as 0, and not as the number of tokens already cached.
see: one-pass/3
topic: An edit is ignored
> picture | clinic-1-cache-2
~ see
Guide: A conversation's second turn ignores an edit to its first.
check: What do you check first? | *A cache reused for an old text | Stored prefixes that are dropped | The default sampler
~ why
Guide: The likely cause: the cache for the old text was reused. A cache is valid only for the exact token ids it was built from.
~ note | fix
Guide: The fix: invalidate everything after the first changed token.
see: unravel/4
topic: Memory climbs
> picture | clinic-1-cache-3
~ see
Guide: Memory climbs until the process is killed.
check: What do you check first? | The bytes read per step | Other requests' prefills | *Caches that were never freed
~ why
Guide: The likely cause: caches of finished requests were never freed, or nothing limits the total tokens resident.
see: two-phases/3
topic: Long conversations are slower
> picture | clinic-1-cache-4
~ see
Guide: Throughput falls as conversations get longer.
check: What do you check first? | The start of each prompt | *The bytes read per step | The order of the queue
~ why
Guide: This is not a bug. The cache has overtaken the weights in bytes read per step.
~ note | fix
Guide: The fix: shrink the cache. Use fewer key and value heads, an 8-bit cache, or a shorter context.
see: cache-size/4
topic: The slowest answers are terrible
> picture | clinic-1-cache-5
~ see
Guide: p50 latency is fine, and p99 is terrible.
check: What do you check first? | *Other requests' prefills | The average batch size | The new token's position
~ why
Guide: The likely cause: other requests' prefills are stalling the decode batch.
~ note | fix
Guide: The fix: lower the chunk size of chunked prefill, or separate prefill from decode.
see: long-prompt/3
topic: Each token takes longer
> picture | clinic-1-cache-6
~ see
Guide: Time per token rises steadily over a minute, with no new traffic.
check: What do you check first? | Other requests' prefills | Stored prefixes that are dropped | *The bytes read per step
~ why
Guide: The likely cause: the running sequences are getting longer, so the cache read per step is growing.
see: cache-size/4
topic: Answers that stop in the middle
> picture | clinic-1-cache-7
~ see
Guide: Requests fail in the middle of an answer.
check: What do you check first? | The token ids of the earlier turns | *How requests are admitted | The order of the queue
~ why
Guide: The likely cause: admission counted sequences, and not tokens. The batch fitted when admitted, and outgrew memory.
see: out-of-memory/1
topic: Far below the arithmetic
> picture | clinic-1-cache-8
~ see
Guide: Throughput is far below the arithmetic.
check: What do you check first? | *The average batch size | A cache reused for an old text | The start of each prompt
~ why
Guide: The likely cause: the batch is rarely full.
~ note | check
Guide: The check: look at the average batch size before anything else.
see: batching/3
topic: Long prompts never start
> picture | clinic-1-cache-9
~ see
Guide: Long prompts never start.
check: What do you check first? | Caches that were never freed | The new token's position | *The order of the queue
~ why
Guide: The likely cause: a shortest-first queue under steady load.
~ note | fix
Guide: The fix: add an age limit, after which a request goes to the front.
see: batching/4
topic: No hits, with a shared prompt
> picture | clinic-1-cache-10
~ see
Guide: The prefix cache's hit rate is near zero, with a long shared system prompt.
check: What do you check first? | The bytes read per step | *The start of each prompt | The average batch size
~ why
Guide: The likely cause: something at the very start differs between requests. It can be a date, a request id, or a user's name.
~ note | fix
Guide: The fix: move everything that varies to the end of the prompt.
see: paging/4
topic: From scratch every turn
> picture | clinic-1-cache-11
~ see
Guide: A multi-turn conversation prefills from scratch every turn.
check: What do you check first? | *The token ids of the earlier turns | How requests are admitted | Other requests' prefills
~ why
Guide: The likely cause: the earlier turns are re-rendered slightly differently each time, by one space or one line break.
Guide: The token ids must be identical.
see: paging/3
topic: Hits collapse under load
> picture | clinic-1-cache-12
~ see
Guide: The prefix cache's hit rate collapses under load.
check: What do you check first? | The token ids of the earlier turns | The start of each prompt | *Stored prefixes that are dropped
~ why
Guide: The likely cause: stored prefixes are being dropped to make room for running sequences, then recomputed.
~ note | fix
Guide: The fix: more memory, or fewer distinct prefixes.
see: paging/3
`);
