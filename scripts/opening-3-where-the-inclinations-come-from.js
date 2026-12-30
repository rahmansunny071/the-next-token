// Opening, scene 3. The book-reading analogy and the strip of four stages are the maintainer's own framing.
// The replies are the chapters': the list of questions (chapter 4, "The question"), "Capital of France?" and "Paris."
// (chapter 4, section 2) and the two answers about a mutex (chapter 5, section 1.2).
PLAY.add('opening-3-where-the-inclinations-come-from', `
# Where the inclinations come from | card: Pretraining and post-training
source: ch03_pretraining.md, "Overview: what you are learning here" and "The question" · ch04_post_training.md, "The question" and 2 "Supervised fine-tuning" · ch05_rl_alignment.md, "The question", 1.2 "The data, row by row" and 3.1 "The three stages of RLHF" · ch07_inference.md, "The whole path of a request"

topic: Shaped by what we read
> picture | shaped
~ read | @read
~ hear | @hear
~ meet | @interact
Guide: Start with people. How we communicate is shaped by what we read, what we hear and what we interact with.
~ books | @books
Guide: To keep it simple, say that books are the only source.
topic: Trained by reading
> picture | reading
~ pages
~ text | @pile
~ guess | @predict
~ measure | @measure
~ adjust | @adjust
Guide: A model's reading is called pretraining. It gets a very large pile of text and one repeated operation: predict the next token, measure how wrong you were, adjust.
~ slide | @position
Guide: Nobody labels the data. The text is its own supervision: at every position the right answer is the token that actually came next.
~ clear
~ learn | spelling | 0 | @spelling
~ learn | grammar | 1 | @grammar
~ learn | facts | 2 | @facts
~ learn | arithmetic | 3 | @arithmetic
~ learn | how arguments are built | 4 | @arguments
Guide: To get good at this, the model has to learn spelling, grammar, facts, arithmetic and how arguments are built, because all of those help predict what comes next.
~ bars | @probabilities
Guide: So the probabilities come from the text it has read.
topic: The wrong job
> picture | wrongjob
~ ask
= This model has only read. Give it "What is the capital of France?" What may it write next? | the answer | another question | either one
~ answer | @may
~ more | @continue
~ list | @web
Guide: It may answer. It may equally continue with "What is the capital of Germany? What is the capital of Spain?", because on the web a question is very often followed by more questions.
~ job | @perfectly
~ wrong | @wrong
Guide: It is doing its job perfectly. Its job is the wrong one.
~ name | @GPT-2
Guide: GPT-2 small is a model like this. It was only pretrained.
topic: Trained further, to carry out tasks
> picture | tasks
~ stage
~ bracket | @change
Guide: Everything done to a pretrained model to change what job it does is called post-training.
~ cards | @show
Guide: First, show it what answering looks like, many times, and train it to do the same.
~ grow | @demonstration
Guide: Each card is a demonstration: it shows the behaviour without explaining it.
~ again
Guide: Ask again, and now it answers.
topic: Feedback, to tell good from bad
> picture | feedback
~ stage
~ answers
Guide: Its answers are now as good as its demonstrations, and no better. Nothing so far has told it that one answer is better than another.
~ person | @person
~ pick | @better
Guide: A person shown the two answers can say which is better in a few seconds.
~ judge | @judgements
~ likely | @likely
Guide: With many judgements like this, the model is trained again, so that better answers become more likely and worse ones less likely.
topic: Deployment
> picture | deployed
~ stage
~ type | @type
~ stream | @token
Guide: Then it is deployed. You type a message, and each new token is sent to you as it is produced.
~ whole
~ moment | 0 | @reading
~ moment | 1 | @tasks
~ moment | 2 | @feedback
~ moment | 3 | @deployed
Guide: Trained by reading, trained further to carry out tasks, given feedback to tell good from bad, then deployed.
topic: From reading to learning
> picture | static
~ list | @answer
~ tidy | @answer:perfectly
say aloud: A model that has only read may answer a question with more questions. Why? || On the web, a question is very often followed by more questions. It is doing its job perfectly. Its job is the wrong one.
~ reach | @reading
leaves open: Books are static text, and a computer can only compute. How does reading become learning?
`);
