// Evaluation, the fourth story: a model as the grader, its biases, and a pass rate that more questions do not repair.
// Every number is from chapter 8, section 4.
PLAY.add('evals-4-judge', `
# When the grader is a model | card: Model judges
source: ch08_evaluation.md, section 4 "When the grader is a model"

topic: One answer, or two
> picture | mj-forms
~ gives | @output
Guide: For open-ended output there is no exact match. So a strong model is given the question, the answer and a rubric, and is asked to grade.
~ point | @one
Guide: The judge can grade one answer against the rubric. That is called pointwise.
~ pair | @choose
Guide: Or it can choose between two answers. That is called pairwise.
topic: It likes a place
> picture | mj-position
~ first | @X
Guide: Show answer X first, and the judge picks X. Show answer Y first, and it picks Y.
~ slot | @first
Guide: It preferred the first one both times. That says nothing about X or Y.
~ both | @run
Guide: So run each pair in both orders, and keep the verdicts that agree.
topic: It likes length, and itself
> picture | mj-biases
~ long | @longer
Guide: Judges prefer longer answers. Check whether the verdicts follow the length.
~ family | @favours
Guide: A judge favours text from its own model family. So use a judge from a different family.
~ drift | @strictness
Guide: And its strictness can change when its provider updates the model. So pin the version.
topic: A count that is off
> picture | mj-count
~ truth | @100
Guide: Take 100 answers. 77 of them are truly good.
~ good | @90%
Guide: The judge passes 90% of the good ones. That is 69. It fails the other 8.
~ badones | @20%
Guide: It also passes 20% of the bad ones. That is 5.
~ total | @74
Guide: So it reports 74 passes, and the truth is 77.
topic: More questions do not repair it
> picture | mj-more
~ more | @more
= Would more test items bring the count closer to the truth? | yes | no
~ bias | @bias
Guide: No. This is a bias, and not noise. It comes from the judge's error rates, and not from the size of the sample.
~ back | @know
Guide: But if you know the two rates, you can work back from 74 to 77. They come from a set that people have labelled.
door: formula | correct
math: To see how the truth is worked out from the judge's count, press Show the math.
~ recap | @pass
say aloud: Why is a judge's pass rate biased? || It fails some good answers, and it passes some bad ones. Here the 8 that it failed outnumber the 5 that it passed.
~ next
leaves open: The judge is checked against people. Do people agree with each other?
topic: Set the judge's errors yourself
> picture | mj-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    correct: `<p>Let TPR be the judge's true-positive rate, the fraction of truly good answers it passes, and FPR its false-positive rate, the fraction of truly bad answers it passes. If the true pass rate is <i>π</i>, the judge passes the fraction</p>
      <div class="math"><i>q</i> = <i>π</i> · TPR + (1 − <i>π</i>) · FPR</div>
      <p>Solved for the truth:</p>
      <div class="math"><i>π</i> = (<i>q</i> − FPR) / (TPR − FPR)</div>
      <p>With 74% passed, a TPR of 0.90 and an FPR of 0.20:</p>
      <div class="math"><i>π</i> = (0.74 − 0.20) / (0.90 − 0.20) = 0.77</div>
      <p>The two rates are measured on a calibration set with human labels, and the interval on the corrected figure has to include the uncertainty from that set too.</p>
      <p class="mute">Chapter 8, section 4, "A judge's pass rate is biased, not only noisy".</p>`,
  },
});
