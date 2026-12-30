// Post-training by judging, the twelfth story: what DPO costs, what to watch, where its loss comes from, and what an offline method misses.
// Every number is from chapter 5, sections 4.5 to 4.7.
PLAY.add('judging-12-offline', `
# DPO in use, and what it gives up | card: DPO in use
source: ch05_rl_alignment.md, section 4 "Direct preference optimisation"

topic: What it costs
> picture | off-cost
~ two | @trains
Guide: DPO trains one model and reads one frozen reference. For GPT-2 small that is 2.0 gigabytes and 0.25.
~ store | @reference
Guide: The reference never changes. So its two numbers for each pair can be computed once, before training, and stored.
~ lora | @LoRA
Guide: With LoRA, the starting weights stay frozen inside the policy. Switch the adapter off, and that is the reference.
door: calculator | cost
math: To see the memory added up, press Show the math.
topic: What to watch
> picture | off-watch
~ start | @starts
Guide: The loss starts at 0.693 and falls. The share of pairs with a positive gap starts near 50 percent and rises.
~ apart | @Watch
Guide: Watch the winner and the loser separately. If the winner also becomes less likely, the policy is getting worse.
~ easy | @barely
= The loss barely moves. What are the pairs like? | Too hard | Too easy
~ why | @easy
Guide: Too easy. The policy already ranks them correctly, so they push very little.
topic: What goes wrong
> picture | off-wrong
~ length | @longer
Guide: If the winners are usually longer than the losers, DPO learns the length.
~ noise | @mistakes
Guide: And some labels are mistakes. The loss can still fall, by pushing the gap wider on pairs that the raters got wrong.
topic: Where the loss comes from
> picture | off-from
~ same | @same
Guide: The goal is the same as for PPO: a high reward, minus a penalty for moving away from the reference.
~ best | @best
Guide: For that goal the best policy can be written down exactly. It is the reference, with good answers multiplied up and bad ones multiplied down.
~ turn | @Turn
Guide: Turn that around, and the reward can be read off the policy: it is how far the policy has moved from the reference.
~ none | @reward
Guide: So no reward model has to be built. The picks train the policy directly.
door: derivation | loss
math: To see the derivation in four steps, press Show the math.
topic: What it gives up
> picture | off-gives
~ offline | @Offline
Guide: Offline means learning from a fixed set, and never seeing your own answers. On-policy means training on what the model has just written.
~ short | @compares
Guide: Say that every pair compares two short answers. If the policy starts to write long ones, no pair says whether those are good.
~ ppo | @score
Guide: PPO would write the long answers, score them, and be corrected.
~ again | @practice
Guide: In practice people repeat: train with DPO, write with the new model, collect picks on those answers, and train again.
~ recap | @learn
say aloud: What does DPO learn from, and what does it never see? || It learns from a fixed set of pairs. It never sees its own answers.
~ open
leaves open: Collecting picks from people is slow. Can a model make them?
topic: Read a run yourself
> picture | off-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    cost: `<table><tr><th></th><th>GPT-2 small</th><th>Qwen3-4B</th></tr><tr><td>The trained policy</td><td>2.0 GB</td><td>64 GB</td></tr><tr><td>The frozen reference</td><td>0.25 GB</td><td>8 GB</td></tr></table>
      <p>For Qwen3-4B that is 64 + 8 = 72 GB, half of what PPO needs. With LoRA an adapted layer computes x W<sub>0</sub> + (α/r)(x A) B. With the adapter switched off it computes x W<sub>0</sub>, which is the model before training.</p>
      <p>Typical settings: β between 0.1 and 0.5, and one to three passes over the pairs.</p>
      <p class="mute">Chapter 5, section 4.5, "DPO in practice".</p>`,
    loss: `<p><b>Step 1: the best policy, written down exactly.</b> For one prompt, the goal is the average reward minus β times the KL divergence to the reference. It is largest exactly when the policy is</p>
      <p class="f">π*(y | x) = π<sub>ref</sub>(y | x) · exp(r(x, y) / β) / Z(x)</p>
      <p>Z(x) is the sum that makes the probabilities add up to 1. An example: two answers A and B, each 0.5 under the reference, with reward 1 for A and 0 for B.</p>
      <table><tr><th>β</th><th>The best policy's probability of A</th></tr><tr><td>10</td><td>0.52</td></tr><tr><td>1</td><td>0.73</td></tr><tr><td>0.1</td><td>0.99995</td></tr></table>
      <p><b>Step 2: turn it around.</b></p>
      <p class="f">r(x, y) = β log( π*(y | x) / π<sub>ref</sub>(y | x) ) + β log Z(x)</p>
      <p><b>Step 3: Z cancels.</b> The probability that the winner beats the loser needs only the difference of two rewards for the same prompt, and β log Z(x) is the same in both.</p>
      <p><b>Step 4: the loss.</b> Put the policy being trained where π* stands, and make the picks of people likely:</p>
      <p class="f">L<sub>DPO</sub> = −average of log σ( β [ log π<sub>θ</sub>(y<sub>w</sub>)/π<sub>ref</sub>(y<sub>w</sub>) − log π<sub>θ</sub>(y<sub>l</sub>)/π<sub>ref</sub>(y<sub>l</sub>) ] )</p>
      <p>The part in square brackets is the gap. y<sub>w</sub> is the winner and y<sub>l</sub> is the loser.</p>
      <p class="mute">Chapter 5, section 4.6, "Where the loss comes from: the derivation".</p>`,
  },
});
