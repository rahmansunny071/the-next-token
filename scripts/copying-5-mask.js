// Post-training by copying, the fifth story: what the mask changes and what it leaves alone, and the loss with and without it.
// Every number is from chapter 4, section 2, from "What the mask does and does not do" to "How the grading is switched off".
PLAY.add('copying-5-mask', `
# What the mask does, and what it does not | card: The mask
source: ch04_post_training.md, section 2 "Supervised fine-tuning"

topic: The question is still read
> picture | still-read
~ targets | @mask
Guide: The mask is applied to the targets. Nothing is removed from what the model reads.
~ back | @Attention
Guide: At "Answer", the model has to say "Paris". Attention looks back at the question, and that is the only reason "Paris" can be predicted.
~ without | @Without
Guide: Without the question, it could not tell this row from one about Italy.
topic: Two masks, two questions
> picture | two-masks
~ causal | @causal
Guide: The causal mask answers one question: what may this position look at?
~ target | @target
Guide: The target mask answers another: is this position graded?
~ through | @gradient
Guide: The loss at "Paris" also sends its gradient back through attention to the question. So the weights learn to read a question, and are not trained to write it.
topic: Several answers in one pass
> picture | six-graded
~ two | @conversation
Guide: In a conversation with several turns, every assistant turn is graded in the same pass. Here that is six positions, three for each answer.
~ context | @Rome
Guide: The model can say "Rome" only because it can look back at the first exchange.
~ rows | @separate
Guide: Two separate rows would cost two passes, and read the first exchange twice.
topic: A tool call is graded, its result is not
> picture | tool-row
~ row | @tool
= The model calls a tool to get the weather. Which part of this row is not graded? | The call | The result | The final answer
~ result | @program
Guide: The result. A program writes it, and not the model. If it were graded, the model would be trained to make up results and not wait for real ones.
~ call | @call
Guide: The call is graded token by token, and so is the end marker after it. That teaches the model to stop and wait.
~ rule | @exactly
Guide: So grade exactly the tokens that the model will have to produce itself. Everything that someone else supplies is context.
topic: The loss, on fewer positions
> picture | masked-loss
~ costs | @average
Guide: The loss is the average over the graded positions only. So SFT is pretraining with a mask.
~ paris | @Paris
Guide: This model already knows the answer: "Paris" and the full stop cost it little. It has no idea that it should stop there, so the end marker costs 3.
~ mean | @1.21
Guide: The loss is 1.21, and almost all of it comes from the end marker. So the first thing SFT teaches is the format.
door: formula | sft-loss
door: derivation | row-loss
math: To see the loss as a formula, and this row worked out, press Show the math.
topic: The same row without a mask
> picture | unmasked-loss
~ all | @guess
Guide: Nobody can guess that a question will begin with "Capital". The loss there is 9.10.
~ mean | @seven
Guide: Without the mask, the loss would be the average of all seven, 3.63. Most of the training signal would be about guessing questions.
~ next | @inventing
Guide: And the model would learn to go on past its own answer, by inventing the user's next question.
door: derivation | all-seven
math: To see all seven losses, press Show the math.
topic: How the grading is switched off
> picture | switched-off
~ forward | @forward
Guide: In the forward pass, nothing is prevented. There is a loss at every position, and each one is multiplied by its mask value, one or zero.
~ backward | @backward
Guide: In the backward pass, the zero carries through. Those positions ask for no change to any weight.
~ update | @Every
Guide: Every weight is still updated, on every step. The mask changes only what the update is built from.
~ recap | @answer
say aloud: Why is the result of a tool not graded? || A program writes it. If it were graded, the model would be trained to make up results.
~ open
leaves open: This was one row. What does a whole run look like?
topic: Switch the grading yourself
> picture | grading-yourself
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    'sft-loss': `<p>Write the row as tokens <i>x</i><sub>1</sub> to <i>x<sub>n</sub></i>. Let <i>a<sub>t</sub></i> be the mask: 1 if the assistant wrote token <i>x<sub>t</sub></i>, and 0 otherwise. With weights <i>θ</i>:</p>
      <div class="math"><i>L</i><sub>SFT</sub> = − <span class="frac"><span>1</span><span>Σ<sub><i>t</i></sub> <i>a<sub>t</sub></i></span></span> Σ<sub><i>t</i></sub> <i>a<sub>t</sub></i> log <i>p<sub>θ</sub></i>(<i>x<sub>t</sub></i> | <i>x</i><sub>1</sub>, …, <i>x</i><sub><i>t</i>−1</sub>)</div>
      <p>The second sum runs from the second token to the last. Set every <i>a<sub>t</sub></i> to 1 and this is exactly the pretraining loss.</p>
      <p class="mute">Chapter 4, section 2, "The loss is the same, on fewer positions".</p>`,
    'row-loss': `<table><tr><th>The token that comes next</th><th>Probability the model gives it</th><th>Loss</th><th>Mask</th><th>Loss × mask</th></tr>
      <tr><td>Paris</td><td>0.60</td><td>0.51</td><td>1</td><td>0.51</td></tr><tr><td>.</td><td>0.90</td><td>0.11</td><td>1</td><td>0.11</td></tr><tr><td>end marker</td><td>0.05</td><td>3.00</td><td>1</td><td>3.00</td></tr></table>
      <div class="math">(0.51 + 0.11 + 3.00) / 3 = 3.62 / 3 = 1.21</div>
      <p class="mute">Chapter 4, section 2, "The loss is the same, on fewer positions".</p>`,
    'all-seven': `<table><tr><th>The token that comes next</th><th>Probability the model gives it</th><th>Loss</th><th>Mask</th><th>Loss × mask</th></tr>
      <tr><td>Capital</td><td>0.0001</td><td>9.10</td><td>0</td><td>0</td></tr><tr><td>of</td><td>0.018</td><td>4.00</td><td>0</td><td>0</td></tr><tr><td>France?</td><td>0.11</td><td>2.20</td><td>0</td><td>0</td></tr><tr><td>Answer:</td><td>0.0015</td><td>6.50</td><td>0</td><td>0</td></tr><tr><td>Paris</td><td>0.60</td><td>0.51</td><td>1</td><td>0.51</td></tr><tr><td>.</td><td>0.90</td><td>0.11</td><td>1</td><td>0.11</td></tr><tr><td>end marker</td><td>0.05</td><td>3.00</td><td>1</td><td>3.00</td></tr></table>
      <p>Without the mask, all seven losses are added up and divided by 7. That gives 3.63.</p>
      <p class="mute">Chapter 4, section 2, "The loss is the same, on fewer positions".</p>`,
  },
});
