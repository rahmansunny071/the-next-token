# Evaluation: chapter 8 in twelve stories, and the clinic's 11 cases (#297)

The maintainer unparked evaluation on 2026-12-30 ("Also add the evals chapter for now") and has not reviewed chapter 8 itself. The stories follow the pattern of the others. The spoken lines are in the scripts; each script names its sections.

| Story | Script | Sections of chapter 8 | Topics |
|---|---|---|---|
| What are you entitled to conclude? | `evals-1-parts` | "Overview: what you are learning here", "The question" and 1 "What an evaluation is" | A score has moved; Three parts; Who grades?; Easy to measure, and not the thing; The thing, until it was optimised; What perplexity can say; Be the grader yourself |
| What is a benchmark number worth? | `evals-2-benchmarks` | sections 1 "What an evaluation is" and 2 "Benchmarks, construct validity and saturation" | Two ways to average; What each average says; Does it measure what it claims?; Near the ceiling; Three causes; Mix the questions yourself |
| Has the model seen the test? | `evals-3-contamination` | section 3 "Contamination" | The test is on the web; Runs of three words; What the check misses; A leak without training; Looking spends it; A canary; Check a sentence yourself |
| When the grader is a model | `evals-4-judge` | section 4 "When the grader is a model" | One answer, or two; It likes a place; It likes length, and itself; A count that is off; More questions do not repair it; Set the judge's errors yourself |
| Do two graders agree? | `evals-5-agreement` | section 5 "Human evaluation and agreement" | It sounds respectable; Agreement from nothing; Above the floor; When people disagree; The human figure next to it; Set the two graders yourself |
| At least once, or every time? | `evals-6-attempts` | section 6 "Repeated attempts, and what they cost" | Two different questions; Six of ten; The more attempts; Something has to pick; Accuracy has a price; Draw the attempts yourself |
| What happens with real users? | `evals-7-online` | section 7 "Offline and online evaluation" | Offline and online; What is assigned; What must not get worse; Peeking; Sixty tests a night; Run the tests yourself |
| A score is an estimate | `evals-8-variance` | "Overview: what you are learning here" and section 8 "Variance: a score is an estimate" | The same system, again; Other questions; A range, not a point; How many questions?; Noise, read as a signal; Draw the questions yourself |
| A range for any number | `evals-9-bootstrap` | section 9 "The bootstrap" | A stand-in; Draw, and put it back; Why put it back?; A few thousand times; Where it works; Draw the resamples yourself |
| Is the new one really better? | `evals-10-paired` | "Overview: what you are learning here" and section 10 "Comparing two systems" | Ranges that overlap; The same questions; Question by question; A narrower range; What carries the evidence; Toss the coins yourself |
| Does it know when it is right? | `evals-11-calibration` | sections 11 "Calibration" and 12 "Scoring rules: the Brier score" | A chance of rain; The confidence of a model; Why models claim too much; Sort them into bins; The average gap; Always 70%; Bend the confidence yourself |
| Answer, or hand over? | `evals-12-decision` | sections 13 "Temperature scaling" and 14 "From confidence to a decision" | Divide by a single number; What it cannot repair; Fit it on held-out data; Put costs on the outcomes; When the confidence is wrong; A system that does nothing; Set the costs yourself |

- **Joined:** sections 11 and 12 (calibration and the Brier score), and 13 and 14 (temperature scaling and the decision). Section 1's averages are told with the benchmarks.
- **Left out:** the drill and "Check yourself", as in every chapter.
- **On the home page:** a chapter "Evaluation" of its own, after the stages, because it measures models of every stage.
- **In Audio:** four lines that need their picture have other words in `by-ear.js`.
- **Pictures:** `pictures/evals-*.js`; what they share is `PLAY.film.eval` in `evals-parts.js`. The numbers in them are the chapter's; bars and dots without a number are sketches.
- **Clinic:** `clinic-evaluation` holds chapter 14, section 11. The case on a judge's score points to the judge story of chapter 5.
- **In the same pull request:** the line "From the lab: …" leaves the bar at the foot of a story (#298). The `source:` lines stay in the scripts, because the checks read them.
