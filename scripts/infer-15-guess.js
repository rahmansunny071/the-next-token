// Inference, the fifteenth story: a small model guesses, the large one checks. Chapter 7, section 9.
PLAY.add('infer-15-guess', `
# Guess first, then check | card: Speculative decoding
source: ch07_inference.md, section 9 "Speculative decoding"

topic: Waiting for the token before
> picture | sp-wait
~ chain | @cannot
Guide: A token cannot be started until the one before it exists. So each one waits for its own read of the weights.
~ idle | @idle
Guide: Meanwhile, nearly all of the arithmetic is idle.
~ prefill | @several
Guide: And checking several tokens in one pass reads the weights only once. It is a small prefill.
topic: A small model guesses
> picture | sp-draft
~ text | @let
Guide: So let a cheap model guess ahead. Here is a text: def add, a, b.
~ four | @draft
Guide: The draft model proposes four tokens, one after another. They say: return a minus b.
topic: The large model checks
> picture | sp-check
~ five | @large
Guide: The large model takes the end of the text and all four guesses, in one pass. After every token, it says what it would have written.
~ two | @accepted
Guide: It would have written return, and a. Both are accepted.
~ plus | @plus
Guide: In the third place it would have written plus. So minus is rejected, and plus is taken.
~ count | @three
Guide: One pass of the large model gave three tokens: return, a, plus.
topic: Why b is thrown away
> picture | sp-away
~ right | @The
= The right code is a plus b, and b was guessed. Can it stay? | Yes | No
~ wrong | @No
Guide: No. The answer after it was computed for a text with a minus in it, and that text no longer exists.
~ free | @plus
Guide: But the plus is free. The large model worked it out in the same pass. So a round always gives at least one correct token.
~ cut | @cache
Guide: In the cache, the rows of the minus and the b are cut off.
topic: The same text, sooner
> picture | sp-same
~ time | @Qwen3-4B
Guide: For Qwen3-4B, this round takes 3.8 milliseconds. Three plain steps take 8.1.
~ exact | @same
Guide: And the text is the same as the large model would have written alone. No quality is lost.
~ expect | @accepted
Guide: If 70% of the guesses are accepted, four guesses give 2.8 tokens for each pass of the large model.
door: formula | expected
door: derivation | exact
math: To see the expected tokens, and why the result is exact, press Show the math.
topic: When it helps
> picture | sp-when
~ code | @Code
Guide: Code has many tokens that its rules force, so guesses are often right. Open text is harder to guess.
~ copy | @copies
Guide: And when the answer copies from the prompt, the prompt itself can be the draft.
~ crowd | @batch
Guide: It competes with a large batch, because both use the idle arithmetic. When a server is full, guesses take work from other requests.
~ light | @light
Guide: So it is for quick answers, when the load is light.
~ recap | @Why
say aloud: Why does speculative decoding help least on a busy server? || It uses idle arithmetic, and a large batch has already used that up.
~ open
leaves open: Decode now gets more from each read. What about a prompt of many thousands of tokens?
door: calculator | length
math: To see how many guesses are best, press Show the math.
topic: Be the draft model yourself
> picture | sp-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    expected: `<p>Each proposal is accepted with probability α. Of <i>k</i> proposals, the first <i>j</i> are all accepted with probability α<sup><i>j</i></sup>, and each round gives one token for free:</p>
      <div class="math">1 + α + α<sup>2</sup> + … + α<sup><i>k</i></sup> = <span class="frac"><span>1 − α<sup><i>k</i>+1</sup></span><span>1 − α</span></span></div>
      <p>With α = 0.7 and <i>k</i> = 4:</p><div class="math">(1 − 0.168) / 0.3 = 2.8</div>
      <p>If a draft token costs a tenth of a target pass, the speed-up is</p>
      <div class="math">2.8 / (4 × 0.1 + 1) = 2.0</div>
      <p class="mute">Chapter 7, section 9, "The arithmetic".</p>`,
    exact: `<p>When tokens are sampled, a proposed token <i>x</i> has draft probability <i>q</i>(<i>x</i>) and target probability <i>p</i>(<i>x</i>). Accept it with probability</p>
      <div class="math">min(1, <i>p</i>(<i>x</i>) / <i>q</i>(<i>x</i>))</div>
      <p>On a rejection, sample from what the draft under-proposed, in proportion to max(0, <i>p</i> − <i>q</i>).</p>
      <p>If the draft gave 0.3 and the target gives 0.6, the token is always accepted. If the draft gave 0.8 and the target 0.6, it is accepted three times in four.</p>
      <p class="mute">Chapter 7, section 9, "The procedure".</p>`,
    length: `<p>Proposal <i>j</i> is only reached with probability α<sup><i>j</i></sup>, and it is paid for regardless. At α = 0.75, with a draft token at 0.1 of a pass, the speed-up rises to 2.19 at <i>k</i> = 5, and then falls.</p>
      <p class="mute">Chapter 7, section 9, "The arithmetic".</p>`,
  },
});
