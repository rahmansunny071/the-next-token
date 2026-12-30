// Opening, scene 5. A guess, how wrong it was, and a small step: chapter 0's and chapter 3's own examples.
PLAY.add('opening-5-learning-becomes-arithmetic', `
# Learning becomes arithmetic | card: The loss
source: ch00_preliminaries.md, "The question", 1 "A neuron and a layer", 3 "The loss" and 4 "Gradient descent and the learning rate" · ch02_transformer.md, 3 "Self-attention" and 6 "The feed-forward network: something has to compute" · ch03_pretraining.md, "Overview: what you are learning here", "The question" and 1 "The objective"

topic: A guess, and the right answer
> picture | nextguess
~ feed | @cat
Guide: Give the model "the cat", and it has to predict the next token.
~ bar | @probability
Guide: It gives "sat" a probability of 0.1.
~ truth | @right
Guide: Nobody labels the data. The right answer is the token that actually came next, and here that is "sat".
topic: How wrong, as a single number
> picture | loss
~ name | @loss
Guide: To improve, the model needs "how wrong" as a single number. That number is the loss, and smaller is better.
~ at | 1 | @1
~ at | 0.1 | @0.1
Guide: If the right token gets a probability of 1, the loss is 0. At 0.1 it is 2.30.
= What if the right token gets a probability of only 0.01? | the loss stays about the same | the loss grows | the loss shrinks
~ at | 0.01 | @4.6
Guide: The loss grows to 4.6. Confident mistakes are punished hardest.
door: formula | loss
math: To see the formula for the loss, press Show the math.
topic: What learning can change
> picture | weights
~ turn | @much
Guide: The model computes with weights. A weight is a number that says how much an input counts, and in which direction.
~ random | @random
~ count | @124
Guide: The weights start out random. GPT-2 small has 124 million numbers for learning to adjust.
door: formula | neuron
math: To see what a weight does to its input, press Show the math.
topic: A small step down
> picture | hill
~ show | @height
Guide: Imagine the loss as a landscape. The weights say where you stand, and the height is the loss.
~ slope | @slope
~ step | @move
Guide: You cannot see the landscape, but you can feel the slope where you stand. So move every weight a little against its slope.
~ steps | @repeat
Guide: Then measure the slope again at the new position, and repeat. The loss goes down.
= What if the step is too large? | it gets down sooner | it lands higher on the far side | nothing changes
~ over | @jumps
Guide: It jumps across the bowl and lands higher on the far side than where it started.
door: formula | step
door: derivation | bowl
math: To see the rule for one step, press Show the math.
topic: What the weights are arranged to do
> picture | gather
~ ask | @it
Guide: Take "The cat sat on the mat because it was tired." The vector for "it" does not know what "it" refers to.
~ collect | @collects
Guide: With attention, each position collects what it needs from the others. Here "it" collects information from "cat".
~ process | @feed-forward
~ write | @new
Guide: The feed-forward network then works on each position by itself. What it writes is new.
~ both
Guide: Attention brings the ingredients together, and the feed-forward network recognises what they add up to and writes down the consequence.
door: formula | gather
math: To see both parts as formulas, press Show the math.
topic: Reading becomes learning
> picture | cycle
~ light | 0 | @predict
~ light | 1 | @measure
~ light | 2 | @adjust
Guide: Predict the next token, measure how wrong you were, adjust.
~ push | @up
Guide: Each time, the right token's score is pushed up, and every other score is pushed down.
~ run | @million
Guide: Run that step a million times on a trillion tokens, and reading has become learning.
door: derivation | push
math: To see how far each score is pushed, press Show the math.
~ needs | @answer
say aloud: What does learning from examples need? || A function with adjustable numbers in it, a measure of how wrong it is, and a procedure for changing the numbers.
topic: Where to go from here
> picture | places
~ enter | 0 | @reading
~ enter | 1 | @tasks
~ enter | 2 | @feedback
~ enter | 3 | @deployed
leaves open: Reading, carrying out tasks, feedback, deployed. Each stage has stories of its own. Which one would you enter first?
`, {
  doors: {
    push: `<p>The model gives every token a score <i>z</i>, and the scores become probabilities <i>p</i>. The slope of the loss for the score of token <i>i</i> is</p>
      <div class="math">∂<i>L</i>/∂<i>z<sub>i</sub></i> = <i>p<sub>i</sub></i> − 1 for the right token, and <i>p<sub>i</sub></i> for every other token</div>
      <p>A step goes against the slope. So the right token's score goes up by how much probability it was missing, and every other score goes down in proportion to the probability it wrongly received.</p>
      <p>An example: scores of 2, 1 and 0 give 0.665, 0.245 and 0.090. If the first is the right token, the slopes are −0.335, 0.245 and 0.090. They sum to zero.</p>
      <p class="mute">Chapter 3, section 1, "From scores to probabilities, and the gradient".</p>`,
    gather: `<p>With attention, position <i>i</i> takes a blend of the values <i>v</i>. <i>A<sub>ij</sub></i> is the weight it gives to position <i>j</i>, and its weights sum to 1:</p>
      <div class="math">out<sub>i</sub> = Σ<sub>j</sub> <i>A<sub>ij</sub></i> <i>v<sub>j</sub></i></div>
      <p>The feed-forward network then works on one position's vector <i>x</i>:</p>
      <div class="math">FFN(<i>x</i>) = ReLU(<i>x</i> <i>W</i><sub>1</sub> + <i>b</i><sub>1</sub>) <i>W</i><sub>2</sub> + <i>b</i><sub>2</sub>, &nbsp; ReLU(<i>z</i>) = max(0, <i>z</i>)</div>
      <p class="mute">Chapter 2, sections 3 and 6.</p>`,
    neuron: `<p>Each input <i>x</i> is multiplied by its weight <i>w</i>, and the results are added, with a bias <i>b</i>:</p>
      <div class="math"><i>z</i> = <i>w</i><sub>1</sub> <i>x</i><sub>1</sub> + <i>w</i><sub>2</sub> <i>x</i><sub>2</sub> + <i>b</i></div>
      <p>The weights and the bias are the numbers that learning adjusts.</p>
      <p class="mute">Chapter 0, section 1, "One neuron".</p>`,
    loss: `<p>The loss is minus the logarithm of the probability given to the right token.</p>
      <div class="math"><i>L</i> = &minus;log <i>p</i><sub>correct</sub></div>
      <p>At 0.5 it is 0.69, at 0.1 it is 2.30, and at 0.01 it is 4.6. Over a text, the loss is the average over its positions.</p>
      <p class="mute">Chapter 0, section 3, "The loss", and chapter 3, section 1, "The loss".</p>`,
    step: `<p>For every weight <i>w</i>, the slope is how much the loss changes for a small change in <i>w</i>. Gradient descent steps against it:</p>
      <div class="math"><i>w</i> &larr; <i>w</i> &minus; <i>&eta;</i> &middot; &part;<i>L</i>/&part;<i>w</i></div>
      <p>The number <i>&eta;</i> is the learning rate. It sets how big the step is.</p>
      <p class="mute">Chapter 0, section 4, "Which way is down" and "How big a step".</p>`,
    bowl: `<p>Take one weight and the loss <i>L</i> = <i>w</i><sup>2</sup>, a bowl with its bottom at 0. The slope is 2<i>w</i>, so one step gives</p>
      <div class="math"><i>w</i> &larr; <i>w</i> &minus; <i>&eta;</i> &middot; 2<i>w</i> = (1 &minus; 2<i>&eta;</i>) <i>w</i></div>
      <p>Start at <i>w</i> = 1. With a learning rate of 0.1 the steps are</p>
      <div class="math">0.80, 0.64, 0.51, 0.41, 0.33</div>
      <p>With a learning rate of 1.1 each step overshoots by more:</p>
      <div class="math">-1.20, 1.44, -1.73, 2.07, -2.49</div>
      <p class="mute">Chapter 0, section 4, "How big a step".</p>`,
  },
});
