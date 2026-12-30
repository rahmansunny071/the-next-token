// Post-training by judging, the eighth story: the value model, how it learns, and an advantage for each token.
// Every number is from chapter 5, section 3.5.
PLAY.add('judging-8-value', `
# The value model: what is usual for this prompt | card: The value model
source: ch05_rl_alignment.md, section 3.5 "Addition 2: a baseline for each prompt, the value model"

topic: One average is unfair
> picture | value-unfair
~ two | @easy
Guide: An easy prompt scores 0.9 on every attempt. A hard one scores 0.3 on every attempt. The average is 0.6.
~ judge | @every
Guide: Against 0.6, every answer to the easy prompt looks good, and every answer to the hard one looks bad.
~ own | @wanted
Guide: What is wanted is a baseline for each prompt. The value model reads the prompt and predicts the reward.
topic: Not a second reward model
> picture | value-two
~ rm | @reward
Guide: The reward model asks: how good is this finished answer? It is frozen.
~ vm | @value
Guide: The value model asks: what does this policy usually score here? It speaks at every token, and it keeps learning.
~ easy | @scores
Guide: An answer scores 0.9 where the policy usually scores 0.9. That is ordinary.
~ hard | @same
Guide: The same 0.9, where it usually scores 0.3, is a real improvement. The reward model alone cannot tell those two apart.
door: derivation | compare
math: To compare the two line by line, press Show the math.
topic: How it learns
> picture | value-learn
~ predict | @before
Guide: Before use it predicts 0.6, before a it predicts 0.7, and before mutex it predicts 0.8.
~ target | @finished
Guide: The finished answer is scored 0.9. That is the target at all three positions.
~ loss | @loss
Guide: Its loss is the squared error. That gradient goes back into the value model only.
~ policy | @policy
Guide: The policy has a loss of its own, and it changes only the policy. So two models learn at the same time, and two stay frozen.
door: formula | learn
math: To see the three errors, press Show the math.
topic: One reward, at the end
> picture | value-end
~ late | @arrives
Guide: The reward arrives at the last token. When use and a are written, nothing has been scored yet.
~ earned | @helped
Guide: But they helped to earn it. So a token gets the reward that followed it, minus what was predicted just before it.
~ own | @plain
Guide: The plain loop gave every token the same multiplier. Now each token has its own.
topic: Who gets the credit
> picture | value-credit
~ rise | @prediction
Guide: Here the prediction starts at 0.5, rises to 0.6 and then to 0.9. The answer turns out correct, so the reward is 1.
~ ask | @look
= Look one token ahead: how far did the prediction move? Which token gets the most credit? | The first | The second | The third
~ one | @second
Guide: The second. The prediction jumped there, by 0.3. This is steady, but it is wrong wherever the value model is wrong.
~ all | @real
Guide: Or wait for the real outcome. Then the first token gets the most, 0.5. This is correct on average, and noisy.
~ blend | @blends
Guide: A method called GAE blends the two. The usual setting trusts mostly the real outcome.
~ recap | @value
say aloud: The reward model says what an answer got. What does the value model say? || What was expected: the usual score of this policy on this prompt.
~ open
leaves open: One problem of the plain loop is left. What stops the policy from learning the mistakes of the reward model?
door: derivation | gae
door: calculator | credit
math: To see the blend written out, press Show the math.
topic: Blend the credit yourself
> picture | value-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    compare: `<table><tr><th></th><th>Reward model</th><th>Value model</th></tr><tr><td>The question it answers</td><td>How good is this finished answer?</td><td>What does this policy usually score on this prompt?</td></tr><tr><td>What it reads</td><td>The prompt and the whole answer</td><td>The prompt, and the answer so far</td></tr><tr><td>When it speaks</td><td>After the answer is written</td><td>Before it is finished, at every token</td></tr><tr><td>What it learned from</td><td>People's picks, once, before the loop</td><td>The reward model's scores, during the loop</td></tr><tr><td>Does it change during the loop</td><td>No. It is frozen</td><td>Yes. "Usual" changes as the policy improves</td></tr><tr><td>What its number is used as</td><td>The reward</td><td>The baseline</td></tr></table>
      <p>The advantage is what this answer got, from the reward model, minus what was expected, from the value model.</p>
      <p class="mute">Chapter 5, section 3.5, "The value model is not a second reward model".</p>`,
    learn: `<p>V(s<sub>t</sub>) is the prediction at position t, after the prompt and the answer so far. The loss is the squared difference from the real reward:</p>
      <table><tr><th>Before the token</th><th>Prediction</th><th>Target</th><th>Squared error</th></tr><tr><td>"Use"</td><td>0.6</td><td>0.9</td><td>0.09</td></tr><tr><td>"a"</td><td>0.7</td><td>0.9</td><td>0.04</td></tr><tr><td>"mutex"</td><td>0.8</td><td>0.9</td><td>0.01</td></tr></table>
      <p>The policy's loss uses these predictions inside the advantage, as fixed numbers with no gradient kept.</p>
      <p class="mute">Chapter 5, section 3.5, "What the value model is, and how it is trained".</p>`,
    gae: `<p>The surprise at token t is the reward received there, plus the prediction after it, minus the prediction before it. The advantage is the token's own surprise plus the later ones, each counted a little less:</p>
      <p class="f">δ<sub>t</sub> = reward<sub>t</sub> + γ V(s<sub>t+1</sub>) − V(s<sub>t</sub>)</p>
      <p class="f">Â<sub>t</sub> = Σ<sub>l ≥ 0</sub> (γλ)<sup>l</sup> δ<sub>t+l</sub></p>
      <p>γ is the discount, set to 1 for a language model. λ is the blend: 0 trusts only the next prediction, 1 trusts only the real outcome, and about 0.95 is the usual setting. GAE stands for generalised advantage estimation.</p>`,
    credit: `<table><tr><th>Token</th><th>Prediction before it</th><th>Prediction after it</th><th>Surprise</th><th>Advantage with λ = 0</th><th>Advantage with λ = 1</th></tr><tr><td>1</td><td>0.5</td><td>0.6</td><td>+0.1</td><td>0.1</td><td>0.5</td></tr><tr><td>2</td><td>0.6</td><td>0.9</td><td>+0.3</td><td>0.3</td><td>0.4</td></tr><tr><td>3</td><td>0.9</td><td>1 (the real outcome)</td><td>+0.1</td><td>0.1</td><td>0.1</td></tr></table>
      <p class="mute">Chapter 5, section 3.5, "From one reward at the end to an advantage for each token".</p>`,
  },
});
