// Pretraining, the ninth story: how a compute budget is split between the model and the text.
// Every number is from chapter 3, section 5, "Scaling laws".
PLAY.add('pretraining-9-scaling', `
# A larger model, or more text? | card: Scaling laws
source: ch03_pretraining.md, section 5 "Scaling laws"

topic: The answer follows a law
> picture | straight-line
~ choice | @budget
Guide: With a fixed compute budget, you can train a large model on less text, or a small model on more. Which is better?
~ dots | @Train
Guide: Train many models of different sizes, on different amounts of text, and plot the final loss.
~ line | @straight
Guide: When each step along both axes is a multiplication, the points fall on straight lines. That is called a power law.
~ extend | @cheap
Guide: So fit the line on small, cheap runs, and read off what a model a hundred times larger will reach.
topic: Each small gain costs a doubling
> picture | doublings
~ first | @Double
Guide: Double the parameters, and a loss of 3.00 becomes 2.85. Double again, and it becomes 2.71.
~ price | @further
Guide: Each further 5% costs another doubling. Going from 3.00 to 2.00 this way takes a model about 250 times larger.
door: derivation | power
math: To see the power law with its numbers, press Show the math.
topic: Grow both together
> picture | same-compute
~ big | @280
Guide: Two models got the same compute. One had 280 billion parameters, and was trained on 300 billion tokens.
~ small | @70
Guide: The other had 70 billion parameters, and was trained on 1.4 trillion tokens.
= Which one was better? | the one with 280 billion parameters | the one with 70 billion parameters
~ winner | @70
Guide: The one with 70 billion. The larger model had been badly under-trained.
~ rule | @20
Guide: So parameters and tokens should grow together, at roughly 20 training tokens per parameter. This is known by the name of the smaller model, Chinchilla.
topic: Three sources of loss
> picture | loss-parts
~ floor | @part
Guide: One part of the loss is the entropy of language itself. No model can beat it.
~ model | @small
Guide: One part comes from the model being too small to represent the text.
~ data | @enough
Guide: And one part comes from not having trained on enough of it.
~ hundred | @100
Guide: With 100 times the budget, the best split makes the model 7.9 times larger, and the text 12.6 times longer.
door: formula | chinchilla
math: To see the fitted law and where the split comes from, press Show the math.
topic: What the law does not say
> picture | law-limits
~ jump | @smoothly
Guide: Loss falls smoothly, and a skill can arrive suddenly. The law does not predict when.
~ data | @spam
Guide: Remove the spam and the repeats, and the whole curve shifts down. The law for the old data said nothing about that.
~ flat | @flat
Guide: And the best size is flat. A model twice or half that size loses little, so what fits on the hardware can decide.
topic: Smaller, and trained for longer
> picture | serve-cost
~ serve | @training
Guide: The rule keeps the training compute low. But a model that will serve billions of requests pays at every request, and a larger one pays more.
~ longer | @longer
Guide: So it pays to train a smaller model for longer. The extra training is paid once, and every request is cheaper.
~ gpt | @124
Guide: By the rule, the 124 million parameters of GPT-2 small would be matched with about 2.5 billion tokens. Many recent small models get far more than 20 tokens per parameter.
door: calculator | matched
math: To see the rule for two models, press Show the math.
~ recap | @answer
say aloud: Why can a smaller model win at the same compute? || It can be trained on more text. A large model that sees too little text is under-trained.
~ next
leaves open: The law is fitted on small runs. How are those runs used to choose a recipe?
topic: Split a budget yourself
> picture | split-a-budget
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    power: `<p>Loss falls as a fixed power of the parameters. The first large study measured the exponent at about 0.076, so when the parameters double, the loss is multiplied by</p>
      <div class="math">2<sup>−0.076</sup> = 0.95</div>
      <p>3.00 becomes 2.85, then 2.71. Going from 3.00 to 2.00 takes about eight doublings, a model 250 times larger. For data the exponent was 0.095.</p>
      <p class="mute">Chapter 3, section 5, "The observation".</p>`,
    chinchilla: `<p>With <i>N</i> for the parameters and <i>D</i> for the training tokens, the fitted loss is</p>
      <div class="math"><i>L</i>(<i>N</i>, <i>D</i>) = <i>L</i><sub>∞</sub> + <span class="frac"><span><i>A</i></span><span><i>N</i><sup>α</sup></span></span> + <span class="frac"><span><i>B</i></span><span><i>D</i><sup>β</sup></span></span></div>
      <p>with α ≈ 0.34 and β ≈ 0.28. The first term is the entropy of language, the second is the loss from a model that is too small, and the third is the loss from too little text.</p>
      <p>Compute is <i>C</i> = 6<i>ND</i>. Put <i>D</i> = <i>C</i>/(6<i>N</i>) into the loss and minimise over <i>N</i>:</p>
      <div class="math"><i>N</i><sup>α+β</sup> ∝ <i>C</i><sup>β</sup></div>
      <p>So the best model size grows as <i>C</i><sup>0.45</sup> and the best data size as <i>C</i><sup>0.55</sup>. With 100 times the budget:</p>
      <table><tr><th></th><th>Grows by</th></tr><tr><td>Parameters</td><td>100<sup>0.45</sup> = 7.9</td></tr><tr><td>Tokens</td><td>100<sup>0.55</sup> = 12.6</td></tr></table>
      <div class="math">7.9 × 12.6 = 100</div>
      <p class="mute">Chapter 3, section 5, "How to split a budget".</p>`,
    matched: `<p>The rule applied, not a fact about how the models were trained:</p>
      <table><tr><th></th><th>Parameters</th><th>At 20 tokens per parameter</th></tr>
      <tr><td>GPT-2 small</td><td>124 million</td><td>about 2.5 billion tokens</td></tr><tr><td>Qwen3-4B</td><td>4 billion</td><td>about 80 billion tokens</td></tr></table>
      <p>The rule might say that a budget is best spent on 8 billion parameters. A 4-billion-parameter model trained with somewhat more compute can reach the same loss, and every request it then serves costs half as much.</p>
      <p class="mute">Chapter 3, section 5, "What the laws do and do not say".</p>`,
  },
});
