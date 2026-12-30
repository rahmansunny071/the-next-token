// The clinic: a symptom, time to choose what to check first, then the likely cause, the check and the fix.
// The cases are chapter 14, section 9. Each choice that is not the cause is the cause of another case.
PLAY.add('clinic-2-tokens', `
# The clinic: rounding, drawing and guessing | card: The clinic: rounding, drawing and guessing
source: ch14_what_went_wrong.md, section 9 "Quantisation, sampling and speculative decoding"

topic: Arithmetic and code get worse
> picture | clinic-2-tokens-1
~ see
Guide: After quantising, benchmarks hold, and arithmetic or code gets worse.
check: What do you check first? | The temperature | What happens at load time | *Your own task
~ why
Guide: The likely cause: the damage is uneven, and averages hide it.
~ note | check
Guide: The check: evaluate on your own task, not only on a general benchmark.
see: four-bits/3
topic: One layer is garbage
> picture | clinic-2-tokens-2
~ see
Guide: After quantising, one layer's output is garbage.
check: What do you check first? | The acceptance rate | *An outlier | The default sampler
~ why
Guide: The likely cause: an outlier set the scale for a whole matrix, so every other weight was rounded to almost nothing.
~ note | fix
Guide: The fix: use finer groups for the scales, or clip the outlier.
see: three-weights/3
topic: Smaller, and no faster
> picture | clinic-2-tokens-3
~ see
Guide: The quantised model is smaller, and no faster.
check: What do you check first? | *What happens at load time | The calibration data | An outlier
~ why
Guide: The likely cause: the serving code dequantises to 16 bits once, at load time. The bytes read per step did not change.
see: three-weights/0
topic: Fine in calibration, worse in use
> picture | clinic-2-tokens-4
~ see
Guide: The quantised model is fine on the calibration inputs, and worse on real ones.
check: What do you check first? | Ties and rounding | The cache after a rejection | *The calibration data
~ why
Guide: The likely cause: the calibration data did not resemble real use, so the scales were fitted to the wrong ranges.
see: four-bits/2
topic: The same phrase, again and again
> picture | clinic-2-tokens-5
~ see
Guide: The same phrase is repeated until the output limit.
check: What do you check first? | An outlier | *The temperature | The cache after a rejection
~ why
Guide: The likely cause: greedy decoding, or a very low temperature, on open-ended text.
~ note | fix
Guide: The fix: use the sampling settings that the model's makers recommend, and cap the output length.
see: beam/0
topic: Nonsense partway through
> picture | clinic-2-tokens-6
~ see
Guide: The output turns into nonsense partway through.
check: What do you check first? | *The temperature | What happens at load time | The acceptance rate
~ why
Guide: The likely cause: a draw from the tail of the distribution. There was no top-p, or a temperature well above 1.
see: sampler/1
topic: Different answers at temperature 0
> picture | clinic-2-tokens-7
~ see
Guide: Temperature 0 gives slightly different answers on different runs.
check: What do you check first? | The calibration data | The default sampler | *Ties and rounding
~ why
Guide: The likely cause: ties and rounding. Batching changes the order of the arithmetic, and the last decimal place moves.
Guide: Then two nearly equal logits swap places.
see: sampler/0
topic: Worse when served
> picture | clinic-2-tokens-8
~ see
Guide: A model that was fine in testing is worse when served.
check: What do you check first? | The acceptance rate | *The default sampler | Ties and rounding
~ why
Guide: The likely cause: the serving stack's default sampler differs from the one used in testing.
Guide: Or the chat template differs.
see: sampler/5
topic: The right form, the wrong answer
> picture | clinic-2-tokens-9
~ see
Guide: Constrained decoding returns valid JSON, with a wrong or empty answer.
check: What do you check first? | *The format in the prompt | An outlier | Arithmetic that is no longer idle
~ why
Guide: The likely cause: the form was forced, and the model had not been heading for it.
~ note | fix
Guide: The fix: ask for the format in the prompt as well.
see: beam/4
topic: Guessing gives no speed-up
> picture | clinic-2-tokens-10
~ see
Guide: Speculative decoding gives no speed-up, or a slow-down.
check: What do you check first? | The calibration data | The temperature | *The acceptance rate
~ why
Guide: The likely cause: the acceptance rate is low for this kind of text, or the draft model is too large.
~ note | check
Guide: The check: measure the acceptance rate, and the draft's cost.
see: guess-ahead/5
topic: Guessing is slower under load
> picture | clinic-2-tokens-11
~ see
Guide: Speculative decoding is faster alone, and slower under load.
check: What do you check first? | The format in the prompt | *Arithmetic that is no longer idle | What happens at load time
~ why
Guide: The likely cause: it competes with batching for arithmetic that is no longer idle.
~ note | fix
Guide: The fix: turn it off above some batch size.
see: guess-ahead/5
topic: Guessing changes the text
> picture | clinic-2-tokens-12
~ see
Guide: With speculative decoding, the output differs from the target model's own.
check: What do you check first? | *The cache after a rejection | Your own task | Arithmetic that is no longer idle
~ why
Guide: The likely cause: a bug, since the method is exact. Usually it is a cache that was not rolled back after a rejection.
Guide: Or the draft and the target have different sampling settings.
see: guess-ahead/4
`);
