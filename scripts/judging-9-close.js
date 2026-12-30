// Post-training by judging, the ninth story: how reward hacking happens, the frozen reference and the KL penalty.
// Every number is from chapter 5, section 3.6. The three rounds are the chapter's illustration.
PLAY.add('judging-9-close', `
# Staying close: reward hacking and the KL penalty | card: Staying close
source: ch05_rl_alignment.md, section 3.6 "Addition 3: staying close, the reference and the KL penalty"

topic: The score goes up, the answers get worse
> picture | close-hack
~ ask | @loop
Guide: Nothing in the loop asks whether an answer is better for a person. It asks only: did the score go up?
~ first | @illustration
Guide: Here is an illustration. In round 1 the answers are normal. The longer ones score a little higher.
~ mid | @round
Guide: By round 500 the answers are clearly longer, and more assertive.
~ last | @round
Guide: By round 5000 they are padded, repetitive, and confidently wrong. The reward model gives them its highest score.
~ please | @learned
Guide: The policy has learned to please the reward model, not people.
topic: Distance is the thing to limit
> picture | close-distance
~ near | @start
Guide: Near its start, the policy writes the kind of text that the reward model was trained on. There the scores can be trusted.
~ far | @further
Guide: The further it drifts, the more it writes text that the reward model never saw. There the scores mean nothing.
~ charge | @charge
Guide: So there is a charge for distance from the starting point.
topic: The price of moving away
> picture | close-price
~ ref | @frozen
Guide: Keep a frozen copy of the policy from before this stage. That is the reference.
~ token | @token
Guide: Take one token. The reference gave it 0.3, and the current policy gives it 0.6. It likes this token twice as much.
~ fee | @takes
Guide: That takes about 0.07 off the reward of this token.
~ free | @likes
Guide: A token that it likes exactly as much as the reference did costs nothing.
~ strength | @penalty
Guide: If the penalty is strong, the policy barely moves. If it is weak, the policy is free to exploit the reward model.
door: derivation | price
door: formula | goal
math: To see where 0.07 comes from, press Show the math.
topic: Two ratios, not one
> picture | close-two
~ clip | @clip
Guide: The ratio of the clip compares with the old policy. It asks: how stale is this batch?
~ kl | @penalty
Guide: The ratio in the KL penalty compares with the reference. It asks: how far has the policy drifted over the whole run?
~ use | @multiplies
Guide: The first multiplies the advantage. The second is a charge, taken off the reward.
~ recap | @distance
say aloud: Why does a penalty on distance protect against reward hacking? || Far from the start, the policy writes text that the reward model never saw. There its scores cannot be trusted.
~ open
leaves open: All the parts of PPO are here. What do they do together, to one token?
door: derivation | two
math: To compare the two ratios line by line, press Show the math.
topic: Set the penalty yourself
> picture | close-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    price: `<p>The KL divergence is the average, over tokens the current policy would sample, of how much more the current policy likes its own choices than the reference did. For one token the estimate is</p>
      <p class="f">log(0.6 / 0.3) = 0.69</p>
      <p>Times the KL penalty strength, which is 0.1 here, that is about 0.07. It is taken off the reward. A token that both like equally costs log 1 = 0.</p>`,
    goal: `<p>What is being maximised, with the reference π<sub>ref</sub>:</p>
      <p class="f">average reward of the policy's answers − β D<sub>KL</sub>[ π<sub>θ</sub> ‖ π<sub>ref</sub> ]</p>
      <p>D<sub>KL</sub> is the KL divergence, which measures how far the policy's distribution has moved from the reference's.</p>
      <p class="mute">Chapter 5, section 3.6.</p>`,
    two: `<table><tr><th></th><th>PPO's probability ratio</th><th>The KL penalty's log-ratio</th></tr><tr><td>What is compared</td><td>The current policy against the old policy, the one that wrote this batch</td><td>The current policy against the reference, from before any reinforcement learning</td></tr><tr><td>What it measures</td><td>How stale this batch is, within one iteration</td><td>How far the policy has drifted, over the whole run</td></tr><tr><td>What is done with it</td><td>It multiplies the advantage, and is clipped to between 0.8 and 1.2</td><td>Its log, times β, is subtracted from the reward</td></tr><tr><td>What it is for</td><td>Reusing a batch for several gradient steps</td><td>The guard against reward hacking</td></tr></table>
      <p class="mute">Chapter 5, section 3.6, "Two ratios, and they are not the same one".</p>`,
  },
});
