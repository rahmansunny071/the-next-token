// Post-training by judging, the fourteenth story: a program as the reward, how it is cheated, and GRPO, where the group is the baseline.
// Every number is from chapter 5, sections 6.1 to 6.3.
PLAY.add('judging-14-checker', `
# Rewards a program can check, and the group as the baseline | card: Rewards a program can check
source: ch05_rl_alignment.md, section 6 "Reasoning models"

topic: A program as the judge
> picture | ckr-program
~ match | @maths
Guide: An answer in maths matches the key, or it does not. Code passes its tests, or it does not.
~ one | @checker
Guide: So the reward can be 1 if the checker accepts the answer, and 0 if it does not.
~ exact | @mistakes
Guide: Now there is no reward model whose mistakes can be learned. What is left to exploit is the checker.
door: formula | reward
math: To see this reward written out, press Show the math.
topic: How a checker is cheated
> picture | ckr-cheat
~ list | @checker
Guide: A checker that looks for the right number anywhere in the answer will pay a model that lists every number.
~ format | @looks
Guide: A checker that looks only at the format will pay well-formatted nonsense.
~ tests | @write
Guide: So write down every way to score without solving the task, and test the checker on them before training starts.
topic: What GRPO keeps
> picture | ckr-keeps
~ from | @GRPO
Guide: GRPO is the method built for this. It is PPO with two of its models removed.
~ out | @replaces
Guide: A checker program replaces the reward model. A group of answers replaces the value model.
~ stay | @clip
Guide: The clip and the reference with its penalty stay.
topic: The group is the baseline
> picture | ckr-group
~ eight | @policy
Guide: The policy writes a group of 8 answers to one prompt. Here 2 are right and 6 are wrong.
~ mean | @average
Guide: The average is 0.25. That is what the policy usually gets on this prompt.
~ push | @right
Guide: Each right answer gets an advantage of 1.73, and each wrong one gets minus 0.58. They add up to zero.
door: derivation | group
door: formula | grpo
math: To see the group worked out, press Show the math.
topic: A flat group teaches nothing
> picture | ckr-flat
~ ask | @Say
= Say that all 8 answers are wrong. What does the group teach? | That all are bad | Nothing
~ zero | @equals
Guide: Nothing. Every reward equals the average, so every advantage is zero. The same happens when all 8 are right.
~ edge | @progress
Guide: So progress comes from problems at the edge of what the policy can do.
~ recap | @baseline
say aloud: Where does GRPO get its baseline from? || From the group. It is the average reward of several answers to the same prompt.
~ open
leaves open: Three methods are on the table now. How do you choose between them?
topic: Set the group yourself
> picture | ckr-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    reward: `<p class="f">R(x, y) = 1 if the checker accepts y, and 0 otherwise</p>
      <p>Training on such rewards is called reinforcement learning with verifiable rewards, RLVR.</p>
      <p class="mute">Chapter 5, section 6.1, "Rewards a program can check".</p>`,
    group: `<p>The advantage of answer i in a group of G answers:</p>
      <p class="f">Â<sub>i</sub> = (R<sub>i</sub> − mean) / (std + ε)</p>
      <p>The rewards are 1, 0, 0, 1, 0, 0, 0, 0. The mean is 0.25, and the standard deviation is √(0.25 × 0.75) = 0.433.</p>
      <table><tr><th>Answers</th><th>Advantage</th></tr><tr><td>The two right ones</td><td>(1 − 0.25) / 0.433 = +1.73</td></tr><tr><td>The six wrong ones</td><td>−0.25 / 0.433 = −0.58</td></tr></table>
      <p>ε is a tiny number that keeps the division safe, so that a flat group gives zeros.</p>`,
    grpo: `<p>The loss is PPO's clipped loss with this advantage, averaged over the tokens of each answer and over the group, minus the KL penalty for each token:</p>
      <p class="f">L<sub>GRPO</sub> = −(1/G) Σ<sub>i</sub> (1/|y<sub>i</sub>|) Σ<sub>t</sub> [ min( r<sub>i,t</sub> Â<sub>i</sub> , clip(r<sub>i,t</sub>, 1 − ε, 1 + ε) Â<sub>i</sub> ) − β KL<sub>i,t</sub> ]</p>
      <p>KL<sub>i,t</sub> is estimated so that it is never negative: e<sup>Δ</sup> − Δ − 1, with Δ = log π<sub>ref</sub> − log π<sub>θ</sub> for the token.</p>
      <p>Dr. GRPO points out two biases. Dividing by the length |y<sub>i</sub>| makes long wrong answers cheap: a wrong answer of 100 tokens and one of 1,000 tokens get the same total penalty. And dividing by the standard deviation pushes a lone success harder:</p>
      <table><tr><th>Group</th><th>Mean</th><th>Standard deviation</th><th>Advantage of a right answer</th></tr><tr><td>4 right, 4 wrong</td><td>0.5</td><td>0.5</td><td>+1.0</td></tr><tr><td>1 right, 7 wrong</td><td>0.125</td><td>0.33</td><td>+2.65</td></tr></table>
      <p class="mute">Chapter 5, section 6.3, "GRPO: the group is the baseline".</p>`,
  },
});
