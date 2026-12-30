// Post-training by copying, the fourth story: how one conversation becomes a row that the training step can use.
// Every number is from chapter 4, section 2, "From a conversation to a training row".
PLAY.add('copying-4-row', `
# From a conversation to a training row | card: The training row
source: ch04_post_training.md, section 2 "Supervised fine-tuning"

topic: Eight tokens
> picture | row-tokens
~ string | @conversation
Guide: Take one conversation in the plain layout. The template makes it one string, ending in the end marker.
~ cut | @tokenizer
Guide: The tokenizer turns the string into tokens. Here it is one word for each token, to keep it readable. That makes eight.
topic: Who wrote each token?
> picture | row-mask
~ mask | @token,
Guide: Beside each token, keep one value, yes or no: did the assistant write it? That list is the mask.
~ guess | @marker
= Who wrote the end marker? | The user | The template | The assistant
~ three | @last
Guide: It counts as written by the assistant. So the last three tokens are the assistant's: "Paris", the full stop, and the end marker.
topic: Shift by one
> picture | row-shift
~ shift | @next
Guide: As in pretraining, the target at each position is the token that comes next. Eight tokens give seven pairs of input and target.
~ target | @target,
Guide: The mask shifts with the targets. What counts is who wrote the target, not who wrote the input.
topic: Blank the rest
> picture | row-blank
~ blank | @replaced
Guide: Every target that the assistant did not write is replaced by minus 100, a value that the loss skips.
~ graded | @graded
Guide: So having read up to "Answer", the model is graded on saying "Paris". Having read "Paris", it is graded on the full stop.
~ stop | @stop
Guide: And having read the full stop, it is graded on the end marker. That is how the model learns to stop.
~ never | @Nowhere
Guide: Nowhere is it trained to produce the user's words, or the word "Answer", which the template supplies.
door: derivation | all-targets
math: To see every target of this row, press Show the math.
topic: Rows of different lengths
> picture | row-padding
~ pad | @lengths
Guide: Rows in a batch have different lengths, so the shorter ones are filled out with a padding token. Its targets are minus 100 too.
~ reuse | @GPT-2
Guide: GPT-2 small has no padding token, so its end-of-text token is used again. That is safe only because those positions are never graded.
topic: A conversation that is too long
> picture | row-long
~ limit | @row
Guide: A row of GPT-2 small holds at most 1,024 tokens. Say a conversation has 1,500, and its final answer is 200 of them.
~ guess | @cut
= Where do you cut? | From the start | From the end
~ start | @start
Guide: From the start, at a turn boundary. The answer stays, with the 824 tokens before it.
~ end | @end
Guide: Cutting from the end removes the answer and its end marker, the only graded tokens. The row then teaches nothing, or an answer that never stops.
~ whole | @spread
Guide: And a conversation is not spread over several rows. A piece that begins in the middle would grade an answer without its question.
door: calculator | long-row
math: To see the count, and the other choices, press Show the math.
topic: A row with nothing to grade
> picture | row-empty
~ none | @cutting
Guide: After cutting, a row can end up with no assistant tokens. It still costs a forward and a backward pass, and it adds nothing to the loss. So such rows are filtered out.
~ recap | @answer
say aloud: Why is the end marker graded? || Because that is how the model learns to stop.
~ open
leaves open: The question is not graded. Does the model still read it?
topic: Mark the graded tokens yourself
> picture | row-yourself-mask
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    'all-targets': `<table><tr><th>The model has read up to</th><th>The token that comes next</th><th>Did the assistant write it?</th><th>Target used in training</th></tr>
      <tr><td>Question:</td><td>Capital</td><td>no</td><td>−100</td></tr><tr><td>Capital</td><td>of</td><td>no</td><td>−100</td></tr><tr><td>of</td><td>France?</td><td>no</td><td>−100</td></tr><tr><td>France?</td><td>Answer:</td><td>no</td><td>−100</td></tr>
      <tr><td>Answer:</td><td>Paris</td><td><b>yes</b></td><td>Paris</td></tr><tr><td>Paris</td><td>.</td><td><b>yes</b></td><td>.</td></tr><tr><td>.</td><td>end marker</td><td><b>yes</b></td><td>end marker</td></tr></table>
      <p>The input is the row without its last token, and the targets are the row without its first.</p>
      <p class="mute">Chapter 4, section 2, "From a conversation to a training row".</p>`,
    'long-row': `<div class="math">1,024 − 200 = 824 tokens before the answer</div>
      <table><tr><th>What is done</th><th>When it is the right one</th></tr><tr><td>Drop the row</td><td>Few rows are too long</td></tr><tr><td>Cut from the start: keep the system prompt and the most recent turns</td><td>The final answer depends mostly on recent turns</td></tr><tr><td>Split by turns: several rows, each ending in one assistant turn, and only that turn is graded</td><td>Every assistant turn is worth teaching</td></tr><tr><td>Keep the row and shrink the batch, with gradient accumulation</td><td>The row fits the maximum length, and it is memory that ran out</td></tr></table>
      <p>If a whole batch had nothing to grade, the loss would be zero divided by zero, which is "not a number".</p>
      <p class="mute">Chapter 4, section 2, "From rows to a batch: three cases that come up".</p>`,
  },
});
