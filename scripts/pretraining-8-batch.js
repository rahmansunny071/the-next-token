// Pretraining, the eighth story: how much text one step sees, and how the learning rate moves through a run.
// Every number is from chapter 3, section 4, "Batch size, learning rate, warm-up".
PLAY.add('pretraining-8-batch', `
# How much should one step see? | card: Batch size, learning rate and warm-up
source: ch03_pretraining.md, section 4 "Batch size, learning rate, warm-up"

topic: Count the batch in tokens
> picture | batch-tokens
~ rows | @position
Guide: Every position is a training example. So a batch is measured in tokens, and not in sequences.
~ count | @512
Guide: A batch of 512 sequences of 4,096 tokens is about 2.1 million tokens, and that is the number to quote.
topic: A larger batch is less noisy
> picture | noisy-batches
~ small | @estimate
Guide: The gradient from a batch is an estimate of the gradient over all the data.
~ four | @4
Guide: A batch 4 times larger has half the noise.
~ hundred | @100
Guide: A batch 100 times larger has a tenth. So each step can be larger, and fewer steps are needed.
door: formula | noise
math: To see how the noise falls, press Show the math.
topic: The critical batch size
> picture | critical-batch
~ halves | @million
Guide: Take a run with made-up numbers. From 1 million tokens per batch to 2 and to 4, the steps halve each time, and the compute stays the same.
= The next batch has 8 million tokens. What happens to the steps? | they halve again | they barely fall | they rise
~ barely | @barely
Guide: They barely fall. The estimate is already good enough, so the run spends 60% more compute for the same loss.
~ name | @critical
Guide: The size where this turns is called the critical batch size. Here it is about 4 million tokens.
door: calculator | critical
math: To see the whole table, press Show the math.
topic: Batch size and learning rate move together
> picture | scale-together
~ both | @multiplied
Guide: The linear scaling rule says: when the batch is multiplied by 4, multiply the learning rate by 4 as well.
~ trust | @trusted
Guide: A more reliable gradient can be trusted with a larger step.
~ alone | @alone
Guide: Leave the learning rate alone, and each step costs 4 times the compute and moves the weights the same distance.
door: calculator | linear
math: To see the rule with numbers, press Show the math.
topic: Start small: the warm-up
> picture | warm-up
~ rise | @rises
Guide: The learning rate is never held constant. For the first few thousand steps it rises from zero to its peak.
~ first | @one
Guide: Why? At the first step, Adam's averages have seen one batch. Every weight would move a full learning rate, in the direction that one batch suggested.
~ fragile | @scales
Guide: A transformer's weights also live at very different scales, and a new network has large, erratic gradients.
~ damage | @damage
Guide: While the rate is small, a bad update does little damage. Without warm-up, training often diverges.
topic: Then fall along a cosine
> picture | cosine-fall
~ fall | @falls
Guide: After the warm-up the rate falls along half a cosine wave, to about a tenth of its peak.
~ early | @Early
~ late | @Late
Guide: Early, large steps make fast progress. Late, the model is near a good region, and smaller steps are needed to settle.
~ run | @100,000
Guide: In a run of 100,000 steps, the warm-up takes 2,000, and the fall takes the rest.
door: formula | cosine
math: To see the schedule as a formula, press Show the math.
topic: The number of steps is not free
> picture | steps-from-budget
~ budget | @afford
Guide: The compute you can afford sets the number of training tokens. Divide it by the tokens in a batch, and you have the steps.
~ small | @2.5
Guide: For GPT-2 small, 2.5 billion tokens in batches of 32 sequences of 1,024 make about 76,000 steps.
~ before | @before
Guide: Decide it before training starts, because the schedule is timed to reach its floor on the last step.
door: calculator | steps
math: To see the steps of two models, press Show the math.
~ recap | @answer
say aloud: Why does the learning rate rise first and fall later? || At the start nothing is known well enough to trust a full step. At the end only small steps can settle.
~ next
leaves open: The budget sets the number of tokens. How should a budget be split between a larger model and more text?
topic: Plan a run yourself
> picture | plan-a-run
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    noise: `<p>The noise of the estimate falls as one over the square root of the batch size:</p>
      <div class="math">noise ∝ <span class="frac"><span>1</span><span>√batch size</span></span></div>
      <table><tr><th>Batch</th><th>Noise</th></tr><tr><td>4 times larger</td><td>half</td></tr><tr><td>100 times larger</td><td>a tenth</td></tr></table>
      <p class="mute">Chapter 3, section 4, "Batch size is measured in tokens".</p>`,
    critical: `<p>An illustration, with made-up numbers for a run that needs to reach a fixed loss:</p>
      <table><tr><th>Batch, in tokens</th><th>Steps needed</th><th>Total tokens processed</th></tr>
      <tr><td>1 million</td><td>100,000</td><td>100 billion</td></tr><tr><td>2 million</td><td>50,000</td><td>100 billion</td></tr><tr><td>4 million</td><td>25,000</td><td>100 billion</td></tr>
      <tr><td>8 million</td><td>20,000</td><td>160 billion</td></tr><tr><td>16 million</td><td>18,000</td><td>288 billion</td></tr></table>
      <p>The critical batch size grows as training proceeds, which is one reason some runs increase the batch size over time.</p>
      <p class="mute">Chapter 3, section 4, "Batch size is measured in tokens".</p>`,
    linear: `<p>When the batch size is multiplied by <i>k</i>, multiply the learning rate by <i>k</i>:</p>
      <table><tr><th>Batch</th><th>Learning rate</th></tr><tr><td>256</td><td>10<sup>−4</sup></td></tr><tr><td>1,024</td><td>4 × 10<sup>−4</sup></td></tr></table>
      <p>The rule holds from batches of about 64 up to a few thousand examples. Past the critical batch size it breaks.</p>
      <p class="mute">Chapter 3, section 4, "The linear scaling rule".</p>`,
    cosine: `<p>For step <i>t</i>, warm-up length <i>t</i><sub>w</sub> and total steps <i>t</i><sub>max</sub>, during the warm-up:</p>
      <div class="math">η(<i>t</i>) = η<sub>max</sub> <span class="frac"><span><i>t</i></span><span><i>t</i><sub>w</sub></span></span></div>
      <p>and after it:</p>
      <div class="math">η(<i>t</i>) = η<sub>min</sub> + <span class="frac"><span>1</span><span>2</span></span> (η<sub>max</sub> − η<sub>min</sub>) (1 + cos(π <span class="frac"><span><i>t</i> − <i>t</i><sub>w</sub></span><span><i>t</i><sub>max</sub> − <i>t</i><sub>w</sub></span></span>))</div>
      <table><tr><th>Step</th><th>Phase</th><th>Learning rate</th></tr><tr><td>1,000</td><td>Halfway through warm-up</td><td>5 × 10<sup>−5</sup></td></tr><tr><td>2,000</td><td>End of warm-up, the peak</td><td>10<sup>−4</sup></td></tr>
      <tr><td>51,000</td><td>Halfway through the decay</td><td>5.5 × 10<sup>−5</sup></td></tr><tr><td>100,000</td><td>The end</td><td>10<sup>−5</sup></td></tr></table>
      <p class="mute">Chapter 3, section 4, "The learning rate schedule".</p>`,
    steps: `<div class="math">steps = <span class="frac"><span>training tokens</span><span>tokens per batch</span></span></div>
      <table><tr><th></th><th>Training tokens</th><th>Batch, in tokens</th><th>Steps</th></tr>
      <tr><td>GPT-2 small, at 20 tokens per parameter</td><td>2.5 billion</td><td>32 × 1,024 = 32,768</td><td>about 76,000</td></tr>
      <tr><td>Qwen3-4B, at 20 tokens per parameter</td><td>80 billion</td><td>4 million</td><td>about 20,000</td></tr></table>
      <p>The larger model takes fewer steps, because each of its steps sees over a hundred times more tokens.</p>
      <p class="mute">Chapter 3, section 4, "How long to train, and when to stop".</p>`,
  },
});
