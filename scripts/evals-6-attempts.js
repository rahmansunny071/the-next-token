// Evaluation, the sixth story: pass@k, pass^k, and what more attempts cost.
// Every number is from chapter 8, section 6.
PLAY.add('evals-6-attempts', `
# At least once, or every time? | card: pass@k and pass^k
source: ch08_evaluation.md, section 6 "Repeated attempts, and what they cost"

topic: Two different questions
> picture | at-two
~ tries | @random
Guide: Generation is random, so the same question can be attempted several times.
~ any | @one
Guide: pass@k asks: does at least one of the attempts succeed? That is right for code, where the tests tell you which attempt worked.
~ every | @all
Guide: pass^k asks: do all of the attempts succeed? That is right for an agent acting for a user, where every run has to work.
topic: Six of ten
> picture | at-ten
~ ten | @Ten
Guide: Ten attempts at the same question. Six succeed.
~ three | @three
= Pick three of the ten at random. How often is at least one of them a success? | 60% | 97%
~ capable | @97%
Guide: 97% of the time. And all three are a success only 17% of the time.
~ same | @capable
Guide: The same model is 97% capable, and 17% reliable.
door: derivation | product
math: To see how both numbers are counted, press Show the math.
topic: The more attempts
> picture | at-curves
~ grow | @more
Guide: With more attempts, pass@k climbs toward certainty, and pass^k falls toward zero.
~ honest | @report
Guide: Which one a report quotes says a lot about what its author wants you to believe. For anything that acts for a user, the second is the honest one.
topic: Something has to pick
> picture | at-verifier
~ tests | @pick
Guide: pass@k needs a verifier that can pick the winning attempt, such as unit tests.
~ without | @Without
Guide: Without one, it says only that a correct answer is somewhere among the samples, and not which one it is.
topic: Accuracy has a price
> picture | at-price
~ dial | @buy
Guide: More samples buy accuracy with tokens, time and money.
~ fifteen | @three
Guide: A system that scores three points higher at fifteen times the cost is not clearly better.
~ frontier | @Pareto
Guide: So report both. The configurations for which no other is both cheaper and more accurate are the Pareto frontier.
~ recap | @reliable
say aloud: Which of the two measures how reliable a model is? || pass^k, because every single attempt has to succeed.
~ next
leaves open: All of this uses a fixed set of questions. What happens with real users?
topic: Draw the attempts yourself
> picture | at-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    product: `<p>With <i>n</i> attempts, <i>c</i> of them successes, and <i>k</i> of them picked at random without replacement:</p>
      <div class="math">pass@<i>k</i> = 1 − the chance that none of the <i>k</i> succeeded</div>
      <div class="math">pass@3 = 1 − (4 · 3 · 2) / (10 · 9 · 8) = 0.97</div>
      <div class="math">pass<sup>3</sup> = (6 · 5 · 4) / (10 · 9 · 8) = 0.17</div>
      <p>The naive estimate treats the observed 60% as if it were the exact success rate, and as if attempts could repeat. It gives 0.94 and 0.22, and it is biased.</p>
      <p class="mute">Chapter 8, section 6.</p>`,
  },
});
