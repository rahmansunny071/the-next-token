// Post-training by copying, the second story: the examples to copy, who writes them, and the check that keeps the good ones.
// Everything is from chapter 4, section 2, up to "Where the demonstrations come from".
PLAY.add('copying-2-demonstrations', `
# The examples to copy | card: Demonstrations
source: ch04_post_training.md, section 2 "Supervised fine-tuning"

topic: Show it, many times
> picture | demo-row
~ row | @show
Guide: The simplest repair is to show the model what answering looks like, many times, and train it to do the same. That is supervised fine-tuning, SFT for short.
~ reply | @demonstration
Guide: One training example is a conversation and the reply we want. The reply is called a demonstration, because it shows the behaviour without explaining it.
~ same | @same
Guide: The model is the same, and so is the training step. The data is what changes first.
topic: One question, or a conversation
> picture | turns
~ single | @one
~ multi | @several
Guide: A row with one user message and one reply is single-turn. A conversation with several exchanges is multi-turn.
Guide: This one holds three demonstrations. Every assistant turn is one, and everything before it is the context it was written in.
~ alone | @Italy
Guide: "And of Italy?" means nothing alone. The model has to look back at the first question.
topic: Why single-turn rows are not enough
> picture | follow-up
~ guess | @model
= A model is trained only on single-turn rows. What does it do with a follow-up? | It looks back | It treats it as a new conversation
~ new | @new
Guide: It answers the first question well, and then treats each follow-up as a new conversation.
~ reward | @reward
Guide: The loss can only teach what the rows reward. In a single-turn row there is nothing earlier to look at.
topic: What a dataset mixes
> picture | mixture
~ kinds | @kind
Guide: No one kind of row covers what an assistant is asked to do. So a dataset mixes single questions with whole conversations.
~ system | @system
Guide: Some rows start with a system prompt, which gives standing instructions, and some do not.
~ more | @tool
Guide: Some rows call a tool. And in some, the right reply is to decline, or to ask what the user meant.
topic: Who writes the replies?
> picture | writers
~ people | @People
Guide: People can write them. That is slow and expensive, and gives the best control over tone and correctness.
~ teacher | @stronger
Guide: Or a stronger model writes them. It is called the teacher, and the model being trained is the student. This is the most common source today.
~ earlier | @earlier
Guide: Or an earlier version of the same model writes many candidate replies, and only the best are kept.
topic: The check
> picture | the-check
~ test | @writes
Guide: When a model writes, not every candidate becomes a row. Each one is tested, and only those that pass are kept. This is called rejection sampling.
~ who | @program
Guide: A program can run the code in a reply. A judge model can say whether the answer is polite and stays on the question. And a person reads a sample by hand.
~ before | @before
Guide: All of this happens once, before training. During SFT the student writes nothing. It is shown the kept reply, and trained to predict it one token at a time.
topic: A mistake is a target
> picture | mistake
~ many | @thousand
Guide: A few thousand conversations are enough for one narrow job. A general assistant takes up to the low millions.
~ target | @mistake
Guide: Quality matters more than volume. SFT rewards reproducing each reply token for token, so a mistake in the data is not noise that averages out. It is a target.
~ recap | @answer
say aloud: Why does a model need multi-turn rows? || Only there does a later reply depend on earlier turns. Without them, it treats each follow-up as a new conversation.
~ open
leaves open: The model reads one sequence of tokens. How does it know who is speaking?
topic: Be the check yourself
> picture | check-yourself
> play
`);
