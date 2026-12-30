// Evaluation, the first story: the three parts of an evaluation, and two ways a number misleads.
// Every number is from chapter 8, "The question" and section 1.
PLAY.add('evals-1-parts', `
# What are you entitled to conclude? | card: What an evaluation is
source: ch08_evaluation.md, "Overview: what you are learning here", "The question" and 1 "What an evaluation is"

topic: A score has moved
> picture | ev-moved
~ up | @changed
Guide: You changed something: the data, the training method, or the prompt. A score went from 71 to 74.
~ doubt | @sample
Guide: But a score is computed on a sample of questions. On another sample it would have been different, and three points may be noise.
~ ask | @moves
Guide: So when a score moves, what are you entitled to conclude?
topic: Three parts
> picture | ev-parts
~ tasks | @tasks
Guide: An evaluation has three parts. The tasks are a sample of what the model will meet in use.
~ grader | @grader
Guide: The grader turns an output into a score.
~ sum | @aggregation
Guide: And the aggregation makes a single number out of the scores of all the questions. Each part can go wrong on its own.
topic: Who grades?
> picture | ev-graders
~ row | 0 | @exact
Guide: An exact match is cheap and objective, but it works only for closed answers.
~ row | 1 | @program
Guide: A program can run code against tests. The tests can be incomplete.
~ row | 2 | @Counting
Guide: Counting the words shared with a reference rewards wording, and not correctness.
~ row | 3 | @People
Guide: People are the standard that everything else is checked against. They are slow, expensive and inconsistent.
~ row | 4 | @strong
Guide: A strong model can apply the rubric at scale. It has biases, and must itself be checked.
topic: Easy to measure, and not the thing
> picture | ev-overlap
~ reference | @reference
Guide: The reference answer is: the meeting is on Tuesday.
~ two | @two
= Here are two answers. Which one shares more words with the reference? | the first | the second
~ count | @wrong
Guide: The first, and it is the wrong one. It shares four of five words with the reference. The right one shares only one.
~ rank | @ranks
Guide: A score based on shared words ranks the wrong answer far above the right one.
topic: The thing, until it was optimised
> picture | ev-target
~ fair | @support
Guide: A support assistant is scored on the share of conversations that end without the user asking for a person. That was a fair sign of a solved problem.
~ tune | @tuned
Guide: Then the system is tuned on it, and it learns to make asking for a person difficult.
~ worse | @number
Guide: The number goes up, and the users are worse off.
topic: What perplexity can say
> picture | ev-perplexity
~ cheap | @evaluation
Guide: Perplexity is an evaluation too, the cheapest one, and the right one for comparing two pretraining runs.
~ pages | @predicts
Guide: But it says how well a model predicts text, and not whether it can do a task.
~ chat | @base
Guide: On ordinary web pages the base model is the better predictor, and it is the worse assistant.
~ recap | @ways
say aloud: In what two ways does a number mislead? || Either it is easy to measure, but it is not the thing you care about. Or it was the thing, until the system learned to satisfy the number instead.
~ next
leaves open: Many questions become a single number. How are they added up?
topic: Be the grader yourself
> picture | ev-grade-yourself
> play
`);
