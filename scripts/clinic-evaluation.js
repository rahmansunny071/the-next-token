// The clinic: a symptom, time to choose what to check first, then the likely cause, the check and the fix.
// The cases are chapter 14, section 11. Each choice that is not the cause is the cause of another case.
PLAY.add('clinic-evaluation', `
# The clinic: evaluation | card: The clinic: evaluation
source: ch14_what_went_wrong.md, section 11 "Evaluation"

topic: Bunched near the top
> picture | clinic-evaluation-1
~ see
Guide: A benchmark's scores are bunched near the top.
check: What do you check first? | *Saturation, and what caused it | Where a judge puts its preference | Whether the comparison was paired
~ why
Guide: The likely cause: saturation. Three causes look alike. The models really got better, the labels are noisy, or the test leaked.
~ note | check
Guide: The check: do the gains carry over to new tasks? If scores rise here and nowhere else, there is a leak.
see: benchmarks/4
topic: Better than anyone expected
> picture | clinic-evaluation-2
~ see
Guide: An agent scores far better than expected on a benchmark.
check: What do you check first? | How many tests are run | *What it could fetch while it was scored | Which judge was used
~ why
Guide: The likely cause: contamination at inference time. It fetched the answers while being evaluated, from the public repository or from the test file itself.
~ note | fix
Guide: The fix: cut network access during scoring, and keep the tests out of the agent's file system.
see: contamination/3
topic: The best of 30 prompts
> picture | clinic-evaluation-3
~ see
Guide: The best of 30 prompts scores well on the held-out set, and worse in use.
check: What do you check first? | An update of the judge | The order of the two answers | *What the set was used for
~ why
Guide: The likely cause: the set was used to choose, so it is no longer held out. The winner suits those particular questions.
~ note | fix
Guide: The fix: keep a set that is never looked at until the end.
see: contamination/4
topic: Whichever comes first
> picture | clinic-evaluation-4
~ see
Guide: A model judge prefers whichever answer is shown first.
check: What do you check first? | *Position bias | Length bias | Drift
~ why
Guide: The likely cause: position bias.
~ note | fix
Guide: The fix: run each pair in both orders, and keep the verdicts that agree.
see: model-judge/1
topic: Longer, or in its own style
> picture | clinic-evaluation-5
~ see
Guide: A model judge prefers longer answers, or answers in its own style.
check: What do you check first? | A set that was used to choose | *Length bias and self-preference | Answers it could fetch
~ why
Guide: The likely cause: length bias and self-preference.
~ note | check
Guide: The check: do the verdicts track the length of the answers?
~ note | fix
Guide: The fix: use a judge from a different model family.
see: model-judge/2
topic: Scores that moved overnight
> picture | clinic-evaluation-6
~ see
Guide: Scores moved overnight, and nothing in the system changed.
check: What do you check first? | Position bias | How the questions were averaged | *The version of the judge
~ why
Guide: The likely cause: drift. The judge's provider updated the model.
~ note | fix
Guide: The fix: pin the judge's version, and validate it again after any change to it.
see: model-judge/2
topic: A pass rate that never fits
> picture | clinic-evaluation-7
~ see
Guide: The judge's pass rate does not match what people find, however many items are scored.
check: What do you check first? | Too few questions | *The judge's own errors | An update of the judge
~ why
Guide: The likely cause: the judge's own error rates bias the figure. More items shrink noise, and not bias.
~ note | check
Guide: The check: measure how often the judge passes good answers and bad answers, on a set people have labelled.
~ note | fix
Guide: The fix: correct the pass rate with those two rates.
see: model-judge/4
topic: Better for the judge only
> picture | clinic-evaluation-8
~ see
Guide: The trained model improves on the judge's score, and not for people.
check: What do you check first? | *What the model was trained to please | Whether the comparison was paired | How many tests are run
~ why
Guide: The likely cause: the model learned what the judge likes.
~ note | fix
Guide: The fix: keep a set that people have labelled and that is never used for training, and measure on it.
see: judge/3
topic: Error bars that overlap
> picture | clinic-evaluation-9
~ see
Guide: The error bars of two models overlap, so it looks as if there is no difference.
check: What do you check first? | Saturation, and what caused it | The judge's own errors | *Whether the comparison was paired
~ why
Guide: The likely cause: the comparison was not paired. Both models answered the same questions, and the shared difficulty was counted as noise in both.
~ note | fix
Guide: The fix: take the difference question by question, and study those differences.
see: paired/2
topic: Alarms every night
> picture | clinic-evaluation-10
~ see
Guide: Monitoring raises alarms every night, with nothing wrong.
check: What do you check first? | *How many tests are run | The version of the judge | A leak of the test
~ why
Guide: The likely cause: many comparisons. Sixty tests at a 5% level give three false alarms a night.
~ note | fix
Guide: The fix: correct for the number of tests.
see: online/4
topic: One kind of input is still off
> picture | clinic-evaluation-11
~ see
Guide: Temperature scaling fixed the average confidence, and one kind of input is still badly off.
check: What do you check first? | How many tests are run | *What one number can correct | A set that was used to choose
~ why
Guide: The likely cause: one number applies the same correction everywhere. It cannot help a model that is overconfident on one kind of input and underconfident on another.
see: hand-over/1
`);
