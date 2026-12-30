// Fine-tuning in numbers, the first story: where the two halves of an example go in each model. Chapter 6, section 6.
PLAY.add('tuning-1-answers', `
# One method, five models | card: One method, five models
source: ch06_architecture_to_numbers.md, section 6 "Fine-tuning each of them"

topic: The same idea on each
> picture | tun-idea
~ same | @The
Guide: The method of copying is the same for every model. Start from the pretrained weights, show examples, and take a few passes with a low learning rate.
~ halves | @What
Guide: What differs is where the two halves of an example go: the input, and the answer.
topic: BERT-base: a label
> picture | tun-bert
~ in | @BERT-base
Guide: BERT-base reads the whole input through its encoder. The usual job is to classify it.
~ head | @The
Guide: The answer comes from a new small layer on the first token's vector. That layer is the only part that is untrained.
~ one | @How
= How many things does BERT learn from one example? | One | One for each token
~ label | @One
Guide: One: a label for the whole input. So it is fine-tuned on thousands of labelled examples, and for several passes.
door: calculator | head
math: To count the new layer, press Show the math.
topic: T5-base: two sides
> picture | tun-sides
~ in | @T5-base
Guide: T5-base reads the input with its encoder, and its decoder writes the answer.
~ every | @Every
Guide: Every token that the decoder writes is graded. Nothing in the model is new.
topic: GPT-2 small: one sequence
> picture | tun-one
~ seq | @In
Guide: In GPT-2 small the input is the first part of one sequence, and the answer is the rest. Llama 3.2 1B and Qwen3-4B do the same.
~ mask | @So
Guide: So these models need the mask that picks out the tokens of the answer.
~ shape | @BERT
Guide: BERT and T5 do not. Their shape already separates what is read from what is graded.
~ recap | @Why
say aloud: Why does T5 need no mask, when GPT-2 small does? || GPT-2 small has the input and the answer in one sequence. T5 reads with one side and answers with the other.
~ open
leaves open: Can the run even start? How much memory does it take on each model?
topic: Place the example yourself
> picture | tun-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    head: `<p>The classifier multiplies the first token's vector of 768 numbers by one column for each class, and adds one bias for each class.</p>
      <p class="f">768 × 2 + 2 = 1,538 parameters for two classes</p>
      <p>What is graded in one example:</p>
      <table><tr><th>Model</th><th>Graded</th></tr><tr><td>BERT-base</td><td>One label for the whole input</td></tr><tr><td>T5-base</td><td>Every decoder token</td></tr><tr><td>GPT-2 small, Llama 3.2 1B, Qwen3-4B</td><td>The tokens of the answer, picked out by a mask</td></tr></table>
      <p class="mute">Chapter 6, section 6, "What SFT looks like on each".</p>`,
  },
});
