// Post-training by judging, the fifth story: the advantage as a multiplier on the copying loss, the baseline, and one training step.
// Every number is from chapter 5, sections 2.4 to 2.7.
PLAY.add('judging-5-push', `
# How a reward reaches the weights | card: How a reward reaches the weights
source: ch05_rl_alignment.md, section 2 "Learning from a score: the policy gradient"

topic: A multiplier on the loss
> picture | adv-times
~ loss | @wrote
Guide: The policy wrote: use a mutex. Take the loss of copying for that answer, as if a person had written it. It is 2.63.
~ times | @multiply
Guide: Now multiply it by the advantage: how much better this answer scored than the usual.
~ one | @whole
Guide: That is the whole change. It is copying, with one number in front.
door: formula | times
math: To see where 2.63 comes from, press Show the math.
topic: Which way, and how hard
> picture | adv-sign
~ up | @above
Guide: An answer above the usual, with an advantage of 1.7. It becomes more likely, as in copying, at 1.7 times the strength.
~ ask | @below
= An answer below the usual has an advantage of minus 1.3. What happens? | Nothing | It becomes less likely
~ down | @likely
Guide: It becomes less likely. The sign has flipped, so it is copying run backwards.
~ zero | @zero
Guide: With an advantage of zero there is no gradient. An ordinary answer is left alone.
topic: What moves, and what does not
> picture | adv-moves
~ tokens | @token
Guide: Each token of the answer has its own loss, and the tokens of the prompt have none. The advantage is one number for the whole answer.
~ weights | @gradient
Guide: The gradient flows back through every block, so every weight of the policy moves.
~ frozen | @frozen
Guide: The reward model is frozen. The reward never enters the network. It is worked out on the outside, and used as a multiplier.
~ weak | @weakness
Guide: One weakness shows already. The weak tokens of a good answer are pushed up along with the good ones.
topic: Why compare with the usual
> picture | adv-usual
~ three | @scored
Guide: Three answers are scored 10.2, 10.9 and 10.5. Multiply by the reward itself, and all three are pushed up hard.
~ base | @average
Guide: So subtract the average, 10.53. This number is called the baseline.
~ left | @second
Guide: Now the second is pushed up, the first is pushed down, and the third is left almost alone.
door: derivation | base
math: To see why the gradient stays correct, press Show the math.
topic: One training step
> picture | adv-step
~ sample | @Sample
Guide: Sample answers from the policy, with no gradients kept.
~ score | @Score
Guide: Score them, and subtract the baseline.
~ read | @policy
Guide: The policy reads each answer again, with gradients. Multiply each loss by its advantage, and update.
~ gone | @thrown
Guide: Then the answers are thrown away, after one update. This plain form is called REINFORCE.
~ recap | @decides
say aloud: What decides the direction of the push, and what decides its strength? || The sign of the advantage decides the direction, and its size decides the strength.
~ open
leaves open: The step works. So why does nobody train a large model with it as it stands?
door: formula | step
math: To see the step written out, and where it comes from, press Show the math.
topic: Set the rewards yourself
> picture | adv-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    times: `<p>The policy gave the three tokens the probabilities 0.40, 0.90 and 0.20. The logs add up to about −2.63, so the loss of copying is 2.63.</p>
      <table><tr><th>Advantage</th><th>The loss of the answer</th><th>What gradient descent does</th></tr><tr><td>+1.7</td><td>1.7 × 2.63</td><td>Raises the three log-probabilities, at 1.7 times the strength</td></tr><tr><td>−1.3</td><td>−1.3 × 2.63</td><td>Lowers the three log-probabilities</td></tr><tr><td>0</td><td>0</td><td>Nothing</td></tr></table>
      <p class="mute">Chapter 5, section 2.4, "The update, zoomed in".</p>`,
    base: `<p>With the rewards 10.2, 10.9 and 10.5 the average is 10.53, and the advantages are −0.33, +0.37 and −0.03.</p>
      <p>Subtracting a number b that does not depend on the sampled answer adds zero to the gradient, on average:</p>
      <p class="f">average of b ∇ log π(y) = b Σ π(y) · ∇π(y) / π(y) = b ∇ Σ π(y) = b ∇ 1 = 0</p>
      <p>Here π(y) is the probability that the policy gives to the answer y. The probabilities of all answers add up to 1, whatever the weights are, so their gradient is 0.</p>
      <p class="mute">Chapter 5, sections 2.5 "Why the reward is compared with the usual: the baseline" and 2.7 "Where the recipe comes from: the derivation".</p>`,
    step: `<p>The loss for a batch of B answers, with the advantage Â = R − b:</p>
      <p class="f">L = −(1/B) Σ Â<sub>i</sub> log π(y<sub>i</sub> | x<sub>i</sub>)</p>
      <p>Where it comes from. The goal J is the average reward of the policy's own answers:</p>
      <p class="f">J = Σ<sub>y</sub> π(y | x) R(y)</p>
      <p>The reward does not depend on the weights. Only the probabilities do:</p>
      <p class="f">∇J = Σ<sub>y</sub> ∇π(y | x) R(y)</p>
      <p>This sum over all possible answers cannot be sampled as it stands. One identity fixes that: ∇ log π = ∇π / π, so ∇π = π ∇ log π.</p>
      <p class="f">∇J = Σ<sub>y</sub> π(y | x) ∇ log π(y | x) R(y) = average over sampled y of R(y) ∇ log π(y | x)</p>
      <p>This is the policy gradient, and the step with the identity is called the log-derivative trick. No gradient is taken of the reward, and none through the picking of tokens.</p>
      <table><tr><th></th><th>Copying (SFT)</th><th>This step</th></tr><tr><td>Who wrote the answer</td><td>A person or a teacher model, beforehand</td><td>The policy itself, a moment ago</td></tr><tr><td>The forward pass and the mask</td><td>Loss on response tokens only</td><td>Identical</td></tr><tr><td>What each loss is multiplied by</td><td>1</td><td>Its advantage, which can be negative</td></tr><tr><td>The data afterwards</td><td>Kept and reused for several epochs</td><td>Thrown away after one update</td></tr></table>
      <p class="mute">Chapter 5, sections 2.6 "One training step" and 2.7 "Where the recipe comes from: the derivation".</p>`,
  },
});
