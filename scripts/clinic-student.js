// The clinic: a symptom, time to choose what to check first, then the likely cause, the check and the fix.
// The cases are chapter 14, section 6. Each choice that is not the cause is the cause of another case.
PLAY.add('clinic-student', `
# The clinic: a student and its teacher | card: The clinic: a student and its teacher
source: ch14_what_went_wrong.md, section 6 "Distillation and synthetic data"

topic: The teacher's mistakes
> picture | clinic-student-1
~ see
Guide: The student repeats the teacher's mistakes.
check: What do you check first? | The temperature | Where the test data comes from | *The teacher's mistakes
~ why
Guide: The likely cause: it was trained to. Distillation copies errors as faithfully as it copies skill.
~ note | fix
Guide: The fix: keep the true label in the loss, or filter the teacher's outputs with a check.
see: student/6
topic: Sure, and wrong
> picture | clinic-student-2
~ see
Guide: The student is confidently wrong.
check: What do you check first? | *The teacher's confidence | The rare cases | The teacher's habits
~ why
Guide: The likely cause: it copied the teacher's confidence, including where the teacher was wrong.
~ note | check
Guide: The check: measure, on real data, whether its confidence matches how often it is right.
see: student/6
topic: One shape for every reply
> picture | clinic-student-3
~ see
Guide: Every reply opens the same way, and has the same shape.
check: What do you check first? | The teacher's confidence | *The teacher's habits | The temperature
~ why
Guide: The likely cause: a generator has habits, and the student learns them more uniformly than the teacher had them.
~ note | fix
Guide: The fix: cap repeated phrasings, and vary the prompts that produce the data.
see: student/5
topic: Good on made-up tests only
> picture | clinic-student-4
~ see
Guide: Scores are good on synthetic test data, and poor on real users.
check: What do you check first? | The teacher's mistakes | The rare cases | *Where the test data comes from
~ why
Guide: The likely cause: the test data came from the same generator, and shares its habits.
~ note | fix
Guide: The fix: hold out real data for measuring.
see: student/6
topic: Worse with each generation
> picture | clinic-student-5
~ see
Guide: Quality falls with each generation of models trained on the last one's outputs.
check: What do you check first? | *The rare cases | The teacher's confidence | The temperature
~ why
Guide: The likely cause: each round loses some of the rare cases, and they never come back.
~ note | fix
Guide: The fix: keep real data in the mix at every round.
see: student/6
topic: A loss that barely moves
> picture | clinic-student-6
~ see
Guide: The soft-label loss barely moves.
check: What do you check first? | Where the test data comes from | *The temperature | The teacher's habits
~ why
Guide: The likely cause: the temperature is 1 and the teacher is confident, so the targets are nearly hard labels.
~ note | fix
Guide: The fix: raise the temperature to between 2 and 4, and check that the loss is scaled up to match.
see: soft-labels/3
`);
