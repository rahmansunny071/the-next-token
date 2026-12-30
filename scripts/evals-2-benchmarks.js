// Evaluation, the second story: two ways to average, and what makes a benchmark useless.
// Every number is from chapter 8, sections 1 and 2.
PLAY.add('evals-2-benchmarks', `
# What is a benchmark number worth? | card: Benchmarks and saturation
source: ch08_evaluation.md, sections 1 "What an evaluation is" and 2 "Benchmarks, construct validity and saturation"

topic: Two ways to average
> picture | bm-averages
~ groups | @model
Guide: A model gets 95% of 1,000 easy lookups right, and 30% of 20 hard questions.
= What is its score? | 94% | 62.5% | both are correct
~ micro | @every
Guide: Pool every question, and it is 94%. That is the micro-average. The large category dominates.
~ macro | @two
Guide: Average the two categories, and it is 62.5%. That is the macro-average. Every category counts the same.
door: derivation | averages
math: To see both averages worked out, press Show the math.
topic: What each average says
> picture | bm-says
~ mix | @first
Guide: The first says how often the model is right on this mix of traffic.
~ kinds | @second
Guide: The second says how well it does across the kinds of task, and adding more easy questions cannot raise it.
~ hides | @hides
Guide: A single average is where a collapse on one category hides. So report the number of each category next to it.
topic: Does it measure what it claims?
> picture | bm-validity
~ options | @options
Guide: A question with four options can be answered by ruling options out.
~ puzzle | @reasoning
Guide: A reasoning score can come from recognising the pattern of a familiar puzzle.
~ use | @construct
Guide: Whether a benchmark measures what it claims is called construct validity. When it is low, a gain on the benchmark does not show up in use.
topic: Near the ceiling
> picture | bm-ceiling
~ three | @systems
= Three systems score 97%, 98% and 98.4% on 500 questions. Which one is the best? | the third | nobody can say
~ ranges | @range
Guide: Each score is the middle of a range, about 1.2 points to each side. The three ranges cover one another.
~ shuffle | @another
Guide: On another 500 questions, the order of the three could be different.
~ flat | @saturated
Guide: The benchmark is saturated. It cannot tell the best systems apart any more.
topic: Three causes
> picture | bm-causes
~ cause | 0 | @models
Guide: Perhaps the models really got better. Then the gain carries over to new tasks, and it is time for a harder benchmark.
~ cause | 1 | @labels
Guide: Perhaps the labels are noisy. Then scores stall below 100%, and the remaining errors are items with a wrong answer key.
~ cause | 2 | @leaked
Guide: Or the test leaked. Then scores rise here and nowhere else.
~ recap | @ranking
say aloud: When does ranking systems on a benchmark mean nothing? || When the best systems all score near the ceiling. Then the range around each score covers the others.
~ next
leaves open: How does a test leak?
topic: Mix the questions yourself
> picture | bm-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    averages: `<table><tr><th></th><th>Questions</th><th>Right</th></tr><tr><td>Easy lookups</td><td>1,000</td><td>95%, which is 950</td></tr><tr><td>Hard questions with several steps</td><td>20</td><td>30%, which is 6</td></tr></table>
      <p>The micro-average pools every question:</p>
      <div class="math">(950 + 6) / 1,020 = 94%</div>
      <p>The macro-average takes the accuracy of each category, and averages those:</p>
      <div class="math">(95 + 30) / 2 = 62.5%</div>
      <p class="mute">Chapter 8, section 1, "Adding up: micro and macro averages".</p>`,
  },
});
