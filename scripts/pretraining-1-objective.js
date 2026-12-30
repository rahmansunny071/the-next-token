// Pretraining, the first story: what the model is asked to do with text, and the loss that says how well it did.
// Every number is from chapter 3, section 1.
PLAY.add('pretraining-1-objective', `
# What makes the scores good | card: The objective
source: ch03_pretraining.md, "The question" and 1 "The objective"

topic: The text is its own supervision
> picture | own-supervision
~ noise | @noise
Guide: The transformer returns a score for each possible next token. With random weights, those scores are noise.
~ text | @nobody
~ answer | @came
Guide: Something has to make them good. Nobody labels the data for that. At every position, the right answer is the token that actually came next.
~ learns | @spelling
Guide: To get good at this one game, a model has to learn spelling, grammar, facts, arithmetic and how arguments are built. All of them help to predict what comes next.
topic: The loss over a text
> picture | loss-average
~ given | @probability
Guide: At each position, look up the probability the model gave to the token that really came next. Here it gave 0.5, then 0.1, then 0.9.
~ losses | @0.69
~ average | @average
Guide: Each probability becomes a loss: 0.69, 2.30 and 0.11. The loss of the whole text is their average, 1.03.
~ dominates | @bad
Guide: The one bad prediction contributes more than twice as much as the other two together.
door: formula | nll
door: derivation | threelosses
math: To see the average as a formula, press Show the math.
topic: A model that knows nothing
> picture | knows-nothing
~ even | @evenly
Guide: Before any training, the model knows nothing. It spreads probability evenly over the 50,257 tokens of GPT-2 small's vocabulary.
= What is its loss? | 0.69 | 10.82 | 50,257
~ first | @10.82
Guide: The loss is 10.82. It is the logarithm of the size of the vocabulary.
~ check | @check
Guide: Check this number first, in any training run. If a run starts far from it, something is broken before learning has started.
door: derivation | firstloss
math: To see where 10.82 comes from, press Show the math.
topic: The honest answer wins
> picture | honest
~ facts | @suppose
Guide: Suppose that after some context, the next token really is "yes" 70% of the time, and "no" 30% of the time.
= Which model gets the lowest loss? | it says 0.9 for "yes" | it says 0.7 for "yes" | it says 0.5 for "yes"
~ exaggerate | @0.9
~ hedge | @0.5
~ honest | @honest
Guide: A model that exaggerates to 0.9 scores 0.76. One that hedges at 0.5 scores 0.69. The honest 0.7 scores 0.61, and no other number beats it.
~ language | @language
Guide: So the loss is lowest at the true distribution of the data. That is what we mean by a model of language.
door: derivation | honest
math: To see how these losses are made, press Show the math.
topic: A push for every score
> picture | pushes
~ scores | @2
~ probs | @0.665
Guide: Take three tokens with scores 2, 1 and 0. The softmax gives them the probabilities 0.665, 0.245 and 0.090. The first token is the right one.
~ up | @pushed
Guide: It should have had 1. So its score is pushed up, by the 0.335 that is missing.
~ down | @pushed
Guide: The other two wrongly held some of the probability. Their scores are pushed down, by 0.245 and by 0.090.
~ smaller | @0.99
Guide: The worse the prediction, the larger the push. If the right token already had 0.99, its push would be only 0.01.
door: derivation | gradient
math: To see why the pushes are so simple, press Show the math.
topic: A number too big to store
> picture | overflow
~ big | @computer
~ infinity | @infinity
Guide: A computer cannot evaluate this loss as it is written. Scores near 100 are normal, and the softmax turns them into numbers too big to store. The computer stores infinity, and everything after it is useless.
~ peaks | @peaks
Guide: Think of the height difference between two mountain peaks. You could measure each from the centre of the Earth. Or you could stand on one peak and measure from there.
~ shift | @subtract
Guide: So subtract the largest score from every score first. 100, 99 and 98 become 0, minus 1 and minus 2. Only the gaps decide the probabilities, so the answer is the same.
~ rule | @hand
Guide: The rule in code: hand the loss function the scores, never probabilities you computed yourself.
door: derivation | logsumexp
math: To see that the trick is exact, press Show the math.
topic: One pass, a prediction at every position
> picture | teacher-forcing
~ rows | @text
Guide: Take the text "The cat sat on the mat". It gives five training examples, because every position predicts the token after it.
~ true | @true
~ dog | @dog
Guide: Each prediction is made from the true tokens before it, and not from the model's own guesses. Even if the model would have guessed "dog" after "The", the next position is still shown the true "cat". This is called teacher forcing.
~ mask | @mask
Guide: The causal mask stops each position from looking at anything after it. So all five predictions come out of one pass, and none has seen its answer.
~ batch | @32
Guide: A batch of 32 sequences of 2,048 tokens gives about 65,000 training examples in a single pass.
door: derivation | examples
math: To see that count, press Show the math.
~ recap | @answer
say aloud: What should the first loss of GPT-2 small be, and why? || 10.82. A model that knows nothing gives every token the same probability, and the loss of that is the logarithm of the size of the vocabulary.
~ ear | @ear
leaves open: A loss of 2.3 means little to the ear. How can it be said so that it means something?
topic: Push the scores yourself
> picture | push-yourself
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    nll: `<p>Write <i>x<sub>t</sub></i> for the token at position <i>t</i>, <i>x</i><sub>&lt;<i>t</i></sub> for the tokens before it, <i>θ</i> for all the model's parameters together, and <i>n</i> for the length of the text:</p>
      <div class="math"><i>L</i>(<i>θ</i>) = − <span class="frac"><span>1</span><span><i>n</i></span></span> Σ<sub><i>t</i></sub> log <i>p<sub>θ</sub></i>(<i>x<sub>t</sub></i> | <i>x</i><sub>&lt;<i>t</i></sub>)</div>
      <p>The logarithm turns a product of thousands of small numbers into a sum, and the minus sign makes smaller better.</p>
      <p>This is the negative log-likelihood per token. It is also called the cross-entropy.</p>
      <p class="mute">Chapter 3, section 1, "The loss".</p>`,
    threelosses: `<table><tr><th>Position</th><th>Probability <i>p</i> given to the true token</th><th>Loss, −log <i>p</i></th></tr>
      <tr><td>1</td><td>0.5</td><td>0.69</td></tr><tr><td>2</td><td>0.1</td><td>2.30</td></tr><tr><td>3</td><td>0.9</td><td>0.11</td></tr></table>
      <div class="math">(0.69 + 2.30 + 0.11) / 3 = 1.03</div>
      <p class="mute">Chapter 3, section 1, "The loss".</p>`,
    firstloss: `<p>With <i>V</i> tokens in the vocabulary and the probability spread evenly, every token gets 1/<i>V</i>, and every position costs</p>
      <div class="math">− log(1/<i>V</i>) = log <i>V</i></div>
      <table><tr><th></th><th>Vocabulary</th><th>First loss</th></tr>
      <tr><td>GPT-2 small</td><td>50,257</td><td>ln 50,257 = 10.82</td></tr>
      <tr><td>Qwen3</td><td>151,936</td><td>ln 151,936 = 11.93</td></tr></table>
      <p>Qwen3's vocabulary is three times larger and its first loss is only 1.1 higher, because the logarithm grows slowly.</p>
      <p class="mute">Chapter 3, section 1, "The loss".</p>`,
    honest: `<p>If the model says <i>q</i> for "yes", its average loss is the loss of each answer, weighted by how often that answer comes:</p>
      <div class="math">− 0.7 log <i>q</i> − 0.3 log(1 − <i>q</i>)</div>
      <table><tr><th>The model says</th><th>Average loss</th></tr>
      <tr><td>0.5</td><td>0.69</td></tr><tr><td><b>0.7</b></td><td><b>0.61</b></td></tr><tr><td>0.9</td><td>0.76</td></tr></table>
      <p class="mute">Chapter 3, section 1, "The loss".</p>`,
    gradient: `<p>For one position whose true token is <i>y</i>, with scores <i>z</i>, put the softmax into the loss:</p>
      <div class="math"><i>L<sub>t</sub></i> = − log <i>p<sub>y</sub></i> = − <i>z<sub>y</sub></i> + log Σ<sub><i>j</i></sub> <i>e</i><sup><i>z<sub>j</sub></i></sup></div>
      <p>Differentiate with respect to each score <i>z<sub>i</sub></i>. The first term gives −1 for the true token and nothing otherwise. The second gives <i>p<sub>i</sub></i>:</p>
      <div class="math"><span class="frac"><span>∂<i>L<sub>t</sub></i></span><span>∂<i>z<sub>i</sub></i></span></span> = <i>p<sub>i</sub></i> − 1[<i>i</i> = <i>y</i>]</div>
      <p>The gradient is the predicted distribution minus the true one. For the scores (2, 1, 0), with the first token true:</p>
      <div class="math">(0.665 − 1, &nbsp; 0.245, &nbsp; 0.090) = (−0.335, 0.245, 0.090)</div>
      <p>The entries sum to zero, because probability taken from one token goes to the others. The loss here is −ln 0.665 = 0.408.</p>
      <p class="mute">Chapter 3, section 1, "From scores to probabilities, and the gradient".</p>`,
    logsumexp: `<p>The largest 32-bit float is about 3 × 10<sup>38</sup>, and <i>e</i><sup>100</sup> ≈ 2.7 × 10<sup>43</sup> is past it. Take the largest score <i>z*</i> out first:</p>
      <div class="math">log Σ<sub><i>j</i></sub> <i>e</i><sup><i>z<sub>j</sub></i></sup> = <i>z*</i> + log Σ<sub><i>j</i></sub> <i>e</i><sup><i>z<sub>j</sub></i> − <i>z*</i></sup></div>
      <table><tr><th>Score</th><th>Minus the largest</th><th><i>e</i> to that power</th></tr>
      <tr><td>100</td><td>0</td><td>1.000</td></tr><tr><td>99</td><td>−1</td><td>0.368</td></tr><tr><td>98</td><td>−2</td><td>0.135</td></tr></table>
      <p>The sum is 1.503, its log is 0.408, and adding the 100 back gives 100.408. It is exact, because it is only factoring:</p>
      <div class="math"><i>e</i><sup>100</sup> + <i>e</i><sup>99</sup> + <i>e</i><sup>98</sup> = <i>e</i><sup>100</sup> × (1 + 0.368 + 0.135)</div>
      <p>This is the log-sum-exp trick. The log of the true token's probability then comes straight from the scores, and the probability itself is never written down. If it were tiny it would be stored as 0, and the log of 0 is minus infinity.</p>
      <p class="mute">Chapter 3, section 1, "Computing it without overflowing".</p>`,
    examples: `<p>A sequence of <i>n</i> tokens contains <i>n</i> − 1 predictions. The input is the sequence without its last token, and the targets are the sequence without its first:</p>
      <table><tr><th>Input token</th><th>What the model may look at</th><th>Target</th></tr>
      <tr><td>The</td><td>The</td><td>cat</td></tr><tr><td>cat</td><td>The cat</td><td>sat</td></tr><tr><td>sat</td><td>The cat sat</td><td>on</td></tr>
      <tr><td>on</td><td>The cat sat on</td><td>the</td></tr><tr><td>the</td><td>The cat sat on the</td><td>mat</td></tr></table>
      <p>For 32 sequences of 2,048 tokens:</p>
      <div class="math">32 × 2,047 = 65,504 predictions</div>
      <p class="mute">Chapter 3, section 1, "Teacher forcing and the causal mask".</p>`,
  },
});
