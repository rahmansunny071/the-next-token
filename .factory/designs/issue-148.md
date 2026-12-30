# Script: Who is speaking? The chat template (#148)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch04_post_training.md, section 2 "Supervised fine-tuning". The last column gives the lines in that file.
Story: `#template`, after `#demonstrations`.

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. One sequence, several speakers** | | line 151 |
| 1 | The model reads one sequence of tokens, and a conversation is several pieces of text from different speakers. | opens with the picture `several-speakers`, pieces |  |
| 2 | Something has to mark who is speaking and where each turn ends, or the model cannot tell an instruction from a reply. That scaffold is the chat template. | marks |  |
| | **2. The plainest layout** | | lines 153 to 160 |
| 3 | GPT-2 small has none. It has a single special token, the end-of-text token, which separated documents in its training data. | opens with the picture `plain-layout`, none |  |
| 4 | So you choose a layout yourself. The plainest one is the prompt, then the reply, then the end-of-text token. | layout |  |
| 5 | The words "Question" and "Answer" are ordinary text, and they do the work of role markers. | words |  |
| | **3. Markers of their own** | | lines 162 to 171, 177 |
| 6 | A model built for chat, like Qwen3, has reserved tokens for this. Each marker is a single token that never appears in ordinary text. | opens with the picture `reserved-markers`, chat |  |
| 7 | Ordinary words are weaker. Each is several tokens long. | long |  |
| 8 | And a user can type them, so the model cannot tell a real marker from a quoted one. | typed |  |
| | **4. The token that says stop** | | line 173 |
| 9 | The end-of-turn token matters most. The model learns to emit it when its answer is complete, and the serving code stops generating when it appears. | opens with the picture `end-of-turn`, emit |  |
| 10 | *Guess:* What does a model do that never learned this token? | guess |  |
| 11 | It talks forever. | forever |  |
| 12 | And if the serving code uses a different template from the one in training, the answers get quietly worse. This is one of the most common deployment bugs. | differ |  |
| | **5. A new token needs a row** | | lines 177 to 195 |
| 13 | Say GPT-2 small should get three reserved tokens: for the user, for the assistant, and for the end of a turn. Each gets the next free id. | opens with the picture `new-rows`, tokens |  |
| 14 | The model knows an id only through rows of numbers. So the embedding table grows by three rows, and the model can read the tokens. | read |  |
| 15 | It must also be able to write them, and the final layer gives a score only to a token that has a row there. In GPT-2 small, the final layer's matrix is the embedding table itself. So the same three rows serve both. | write |  |
| 16 | *Math:* To count the numbers that were added, press Show the math. | door: added-rows |  |
| | **6. How should a new row start?** | | lines 197 to 209 |
| 17 | Take a position where the model is confident. Its top choice has 95%. | opens with the picture `row-start`, confident |  |
| 18 | *Guess:* The new row starts as large random numbers, and by bad luck its token scores high. What is left for the top choice? | guess |  |
| 19 | Only 2%. The new token takes 98%, and the first gradients are spent undoing the damage. | random |  |
| 20 | So set each new row to the average of all the existing rows. Then the new token gets 0.6%, and the top choice keeps 94%. | average |  |
| 21 | *Math:* To see the scores behind this, press Show the math. | door: row-scores |  |
| | **7. What goes wrong afterwards** | | lines 173, 213, 229 to 232 |
| 22 | If the embedding table is frozen during training, the new rows stay at their starting values. The model never learns what the tokens mean. | opens with the picture `marker-trouble`, frozen |  |
| 23 | If a user types the marker, and the serving code reads it as the real token, the user can end their own turn and write a fake assistant turn. So user text must be tokenized as plain text. | fake |  |
| 24 | *Say aloud:* What is the end-of-turn token for? *Answer:* The model emits it when its answer is complete, and the serving code stops generating there. | recap |  |
| 25 | *What this leaves open:* The conversation is now one sequence. Which of its tokens should the model learn to write? | open |  |
| | **8. Set the new row yourself** | | lines 204 to 209 |
| 26 | *Math:* All the math of this story is under Show the math. | opens with the picture `row-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: the second choice for a new row (the average of the rows of the words it stands for), how often a new row is updated, spare reserved tokens, and what training the whole embedding table adds beside LoRA. They answer questions that the story does not raise.
