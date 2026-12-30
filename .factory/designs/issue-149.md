# Script: From a conversation to a training row (#149)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch04_post_training.md, section 2 "Supervised fine-tuning". The last column gives the lines in that file.
Story: `#row`, after "Who is speaking? The chat template".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Eight tokens** | | lines 235 to 241 |
| 1 | Take one conversation in the plain layout. The template makes it one string, ending in the end marker. | opens with the picture `row-tokens`, string |  |
| 2 | The tokenizer turns the string into tokens. Here it is one word for each token, to keep it readable. That makes eight. | cut |  |
| | **2. Who wrote each token?** | | lines 243 to 254 |
| 3 | Beside each token, keep one value, yes or no: did the assistant write it? That list is the mask. | opens with the picture `row-mask`, mask |  |
| 4 | *Guess:* Who wrote the end marker? | guess |  |
| 5 | It counts as written by the assistant. So the last three tokens are the assistant's: "Paris", the full stop, and the end marker. | three |  |
| | **3. Shift by one** | | lines 256 to 258 |
| 6 | As in pretraining, the target at each position is the token that comes next. Eight tokens give seven pairs of input and target. | opens with the picture `row-shift`, shift |  |
| 7 | The mask shifts with the targets. What counts is who wrote the target, not who wrote the input. | target |  |
| | **4. Blank the rest** | | lines 258 to 270 |
| 8 | Every target that the assistant did not write is replaced by minus 100, a value that the loss skips. | opens with the picture `row-blank`, blank |  |
| 9 | So having read up to "Answer", the model is graded on saying "Paris". Having read "Paris", it is graded on the full stop. | graded |  |
| 10 | And having read the full stop, it is graded on the end marker. That is how the model learns to stop. | stop |  |
| 11 | Nowhere is it trained to produce the user's words, or the word "Answer", which the template supplies. | never |  |
| 12 | *Math:* To see every target of this row, press Show the math. | door: all-targets |  |
| | **5. Rows of different lengths** | | line 272 |
| 13 | Rows in a batch have different lengths, so the shorter ones are filled out with a padding token. Its targets are minus 100 too. | opens with the picture `row-padding`, pad |  |
| 14 | GPT-2 small has no padding token, so its end-of-text token is used again. That is safe only because those positions are never graded. | reuse |  |
| | **6. A conversation that is too long** | | lines 276 to 289 |
| 15 | A row of GPT-2 small holds at most 1,024 tokens. Say a conversation has 1,500, and its final answer is 200 of them. | opens with the picture `row-long`, limit |  |
| 16 | *Guess:* Where do you cut? | guess |  |
| 17 | From the start, at a turn boundary. The answer stays, with the 824 tokens before it. | start |  |
| 18 | Cutting from the end removes the answer and its end marker, the only graded tokens. The row then teaches nothing, or an answer that never stops. | end |  |
| 19 | And a conversation is not spread over several rows. A piece that begins in the middle would grade an answer without its question. | whole |  |
| 20 | *Math:* To see the count, and the other choices, press Show the math. | door: long-row |  |
| | **7. A row with nothing to grade** | | line 291 |
| 21 | After cutting, a row can end up with no assistant tokens. It still costs a forward and a backward pass, and it adds nothing to the loss. So such rows are filtered out. | opens with the picture `row-empty`, none |  |
| 22 | *Say aloud:* Why is the end marker graded? *Answer:* Because that is how the model learns to stop. | recap |  |
| 23 | *What this leaves open:* The question is not graded. Does the model still read it? | open |  |
| | **8. Mark the graded tokens yourself** | | lines 243 to 270 |
| 24 | *Math:* All the math of this story is under Show the math. | opens with the picture `row-yourself-mask` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: why a whole batch of rows with nothing to grade gives "not a number" (the last topic of the next story shows it), and the table of who wrote each token, which the picture shows.
