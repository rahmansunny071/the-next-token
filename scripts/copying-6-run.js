// Post-training by copying, the sixth story: one loss for a batch, the first loss, and a whole run in both kinds of row.
// Every number is from chapter 4, section 2, "Over a batch: one loss, one update" and "One step, and one run".
PLAY.add('copying-6-run', `
# One run of supervised fine-tuning | card: One run
source: ch04_post_training.md, section 2 "Supervised fine-tuning"

topic: One loss for the batch
> picture | sft-batch-loss
~ rows | @batch
Guide: A step takes a batch of rows and makes one update. Take every graded position in the batch, add their losses, and divide by how many there are.
~ sum | @France
Guide: The France row has 3 graded positions, with an average loss of 1.21. The other row has a reply of 200 tokens, with an average of about 1.5.
~ vote | @Together
Guide: Together the loss is 1.50, almost the same as the loss of the long row. Every graded token has one vote.
door: derivation | batch-loss
math: To see the sums, press Show the math.
topic: Look at the first loss
> picture | sft-first-loss
~ scale | @untrained
= An untrained GPT-2 small starts at a loss of 10.82. Where should this run start? | Near 11 | Between 1 and 3 | Near 0
~ normal | @Between
Guide: Between about 1 and 3. The model already predicts most of the reply, and is mainly missing the format.
~ high | @Near
Guide: Near 10.8, the pretrained weights were not loaded, or the tokens do not match the vocabulary.
~ low | @Near
Guide: Near 0, the answer is leaking, or almost nothing is being graded. Check the mask and the shift by one.
~ fall | @fall
Guide: The loss will not fall far. A run that goes from 1.2 to 0.8 has worked.
door: derivation | first-loss
math: To see where 10.82 comes from, press Show the math.
topic: Paid per token read
> picture | sft-graded-share
~ row | @tokens
Guide: A row of 100 tokens with a reply of 30 costs a pass over all 100, and gives 30 graded positions. The graded share is 30%.
~ five | @exchanges
Guide: Take five exchanges. As one row they cost 500 tokens. As five rows, each with the turns before it, they cost 1,500, for the same 150 graded positions.
~ cut | @context
Guide: But never cut away context that the reply depends on. Then the model is trained to guess.
door: derivation | share
math: To see the two counts, press Show the math.
topic: The step is the one from pretraining
> picture | sft-step
~ step | @batch
Guide: Take a batch, set the learning rate, run the forward pass, the loss and the backward pass, clip the gradient, and update with AdamW.
~ only | @difference
Guide: The only difference is in the targets: the blanked positions are skipped.
topic: The run, with one exchange in each row
> picture | sft-run-single
~ data | @conversations
Guide: Take GPT-2 small and 10,000 conversations of about 100 tokens, with 30 of them graded.
~ steps | @rows
Guide: With 16 rows in a batch, one pass over the data is 625 steps. Three passes are 1,875 steps.
~ total | @processed
Guide: The tokens processed come to 3 million, about 800 times fewer than in the pretraining run. So this takes minutes, where pretraining took days.
door: derivation | the-run
math: To see every number of the run, press Show the math.
topic: The same run, with five exchanges in each row
> picture | sft-run-multi
~ same | @same
Guide: The number of steps is the same, because steps count rows, and there are still 10,000.
~ work | @five
Guide: Each step is five times the work, and needs five times the memory for its batch.
~ follow | @follow-ups
Guide: But only this run teaches follow-ups. 40,000 of its 50,000 replies were written with earlier turns to look back at.
door: derivation | both-runs
math: To see both runs side by side, press Show the math.
topic: Packing is not multi-turn
> picture | sft-packing
~ pack | @unrelated
Guide: Packing puts whole, unrelated conversations into one row, until it is nearly full. Here about ten fit under 1,024, so the run takes ten times fewer steps.
~ closed | @France
Guide: Looking back at the France exchange never helps to predict "Jupiter". So the model learns that what came before an end marker is a closed topic.
~ turns | @multi-turn
Guide: In a multi-turn row, the later answer cannot be predicted without the earlier turns. Packing saves computation. Only multi-turn rows teach a model to hold a conversation.
~ recap | @loss
say aloud: The first loss of your run is 10.8. What happened? || The model behaves as if untrained. The pretrained weights were not loaded, or the tokens do not match the vocabulary.
~ open
leaves open: What can such a run destroy, and how is that prevented?
door: derivation | packed
math: To see the packed run, press Show the math.
topic: Set up a run yourself
> picture | sft-run-yourself
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    'batch-loss': `<table><tr><th>Row</th><th>Graded positions</th><th>Sum of their losses</th><th>Average per graded position</th></tr>
      <tr><td>"Capital of France?"</td><td>3</td><td>3.62</td><td>1.21</td></tr><tr><td>A row whose reply is 200 tokens long</td><td>200</td><td>300.0</td><td>1.50</td></tr><tr><td><b>The batch</b></td><td><b>203</b></td><td><b>303.62</b></td><td><b>1.50</b></td></tr></table>
      <div class="math">303.62 / 203 = 1.50</div>
      <p>That one number is backpropagated once, and one update follows. A row with nothing to grade adds zero to both columns.</p>
      <p class="mute">Chapter 4, section 2, "Over a batch: one loss, one update".</p>`,
    'first-loss': `<div class="math">ln <i>V</i> = ln 50,257 = 10.82</div>
      <p>An untrained model gives every token of the vocabulary about the same probability, so its first loss is ln <i>V</i>. This model is already trained, so that number does not apply.</p>
      <p>A fall of 9, as in pretraining, is not on offer.</p>
      <p class="mute">Chapter 4, section 2, "Over a batch: one loss, one update".</p>`,
    share: `<div class="math">graded share = 30 / 100 = 30%</div>
      <p>Five exchanges as five rows, each with the turns before it:</p>
      <div class="math">100 + 200 + 300 + 400 + 500 = 1,500 tokens</div>
      <p>As one row with every assistant turn graded: 500 tokens. Both give 150 graded positions.</p>
      <p class="mute">Chapter 4, section 2, "Over a batch: one loss, one update".</p>`,
    'the-run': `<div class="math">tokens in one batch = 16 × 100 = 1,600</div><div class="math">graded positions in one batch = 16 × 30 = 480</div><div class="math">steps in one pass = 10,000 / 16 = 625</div><div class="math">steps in the run = 3 × 625 = 1,875</div><div class="math">tokens processed = 1,875 × 1,600 = 3 million</div><div class="math">graded positions = 1,875 × 480 = 0.9 million</div>
      <p>The pretraining run of chapter 3 reads 2.5 billion tokens.</p>
      <p class="mute">Chapter 4, section 2, "One step, and one run".</p>`,
    'both-runs': `<table><tr><th></th><th>Single-turn rows</th><th>Multi-turn rows, 5 exchanges</th></tr>
      <tr><td>Rows in the dataset</td><td>10,000</td><td>10,000</td></tr><tr><td>Length of one row</td><td>about 100 tokens</td><td>about 500 tokens</td></tr><tr><td>Graded positions in one row</td><td>30</td><td>150</td></tr><tr><td>Graded share of a row</td><td>30%</td><td>30%</td></tr><tr><td>Tokens in one batch of 16</td><td>1,600</td><td>8,000</td></tr><tr><td>Graded positions in one batch</td><td>480</td><td>2,400</td></tr><tr><td>Steps in the run, 3 passes</td><td>1,875</td><td>1,875</td></tr><tr><td>Tokens processed</td><td>3 million</td><td>15 million</td></tr><tr><td>Graded positions</td><td>0.9 million</td><td>4.5 million</td></tr><tr><td>Replies that are follow-ups</td><td>none</td><td>4 in every row</td></tr></table>
      <p>Rows are padded only to the longest row in their batch, so a batch is 100 or 500 positions wide, and not 1,024.</p>
      <p class="mute">Chapter 4, section 2, "One step, and one run".</p>`,
    packed: `<p>About 10 conversations of 100 tokens fit under 1,024. So 10,000 conversations become 1,000 rows, and a batch of 16 rows holds 160 conversations.</p>
      <p>There are ten times fewer steps for the same data, so the batch size or the learning rate is chosen again.</p>
      <p>A conversation late in the row can look back at the unrelated ones before it. That is usually tolerated, and can be blocked with an attention mask.</p>
      <p class="mute">Chapter 4, section 2, "One step, and one run".</p>`,
  },
});
