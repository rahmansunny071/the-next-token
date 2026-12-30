// Inference, the fourteenth story: greedy decoding, the beam, penalties and forced formats. Chapter 7, section 8.
PLAY.add('infer-14-beam', `
# The best token is not always the best start | card: Greedy decoding, beam search and constrained decoding
source: ch07_inference.md, section 8 "Sampling"

topic: Always the top token
> picture | be-greedy
~ top | @Greedy
Guide: Greedy decoding takes the most probable token every time.
~ idea | @loop
Guide: On open text it can fall into a loop. I think that is a good idea.
~ again | @again
Guide: Once that is written, the most probable thing to come next is the same phrase again.
~ limit | @limit
Guide: And so it goes on, until the length limit.
topic: Two paths
> picture | be-paths
~ fork | @its
Guide: Here is its other weakness. The first token is A, with 60%, or B, with 40%.
~ best | @Does
= Does the better sequence start with the most probable token? | Yes, it is more probable | Not always
~ after | @Not
Guide: Not always. After A, the best next token has only 30%. After B, it has 90%.
~ end | @twice
Guide: So the sequence that begins with B is twice as probable.
door: formula | paths
math: To see both products, press Show the math.
topic: Keep more than one alive
> picture | be-beam
~ two | @keeps
Guide: Beam search keeps several partial sequences, and not one. Here it keeps two.
~ extend | @extended
Guide: At each step, every one of them is extended, and the best two overall stay.
~ find | @finds
Guide: So it finds the better sequence. A beam of one is exactly greedy.
~ use | @translation
Guide: This suits tasks with one right answer, such as translation. For open text it is too bland, and models are sampled instead.
topic: More ways to edit the scores
> picture | be-edits
~ rep | @draw
Guide: Before the draw, the scores can be edited. A repetition penalty lowers every token that has already appeared.
~ name | @strong
Guide: Too strong, and the model avoids words that it needs, such as a name.
~ bias | @bias
Guide: A logit bias adds a fixed number to chosen tokens, to favour or to forbid them.
~ seed | @seed
Guide: And a seed fixes the random numbers, so the same draw can be repeated.
topic: Forcing a format
> picture | be-format
~ json | @output
Guide: Sometimes the output must be valid JSON, every time.
~ legal | @legally
Guide: Constrained decoding works out which tokens could legally come next, and sets all the others to zero.
~ yes | @yes
Guide: Here only yes or no can follow. The model chooses between them by its own probabilities.
~ right | @The
= The output is always valid. Is it always right? | Yes | No
~ form | @No
Guide: No. The guarantee is about the form, and not about the content.
~ recap | @When
say aloud: When does a beam help, and when does it not? || It helps where there is one right answer, as in translation. For open text it makes the result blander, so models are sampled.
~ open
leaves open: Each token still waits for the one before it. Must it?
topic: Run the beam yourself
> picture | be-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    paths: `<p>The probability of a sequence is the product of its tokens' probabilities:</p>
      <div class="math">A: 0.6 × 0.3 = 0.18</div>
      <div class="math">B: 0.4 × 0.9 = 0.36</div>
      <p>In practice, each candidate is scored by the sum of its tokens' log-probabilities.</p>
      <p class="mute">Chapter 7, section 8, "Greedy and beam search".</p>`,
  },
});
