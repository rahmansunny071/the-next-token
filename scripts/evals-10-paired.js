// Evaluation, the tenth story: two systems on the same questions, compared question by question.
// Every number is from chapter 8, section 10.
PLAY.add('evals-10-paired', `
# Is the new one really better? | card: Paired comparison
source: ch08_evaluation.md, "Overview: what you are learning here" and section 10 "Comparing two systems"

topic: Ranges that overlap
> picture | pa-overlap
~ two | @Model
Guide: Model A scores 74 and model B scores 71, on the same 300 questions. Each score has a range of 5 points to each side.
~ over | @overlap
= The ranges overlap. Does that mean there is no difference? | yes | no
~ throws | @throws
Guide: No. That conclusion throws away most of the information.
topic: The same questions
> picture | pa-shared
~ easy | @easy
Guide: Some questions are easy, and both models get them right.
~ hard | @hard
Guide: Some are hard, and both get them wrong.
~ nothing | @difficulty
Guide: That shared difficulty says nothing about which model is better.
topic: Question by question
> picture | pa-diff
~ cancel | @difference
Guide: So take the difference for each question. Where both are right, or both are wrong, it is zero, and the shared difficulty cancels.
~ left | @39
Guide: On 39 questions the results are different. A alone was right on 24 of them, and B alone on 15.
topic: A narrower range
> picture | pa-narrow
~ wide | @separate
Guide: From the two separate ranges, the difference is 3 points, give or take 7.1.
~ narrow | @per-question
Guide: From the per-question differences, it is 3 points, give or take 4.1. The data is the same.
~ zero | @zero
Guide: Both still include zero. So this difference is not established.
door: formula | variance
math: To see why the range gets narrower, press Show the math.
topic: What carries the evidence
> picture | pa-coins
~ forty | @40
Guide: Two other models give different results on 40 questions, and the new one wins 26.
~ coin | @coin
Guide: If they were equally good, each of these would be a fair coin. Then 26 or more, or the mirror image, happens 8% of the time. That is not convincing.
~ strong | @34
Guide: With 34 of the 40, the chance would be about 1 in 100,000.
~ size | @evidence
Guide: So the evidence is the number of disagreements, and not the size of the test set.
~ recap | @compare
say aloud: Why compare two models question by question? || Because the difficulty they share cancels. It says nothing about which one is better.
~ next
leaves open: A model can be right often, and not know when it is right. How is that measured?
topic: Toss the coins yourself
> picture | pa-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    variance: `<p>For the scores of two models on the same questions:</p>
      <div class="math">Var(A − B) = Var(A) + Var(B) − 2 Cov(A, B)</div>
      <p>When the two succeed and fail on mostly the same questions, the covariance is large, and the difference is far less variable than either score.</p>
      <table><tr><th>Comparison</th><th>95% interval for the difference</th></tr><tr><td>Unpaired, from the two separate intervals</td><td>3 ± 7.1 points</td></tr><tr><td>Paired, from the per-question differences</td><td>3 ± 4.1 points</td></tr></table>
      <p>The paired bootstrap draws one set of question indices and applies the same indices to both models' scores. The calculation on the disagreements alone is McNemar's test.</p>
      <p class="mute">Chapter 8, section 10.</p>`,
  },
});
