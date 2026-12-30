// Evaluation, the eighth story: the standard error of a score, and how many questions a claim needs.
// Every number is from chapter 8, section 8.
PLAY.add('evals-8-variance', `
# A score is an estimate | card: The standard error
source: ch08_evaluation.md, "Overview: what you are learning here" and section 8 "Variance: a score is an estimate"

topic: The same system, again
> picture | va-runs
~ five | @system
Guide: Run the same system on the same questions, again and again. It scores 71, 73, 70, 74 and 72.
~ new | @new
Guide: Now a single run of a new system scores 73. That has shown nothing yet.
~ repeat | @run-to-run
Guide: This spread is the run-to-run variance. Measure it by repeating the run.
topic: Other questions
> picture | va-sample
~ draw | @second
Guide: The second kind of noise comes from the questions. They are a finite sample. Had you drawn different ones from the same pool, the score would be slightly different.
~ wobble | @size
Guide: The size of that wobble is the standard error.
topic: A range, not a point
> picture | va-interval
~ right | @255
Guide: A model gets 255 of 300 questions right. That is 85%, and the standard error is 2.1 points.
~ range | @range
Guide: That gives a range from 81 to 89, the 95% interval. A different 300 questions could plausibly have given anything in it.
door: formula | error
math: To see how the range is computed, press Show the math.
topic: How many questions?
> picture | va-many
~ twenty | @20
= With 20 questions, how wide is the range around 85%? | 2 points to each side | 16 points to each side
~ widths | @16
Guide: 16 points to each side. That supports almost nothing. With 100 questions it is 7 points, with 300 it is 4, and with 1,000 it is 2.2.
~ four | @halve
Guide: To halve the range, you need four times the questions.
topic: Noise, read as a signal
> picture | va-noise
~ moves | @evaluation
Guide: An evaluation with 20 questions will show movement on every change you make, all of it noise.
~ team | @team
Guide: A team that watches it learns to treat noise as signal.
~ recap | @conclude
say aloud: A score went from 71 to 74 on 100 questions. What can you conclude? || Nothing yet. With 100 questions, the range is about 7 points to each side.
~ next
leaves open: The formula covers only a simple proportion. What gives a range for everything else?
topic: Draw the questions yourself
> picture | va-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    error: `<p>Each question is right or wrong, a coin with unknown bias. With a fraction <i>p̂</i> right on <i>n</i> questions, the standard error is</p>
      <div class="math">SE = √( <i>p̂</i> (1 − <i>p̂</i>) / <i>n</i> ) = √(0.85 × 0.15 / 300) = 0.021</div>
      <p>A normal variable falls within 1.96 standard errors of its mean 95% of the time, so the interval is</p>
      <div class="math">85 ± 1.96 × 2.1, which is 81 to 89</div>
      <p>"95%" is a statement about the procedure: if the whole evaluation were repeated on fresh samples many times, 95% of the intervals built this way would contain the true value.</p>
      <p>The error falls as 1/√<i>n</i>, so half the interval needs four times the questions. Near 0 or 1, or with small <i>n</i>, the Wilson interval is the standard replacement.</p>
      <p class="mute">Chapter 8, section 8, "The standard error of an accuracy" and "How many questions you need".</p>`,
  },
});
