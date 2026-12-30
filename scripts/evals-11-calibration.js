// Evaluation, the eleventh story: whether confidence matches accuracy, and two ways to score it.
// Every number is from chapter 8, sections 11 and 12.
PLAY.add('evals-11-calibration', `
# Does it know when it is right? | card: Calibration
source: ch08_evaluation.md, sections 11 "Calibration" and 12 "Scoring rules: the Brier score"

topic: A chance of rain
> picture | ca-rain
~ days | @100
Guide: On 100 days a forecaster says: 80% chance of rain.
~ calibrated | @80
Guide: If it rained on 80 of them, the forecaster is calibrated at that level.
~ over | @55
Guide: If it rained on only 55 of them, the forecaster is overconfident.
topic: The confidence of a model
> picture | ca-model
~ answer | @language
Guide: For a language model on a multiple-choice question, the confidence is the probability of the answer token it chose.
~ level | @calibrated
Guide: A calibrated model that says 80% is right 80% of the time, and likewise at every other level.
topic: Why models claim too much
> picture | ca-inflate
~ keeps | @loss
Guide: The training loss keeps rewarding larger scores, even when the prediction is already right. Going from 0.99 to 0.999 still lowers it.
~ grows | @grows
Guide: So confidence grows over training, while accuracy stays put. The ranking is typically fine. Only the scale is wrong.
topic: Sort them into bins
> picture | ca-bins
~ low | @Four
Guide: Take ten predictions. Four of them claim 0.65 on average, and two of those are right.
~ high | @Six
Guide: Six claim 0.95 on average, and four of those are right.
~ diagram | @diagonal
Guide: In this diagram a calibrated model lies on the diagonal. An overconfident one lies below it.
topic: The average gap
> picture | ca-gap
~ gaps | @gap
Guide: Take the gap in each bin, and weight it by how many predictions fall in it. The average is the expected calibration error.
~ value | @0.23
Guide: Here it is 0.23. A well-calibrated model is below about 0.03.
door: formula | ece
math: To see how the average gap is computed, press Show the math.
topic: Always 70%
> picture | ca-brier
~ always | @always
Guide: A model that always says 70%, and is right 70% of the time, is perfectly calibrated. And it tells you nothing about any single case.
~ sharp | @Brier
Guide: The Brier score also rewards confident predictions that are right. On average, a forecaster gets the best score only by reporting the true probabilities.
door: formula | brier
math: To see the Brier score as a formula, press Show the math.
~ recap | @overconfident
say aloud: What is an overconfident model? || A model that is right less often than it claims.
~ next
leaves open: Can confidence be repaired after training?
topic: Bend the confidence yourself
> picture | cal-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    ece: `<p>With <i>B</i> bins, <i>S</i><sub>b</sub> the predictions in bin <i>b</i>, and <i>n</i> predictions in all:</p>
      <div class="math">ECE = the sum over the bins of ( |<i>S</i><sub>b</sub>| / <i>n</i> ) × | accuracy − mean confidence |</div>
      <table><tr><th>Bin</th><th>Predictions</th><th>Mean confidence</th><th>Accuracy</th><th>Gap</th></tr><tr><td>0.6 to 0.7</td><td>4</td><td>0.65</td><td>2 of 4 = 0.50</td><td>0.15</td></tr><tr><td>0.9 to 1.0</td><td>6</td><td>0.95</td><td>4 of 6 = 0.67</td><td>0.28</td></tr></table>
      <div class="math">0.4 × 0.15 + 0.6 × 0.28 = 0.23</div>
      <p>ECE depends on the number of bins, looks only at the top prediction, and is an average. A model can score well overall and be badly wrong in the one bin where decisions get made. Look at the diagram, and not only at the number.</p>
      <p class="mute">Chapter 8, section 11, "Expected calibration error".</p>`,
    brier: `<p>The squared distance between the predicted probabilities and the truth, written as 1 for the true class and 0 for the others, summed over the classes and averaged over the examples:</p>
      <div class="math">Brier = (1/<i>n</i>) Σ<sub>i</sub> Σ<sub>c</sub> ( <i>p</i><sub>i,c</sub> − <i>y</i><sub>i,c</sub> )<sup>2</sup></div>
      <p>Three classes, a prediction of (0.7, 0.2, 0.1), and the first class is true:</p>
      <div class="math">0.3<sup>2</sup> + 0.2<sup>2</sup> + 0.1<sup>2</sup> = 0.14</div>
      <p>Lower is better. Complete confidence in the wrong class scores 2, the maximum. If the true chance of "yes" is 0.7, reporting 0.7 scores 0.42 on average, and reporting 0.9 or 0.5 scores 0.50.</p>
      <p class="mute">Chapter 8, section 12, "Scoring rules: the Brier score".</p>`,
  },
});
