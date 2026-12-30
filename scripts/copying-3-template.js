// Post-training by copying, the third story: how a conversation is marked up as one sequence, and what a new marker needs.
// Every number is from chapter 4, section 2, "The chat template".
PLAY.add('copying-3-template', `
# Who is speaking? The chat template | card: The chat template
source: ch04_post_training.md, section 2 "Supervised fine-tuning"

topic: One sequence, several speakers
> picture | several-speakers
~ pieces | @reads
Guide: The model reads one sequence of tokens, and a conversation is several pieces of text from different speakers.
~ marks | @mark
Guide: Something has to mark who is speaking and where each turn ends, or the model cannot tell an instruction from a reply. That scaffold is the chat template.
topic: The plainest layout
> picture | plain-layout
~ none | @GPT-2
Guide: GPT-2 small has none. It has a single special token, the end-of-text token, which separated documents in its training data.
~ layout | @layout
Guide: So you choose a layout yourself. The plainest one is the prompt, then the reply, then the end-of-text token.
~ words | @ordinary
Guide: The words "Question" and "Answer" are ordinary text, and they do the work of role markers.
topic: Markers of their own
> picture | reserved-markers
~ chat | @chat
Guide: A model built for chat, like Qwen3, has reserved tokens for this. Each marker is a single token that never appears in ordinary text.
~ long | @several
Guide: Ordinary words are weaker. Each is several tokens long.
~ typed | @type
Guide: And a user can type them, so the model cannot tell a real marker from a quoted one.
topic: The token that says stop
> picture | end-of-turn
~ emit | @matters
Guide: The end-of-turn token matters most. The model learns to emit it when its answer is complete, and the serving code stops generating when it appears.
~ guess | @never
= What does a model do that never learned this token? | It stops early | It talks forever
~ forever | @forever
Guide: It talks forever.
~ differ | @template
Guide: And if the serving code uses a different template from the one in training, the answers get quietly worse. This is one of the most common deployment bugs.
topic: A new token needs a row
> picture | new-rows
~ tokens | @GPT-2
Guide: Say GPT-2 small should get three reserved tokens: for the user, for the assistant, and for the end of a turn. Each gets the next free id.
~ read | @rows
Guide: The model knows an id only through rows of numbers. So the embedding table grows by three rows, and the model can read the tokens.
~ write | @write
Guide: It must also be able to write them, and the final layer gives a score only to a token that has a row there. In GPT-2 small, the final layer's matrix is the embedding table itself. So the same three rows serve both.
door: calculator | added-rows
math: To count the numbers that were added, press Show the math.
topic: How should a new row start?
> picture | row-start
~ confident | @confident
Guide: Take a position where the model is confident. Its top choice has 95%.
~ guess | @random
= The new row starts as large random numbers, and by bad luck its token scores high. What is left for the top choice? | 94% | 2%
~ random | @takes
Guide: Only 2%. The new token takes 98%, and the first gradients are spent undoing the damage.
~ average | @average
Guide: So set each new row to the average of all the existing rows. Then the new token gets 0.6%, and the top choice keeps 94%.
door: derivation | row-scores
math: To see the scores behind this, press Show the math.
topic: What goes wrong afterwards
> picture | marker-trouble
~ frozen | @embedding
Guide: If the embedding table is frozen during training, the new rows stay at their starting values. The model never learns what the tokens mean.
~ fake | @marker
Guide: If a user types the marker, and the serving code reads it as the real token, the user can end their own turn and write a fake assistant turn. So user text must be tokenized as plain text.
~ recap | @answer
say aloud: What is the end-of-turn token for? || The model emits it when its answer is complete, and the serving code stops generating there.
~ open
leaves open: The conversation is now one sequence. Which of its tokens should the model learn to write?
topic: Set the new row yourself
> picture | row-yourself
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    'added-rows': `<p>GPT-2's ids run from 0 to 50,256, so the new tokens become 50,257, 50,258 and 50,259.</p>
      <table><tr><th></th><th>Shape of the embedding table</th><th>Numbers</th></tr><tr><td>Before</td><td>50,257 × 768</td><td>38,597,376</td></tr><tr><td>After</td><td>50,260 × 768</td><td>38,599,680</td></tr><tr><td>Added</td><td>3 × 768</td><td>2,304</td></tr></table>
      <p>In a model that keeps the two matrices separate, each new token needs two rows, one in each.</p>
      <p class="mute">Chapter 4, section 2, "Adding special tokens to a model that lacks them".</p>`,
    'row-scores': `<p>A vocabulary of four, at a position where the model is confident. The scores of the four existing tokens are 5, 2, −1 and −6.</p>
      <table><tr><th></th><th>Score of the new token</th><th>Its probability</th><th>Left for the top choice</th></tr><tr><td>Before the new token is added</td><td></td><td></td><td>0.95</td></tr><tr><td>New row set to the average</td><td>0, the average of the four</td><td>0.006</td><td>0.94</td></tr><tr><td>New row random and large</td><td>9, by bad luck</td><td>0.98</td><td>0.02</td></tr></table>
      <p>If the top choice is the true token, the loss there jumps from 0.05 to 4.0.</p>
      <p class="mute">Chapter 4, section 2, "Adding special tokens to a model that lacks them".</p>`,
  },
});
