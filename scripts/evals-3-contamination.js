// Evaluation, the third story: a test that has been seen, in training, while it is taken, or by choosing.
// Every number is from chapter 8, section 3.
PLAY.add('evals-3-contamination', `
# Has the model seen the test? | card: Contamination
source: ch08_evaluation.md, section 3 "Contamination"

topic: The test is on the web
> picture | ct-web
~ web | @benchmark
Guide: A benchmark measures ability only if the model has not seen its answers. But published benchmarks are on the web, and the web is what models are trained on.
~ compare | @compare
Guide: So compare the two. Take every run of consecutive tokens in the test, and look for it in the training data.
topic: Runs of three words
> picture | ct-runs
~ four | @runs
Guide: Take runs of three words. This test sentence contains four of them.
~ found | @training
Guide: The training data contains the lower sentence. Two of the four runs are found there. So the overlap is 50%.
~ thirteen | @13
Guide: A common choice is 13 tokens. That is long enough that a match is unlikely to be coincidence.
topic: What the check misses
> picture | ct-misses
~ copy | @catches
Guide: It catches copies, word for word. It does not catch a paraphrase or a translation.
~ api | @needs
Guide: And it needs the training data. For a model behind an API, you do not have that.
~ signs | @signs
Guide: Then look for other signs. The score drops sharply on freshly written questions. Or the model can complete a test question from its first few words.
topic: A leak without training
> picture | ct-tools
~ fetch | @tools
Guide: A model with tools can fetch the answers while it is being evaluated.
~ how | @web
Guide: With web access it can find the benchmark's public repository. An agent with a shell can read the test file.
~ cut | @network
Guide: Cleaning the training data does nothing about this. Cut the network during scoring, and keep the tests out of the agent's file system.
topic: Looking spends it
> picture | ct-heldout
~ sealed | @held-out
Guide: A held-out set is one that has never been used for training, for tuning, or for choosing between models.
~ thirty | @30
= You try 30 versions of a prompt on it, and keep the best. Is its score fair? | yes, nothing was trained | no, it is too high
~ best | @chosen
Guide: It is too high. The winner was chosen because it suits those particular questions.
~ spend | @look
Guide: Every time you look at a score and then change something, you spend a little of the set's independence.
topic: A canary
> picture | ct-canary
~ string | @canary
Guide: A canary string is a unique, random-looking identifier in a benchmark's files. If it turns up in the training data, the file is in there too.
~ oneway | @proves
Guide: Finding it proves exposure. Not finding it proves nothing, because questions get copied without it.
~ recap | @never
say aloud: Why can a set that was never trained on still give a score that is too high? || Because it was used to choose. The winner suits those particular questions.
~ next
leaves open: Many answers have no exact match. Who grades those?
topic: Check a sentence yourself
> picture | ct-yourself
> play
`);
