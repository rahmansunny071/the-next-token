// Post-training by judging, the eleventh story: DPO, the gap between the winner's and the loser's move, and one pair traced.
// Every number is from chapter 5, sections 4.1 to 4.4.
PLAY.add('judging-11-dpo', `
# DPO: winner up, loser down | card: DPO: winner up, loser down
source: ch05_rl_alignment.md, section 4 "Direct preference optimisation"

topic: What can be left out
> picture | dpo-out
~ four | @holds
Guide: PPO holds four models, and writes new answers in every iteration.
~ drop | @leaves
Guide: DPO leaves out the reward model, the value model, and all the writing. It is an alternative to PPO, not a step after it.
~ keep | @keeps
Guide: It keeps the policy, the frozen reference, and the pairs that people compared. So it runs like copying, row by row.
topic: The gap
> picture | dpo-gap
~ ask | @each
Guide: For each answer of a pair, DPO asks: how much more likely has the policy made it, compared with the reference?
~ moves | @winner
Guide: Here the winner has moved up by 2, and the loser has moved down by 1. The gap between them is 3.
~ loss | @small
Guide: The loss is small when the gap is large. So training raises the winner and lowers the loser.
door: formula | gap
math: To see the loss worked out, press Show the math.
topic: The first step
> picture | dpo-first
~ same | @start
Guide: At the start the policy is an exact copy of the reference. Nothing has moved, and the gap is zero.
~ check | @first
Guide: So the first loss is 0.693. If it is not, then the policy or the reference is not what you think it is.
~ raw | @raw
= By the raw numbers, the loser is far more likely than the winner. Why? | The policy prefers it | It is shorter
~ short | @shorter
Guide: It is shorter. Every extra token lowers the number. Subtracting the reference removes the effect of length.
topic: One training step
> picture | dpo-step
~ read | @reference
Guide: The reference reads both answers, and the policy reads both answers. Nothing is written.
~ back | @loss
Guide: The gradient goes from the loss into both readings of the policy, and none goes into the reference.
~ both | @winner
Guide: On the winner it is copying. On the loser it is copying run backwards.
~ wrong | @effort
Guide: DPO spends its effort on the pairs that the policy still ranks the wrong way round.
topic: The same loss can hide a problem
> picture | dpo-hide
~ good | @steps
Guide: Some steps later the winner is up by 4, and the loser is down by 3. The gap is 7, and the loss is 0.40.
~ bad | @instead
Guide: Suppose instead that both went down: the winner by 2, and the loser by 12. The gap is 10, and the loss is even lower, 0.31.
~ worse | @worse
Guide: But the policy is now worse at writing the winner. The loss sees only the gap. So watch the two numbers separately.
~ recap | @reference
say aloud: What is the reference for, inside the loss of DPO? || It holds the policy close to where it started, and it removes the effect of length.
~ open
leaves open: What does this cost, and what is lost when no new answers are written?
door: derivation | pair
math: To see the three tables of this pair, press Show the math.
topic: Move the pair yourself
> picture | dpo-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    gap: `<p>Each number is the log-probability of a whole answer, the sum over its tokens:</p>
      <table><tr><th></th><th>Under the policy</th><th>Under the reference</th><th>Policy minus reference</th></tr><tr><td>Winner</td><td>−10</td><td>−12</td><td>+2</td></tr><tr><td>Loser</td><td>−15</td><td>−14</td><td>−1</td></tr></table>
      <p class="f">gap = 2 − (−1) = 3</p>
      <p class="f">loss = −log σ(β × gap) = −log σ(0.1 × 3) = −log 0.57 = 0.55</p>
      <p>σ is the sigmoid. Had both moved the wrong way by the same sizes, the loss would be −log σ(−0.3) = 0.85. With a gap of 0 it is −log σ(0) = log 2 = 0.693.</p>
      <p class="mute">Chapter 5, section 4.2, "The idea in plain words: the gap".</p>`,
    pair: `<p>One pair, with β = 0.1. The first table is the first step, the second is some steps later, and the third is the case that hides a problem.</p>
      <table><tr><th></th><th>Policy</th><th>Reference</th><th>Policy minus reference</th></tr><tr><td>Winner</td><td>−40.0</td><td>−40.0</td><td>0</td></tr><tr><td>Loser</td><td>−18.0</td><td>−18.0</td><td>0</td></tr></table>
      <p>Gap 0, loss −log 0.5 = 0.693.</p>
      <table><tr><th></th><th>Policy</th><th>Reference</th><th>Policy minus reference</th></tr><tr><td>Winner</td><td>−36.0</td><td>−40.0</td><td>+4</td></tr><tr><td>Loser</td><td>−21.0</td><td>−18.0</td><td>−3</td></tr></table>
      <p>Gap 7, loss −log 0.67 = 0.40. The pair now counts as about one third wrong.</p>
      <table><tr><th></th><th>Policy</th><th>Reference</th><th>Policy minus reference</th></tr><tr><td>Winner</td><td>−42.0</td><td>−40.0</td><td>−2</td></tr><tr><td>Loser</td><td>−30.0</td><td>−18.0</td><td>−12</td></tr></table>
      <p>Gap 10, loss −log 0.73 = 0.31.</p>
      <p class="mute">Chapter 5, section 4.4, "One pair, traced with numbers".</p>`,
  },
});
