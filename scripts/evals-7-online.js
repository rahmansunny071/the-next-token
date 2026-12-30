// Evaluation, the seventh story: A/B tests, and why looking often finds things that are not there.
// Every number is from chapter 8, section 7.
PLAY.add('evals-7-online', `
# What happens with real users? | card: A/B tests
source: ch08_evaluation.md, section 7 "Offline and online evaluation"

topic: Offline and online
> picture | on-two
~ offline | @offline
Guide: Everything so far is offline: a fixed set of items, and no users. It is only as good as the set's resemblance to real traffic.
~ online | @live
Guide: Online evaluation uses live traffic. Each unit is assigned at random to the current system or to the new one. That is an A/B test.
topic: What is assigned
> picture | on-unit
~ request | @faster
Guide: Say the answers arrive faster. Then each request can be assigned by itself, because a user cannot tell which system served it.
~ user | @tone
Guide: Say the tone is new. Then a user has to stay with the same system. Otherwise they would react to the inconsistency, and not to either tone.
topic: What must not get worse
> picture | on-guardrail
~ primary | @primary
Guide: The primary metric is the quantity that the experiment is meant to move. It is named in advance.
~ guard | @guardrail
Guide: A guardrail metric is one that must not get worse. A new system may complete 2% more tasks, and take 40% longer at the 95th percentile.
~ novelty | @clicks
Guide: And a new answer format gets more clicks in its first week, because it is new. By the third week the rate is back where it was.
topic: Peeking
> picture | on-peeking
~ one | @no
Guide: Two systems with no real difference between them. A single look at the end gives a false alarm 5% of the time.
~ look | @20
= What if you look 20 times along the way, and stop at the first good moment? | still 5% | 25%
~ quarter | @25%
Guide: Then it is 25% of the time. Checking again and again, and stopping at the first good moment, is called peeking.
~ fix | @Fix
Guide: Fix the size of the sample in advance.
topic: Sixty tests a night
> picture | on-sixty
~ grid | @Watch
Guide: Watch 10 systems on 6 metrics every night. That is 60 tests.
~ alarms | @3
Guide: Expect 3 false alarms a night, with nothing wrong. Within a week nobody reads the alerts.
~ correct | @number
Guide: So correct for the number of tests. The same caution applies when you try twenty variants and report the best.
door: derivation | corrections
math: To see the two usual corrections, press Show the math.
~ recap | @peeking
say aloud: Why does peeking raise the number of false alarms? || Every look is one more test. Run enough tests, and something will look significant.
~ next
leaves open: How much of a score is noise?
topic: Run the tests yourself
> picture | on-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    corrections: `<p>A 5% significance level means a 1 in 20 chance of a false alarm per test. 60 tests give 3 of them.</p>
      <p><b>Bonferroni</b> divides the threshold by the number of tests, 0.05/60 ≈ 0.0008. It controls the chance of even one false alarm, and is strict enough to hide real problems.</p>
      <p><b>Benjamini-Hochberg</b> controls the proportion of alarms that are false. Sort the <i>k</i> p-values, find the largest rank <i>i</i> whose p-value is at most (<i>i</i>/<i>k</i>) × 0.05, and flag everything up to it. An example with 5 tests:</p>
      <table><tr><th>Rank</th><th>p-value</th><th>Bonferroni, 0.05/5</th><th>Benjamini-Hochberg, (<i>i</i>/5) × 0.05</th></tr><tr><td>1</td><td>0.001</td><td>0.01: flagged</td><td>0.01: below it</td></tr><tr><td>2</td><td>0.012</td><td>0.01: not flagged</td><td>0.02: below it</td></tr><tr><td>3</td><td>0.020</td><td>0.01: not flagged</td><td>0.03: below it</td></tr><tr><td>4</td><td>0.040</td><td>0.01: not flagged</td><td>0.04: at it</td></tr><tr><td>5</td><td>0.30</td><td>0.01: not flagged</td><td>0.05: above it</td></tr></table>
      <p>Bonferroni flags one test. Benjamini-Hochberg flags the first four.</p>
      <p class="mute">Chapter 8, section 7, "Many comparisons".</p>`,
  },
});
