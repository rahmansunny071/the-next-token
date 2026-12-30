// Evaluation, the twelfth story: confidence repaired with one number, and used to decide.
// Every number is from chapter 8, sections 13 and 14.
PLAY.add('evals-12-decision', `
# Answer, or hand over? | card: From confidence to a decision
source: ch08_evaluation.md, sections 13 "Temperature scaling" and 14 "From confidence to a decision"

topic: Divide by a single number
> picture | de-divide
~ logits | @ranking
Guide: The ranking of the logits is right, and their scale is too large. So divide them all by the same number, the temperature.
~ two | @2
Guide: At a temperature of 2, the top probability falls from 0.82 to 0.60. The predicted class is the same.
door: formula | temperature
math: To see temperature scaling as a formula, press Show the math.
topic: What it cannot repair
> picture | de-cannot
~ same | @never
Guide: It never changes a prediction. So accuracy is exactly what it was.
~ arithmetic | @arithmetic
Guide: But suppose a model claims 95% on arithmetic questions, and is right 70% of the time.
~ geography | @geography
Guide: On geography questions it claims 60%, and is right 85% of the time. A single temperature cannot repair both.
topic: Fit it on held-out data
> picture | de-fit
~ frozen | @temperature
Guide: The temperature is fitted on a held-out set, with the model's weights frozen. A few hundred examples and a few seconds are enough.
~ train | @training
Guide: On the training set the model looks more accurate than it is, and the temperature would be too small.
topic: Put costs on the outcomes
> picture | de-costs
~ costs | @wrong
Guide: Now act on the confidence. A wrong answer costs 50. Handing over to a person costs 5.
~ eighty | @0.8
= The confidence is 0.8. What should the system do? | answer | hand over
~ hand | @10
Guide: Hand over. The expected cost of answering is 10, and a person costs 5.
~ answer | @0.95
Guide: At a confidence of 0.95 it is 2.5. So answer. The line between the two is at 0.9.
door: derivation | threshold
math: To see where the line comes from, press Show the math.
topic: When the confidence is wrong
> picture | de-lies
~ stated | @overconfident
Guide: With an overconfident model, a stated 0.9 might mean 0.7 in reality. Then the real expected cost is 15, and not 5.
~ safe | @Calibrate
Guide: Calibrate first. Or try every threshold on held-out data with known answers, and take the cheapest.
topic: A system that does nothing
> picture | de-nothing
~ all | @everything
Guide: A model that hands over everything is never wrong.
~ report | @report
Guide: So report how often the system declined, next to how often it was right.
~ recap | @answer
say aloud: When should the system answer? || When the expected cost of answering is lower than the cost of handing over.
topic: Set the costs yourself
> picture | de-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    temperature: `<p>The logits <i>z</i> are divided by a single number <i>T</i> before the softmax:</p>
      <div class="math"><i>p</i><sub>i</sub> = <i>e</i><sup><i>z</i><sub>i</sub> / <i>T</i></sup> / Σ<sub>j</sub> <i>e</i><sup><i>z</i><sub>j</sub> / <i>T</i></sup></div>
      <p>For logits (3, 1, 0.5), the top probability is 0.82 at <i>T</i> = 1 and 0.60 at <i>T</i> = 2. Above 1 it lowers confidence, and below 1 it sharpens it. <i>T</i> is chosen to minimise the cross-entropy on held-out data.</p>
      <p class="mute">Chapter 8, section 13, "Temperature scaling".</p>`,
    threshold: `<p>A wrong answer costs <i>C</i><sub>wrong</sub>, and handing over costs <i>C</i><sub>hand</sub>. With a calibrated confidence <i>c</i>, answering has an expected cost of (1 − <i>c</i>) <i>C</i><sub>wrong</sub>. The system should answer when that is below <i>C</i><sub>hand</sub>:</p>
      <div class="math"><i>c</i> &gt; 1 − <i>C</i><sub>hand</sub> / <i>C</i><sub>wrong</sub> = 1 − 5/50 = 0.9</div>
      <table><tr><th>Confidence</th><th>Expected cost of answering</th><th></th></tr><tr><td>0.95</td><td>0.05 × 50 = 2.5</td><td>less than 5: answer</td></tr><tr><td>0.8</td><td>0.2 × 50 = 10</td><td>more than 5: hand over</td></tr><tr><td>0.9 stated, 0.7 in reality</td><td>0.3 × 50 = 15</td><td>three times the price of the hand-over</td></tr></table>
      <p class="mute">Chapter 8, section 14, "From confidence to a decision".</p>`,
  },
});
