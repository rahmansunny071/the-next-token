// Pretraining, the second story: two ways to say a loss so that it means something.
// Every number is from chapter 3, section 1, "Perplexity and bits per byte".
PLAY.add('pretraining-2-perplexity', `
# How unsure is the model? | card: Perplexity and bits per byte
source: ch03_pretraining.md, section 1 "The objective"

topic: Perplexity: a number of choices
> picture | choices
~ loss | @2.3
~ ten | @10
Guide: A model that cannot decide among 10 tokens, and gives each one tenth of the probability, has a loss of 2.3.
~ back | @backwards
Guide: Perplexity runs that backwards. Handed a loss of 2.3, it says: that is what an even 10-way choice would have scored.
~ ends | @certainty
Guide: A perplexity of 1 is certainty. A model that knows nothing has the size of the vocabulary, 50,257 for GPT-2 small. Training pushes the number down.
door: formula | perplexity
math: To see perplexity as a formula, press Show the math.
topic: Choices change from place to place
> picture | plausible
~ once | @upon
Guide: After "Once", almost all the probability goes to "upon". That is one choice.
~ nouns | @hundreds
Guide: After "Once upon a time there was a", hundreds of nouns could follow. Nearly all the rest of the vocabulary has been ruled out.
~ fixed | @fixed
Guide: So the vocabulary is fixed, and the number of choices is how many tokens the model still finds plausible at one position.
topic: What an average hides
> picture | four-steps
~ certain | @certain
~ lost | @100
Guide: Take four predictions from a story. At two of them the model is certain. At the other two it cannot choose among 100 tokens.
= What is the perplexity of this text? | 50.5 | 10 | 100
~ multiply | @multiplies
Guide: It is 10, because uncertainty along a text multiplies. The text could have gone 10,000 ways, and four even 10-way choices also make 10,000.
~ lesson | @mildly
Guide: So a perplexity of 10 does not mean mildly unsure everywhere. The model can be perfect on the easy half of a text, and lost on the hard half.
door: derivation | fourpredictions
math: To see how four predictions make 10, press Show the math.
topic: One word, two tokenizers
> picture | two-tokenizers
~ word | @unbelievable
Guide: Two models are equally good. Both think "unbelievable" has a 1 in 16 chance of coming next.
~ one | @one
Guide: For model A it is one token, so this is one 16-way choice.
~ two | @two
Guide: For model B it is two tokens, and each one has a chance of 1 in 4. A quarter of a quarter is again 1 in 16.
~ scores | @16
Guide: So model A has a perplexity of 16, and model B has 4. Model B did not predict the word any better. It took two easy steps where A took one hard step.
~ track | @comparing
Guide: It is like comparing two runners by minutes per lap, when one runs on a 400-metre track and the other on a 200-metre track.
door: derivation | sixteen
math: To see both perplexities worked out, press Show the math.
topic: A bit is one yes-or-no question
> picture | halving
~ sixteen | @16
Guide: I am thinking of one of 16 equally likely words, and you may only ask yes-or-no questions. The best you can do is to cut the options in half each time.
~ halve | @8
Guide: 8 are left, then 4, then 2, then 1. That took four questions, so 1 in 16 is 4 bits.
~ both | @B
Guide: Model A spent 4 bits on its one token. Model B spent 2 bits on each of its two tokens. The total for the word is the same.
door: formula | bits
math: To see how a loss becomes bits, press Show the math.
topic: Bits per byte
> picture | per-byte
~ letters | @12
Guide: Now divide by something no tokenizer can change. "unbelievable" has 12 letters, and a plain English letter takes one byte. So it is 12 bytes, however it is cut.
~ divide | @4
Guide: 4 bits over 12 bytes is 0.33 bits per byte, for both models. Same word, same probability, same score.
~ compress | @8
Guide: Plain text takes 8 bits per byte. A model at 1 bit per byte could store the same text in one eighth of the space.
topic: One total divided by another
> picture | totals
~ words | @luck
Guide: Say the next word is "luck". It is 4 bytes, and the model spends 6 bits on it.
~ total | @divide
Guide: Add up the bits, add up the bytes, and divide the first total by the second. 10 bits over 16 bytes is 0.63.
~ plain | @average
Guide: The average of the two words' own scores would be 0.92. It lets a 4-byte word count as much as a 12-byte one.
door: derivation | totals
math: To see both ways of averaging, press Show the math.
~ recap | @answer
say aloud: Why can two models with different tokenizers not be compared by perplexity? || Perplexity counts choices per token, and the two models do not agree on what a token is. Bits per byte divides by the bytes, which every model shares.
~ next
leaves open: The model can only be as good as the text it predicts. Where does that text come from?
topic: Cut the word yourself
> picture | cut-the-word
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    perplexity: `<p>With <i>L</i> for the loss:</p>
      <div class="math">perplexity = <i>e</i><sup><i>L</i></sup></div>
      <table><tr><th>What the model does</th><th>Loss</th><th>Perplexity</th></tr>
      <tr><td>Certain of the right token</td><td>0</td><td>1</td></tr>
      <tr><td>An even 10-way choice</td><td>log 10 = 2.3</td><td>10</td></tr>
      <tr><td>Knows nothing, GPT-2 small</td><td>10.82</td><td>50,257</td></tr>
      <tr><td>Knows nothing, Qwen3</td><td>11.93</td><td>151,936</td></tr></table>
      <p class="mute">Chapter 3, section 1, "Perplexity: the loss as a number of choices".</p>`,
    fourpredictions: `<table><tr><th>After</th><th>The model</th><th>Loss</th></tr>
      <tr><td>"Once"</td><td>is certain of "upon"</td><td>0</td></tr>
      <tr><td>"Once upon a time there was a"</td><td>cannot choose among 100 nouns</td><td>4.6</td></tr>
      <tr><td>"happily ever"</td><td>is certain of "after"</td><td>0</td></tr>
      <tr><td>"She named the fox"</td><td>cannot choose among 100 names</td><td>4.6</td></tr></table>
      <p>The average loss is 2.3, so the perplexity is 10. Counted as ways the text could have gone:</p>
      <div class="math">1 × 100 × 1 × 100 = 10,000 = 10 × 10 × 10 × 10</div>
      <p>The plain average of 1 and 100 is 50.5, and it is wrong here, because uncertainty along a text multiplies and does not add.</p>
      <p class="mute">Chapter 3, section 1, "Perplexity: the loss as a number of choices".</p>`,
    sixteen: `<table><tr><th></th><th>Tokens</th><th>Probabilities</th><th>The word</th><th>Perplexity</th></tr>
      <tr><td>Model A</td><td>"unbelievable"</td><td>1/16</td><td>1/16</td><td>16</td></tr>
      <tr><td>Model B</td><td>"unbeliev", "able"</td><td>1/4, 1/4</td><td>1/4 × 1/4 = 1/16</td><td>4</td></tr></table>
      <p>Perplexity is the number of choices per token, and model B has two tokens to spread the same work over.</p>
      <p class="mute">Chapter 3, section 1, "Bits per byte: the loss per unit of text".</p>`,
    bits: `<p>Each yes-or-no question halves what is left, so</p>
      <table><tr><th>Probability</th><th>Bits</th></tr><tr><td>certain</td><td>0</td></tr><tr><td>1 in 2</td><td>1</td></tr><tr><td>1 in 4</td><td>2</td></tr><tr><td>1 in 16</td><td>4</td></tr></table>
      <p>The loss in the training loop uses the natural log, which gives nats. Nats and bits are two units for the same thing, like centimetres and inches:</p>
      <div class="math">bits = loss / ln 2</div>
      <p class="mute">Chapter 3, section 1, "Bits per byte: the loss per unit of text".</p>`,
    totals: `<table><tr><th>Word</th><th>Bits</th><th>Bytes</th><th>Bits per byte</th></tr>
      <tr><td>"unbelievable"</td><td>4</td><td>12</td><td>0.33</td></tr><tr><td>"luck"</td><td>6</td><td>4</td><td>1.5</td></tr>
      <tr><td><b>Both</b></td><td><b>10</b></td><td><b>16</b></td><td><b>0.63</b></td></tr></table>
      <p>The plain average of 0.33 and 1.5 is 0.92. Dividing the totals lets every byte count once.</p>
      <p>When the test text comes from several categories, such as code, news and fiction, the overall figure can be the totals over everything, or the average of the categories. The two differ, and a careful report says which it used.</p>
      <p class="mute">Chapter 3, section 1, "Bits per byte: the loss per unit of text".</p>`,
  },
});
