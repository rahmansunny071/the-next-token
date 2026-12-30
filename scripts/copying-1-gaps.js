// Post-training by copying, the first story: what a model that was only pretrained still lacks.
// Every example is from chapter 4, "The question" and section 1.
PLAY.add('copying-1-gaps', `
# Why a model that predicts text is not yet useful | card: The three gaps
source: ch04_post_training.md, "Overview: what you are learning here", "The question" and 1 "Why a pretrained model is not yet useful"

topic: A text continuer
> picture | text-continuer
~ go | @continues
Guide: Pretraining produces a model that continues text. A model that was only pretrained, like GPT-2 small, is called a base model.
~ nobody | @Nobody
Guide: Nobody wants a text continuer. They want something that answers the question asked, in the format asked, and stops.
~ post | @changes
Guide: Post-training changes what job the model does. It uses a tiny fraction of pretraining's compute, and it decides most of what a user experiences.
topic: It does not know the format
> picture | gap-format
~ ask | @base
= You give a base model "Translate to French: good morning". What may it write next? | The French words | More exercises
~ list | @write
Guide: It may write "Translate to French: good night. Translate to French: thank you." It has seen lists of exercises like this, and it continued the list.
~ turns | @turn
Guide: It has no notion of a user turn and an assistant turn, and it does not know when to stop.
topic: It has no preference for quality
> picture | gap-quality
~ ask | @centre
Guide: Ask a base model how to centre a block of text on a web page. The web holds the current method and several outdated ones, each written thousands of times.
~ guess | @choose
= How does the base model choose between them? | It favours the current one | By how often it has seen each
~ share | @proportion
Guide: It gives each in proportion to how often it has seen it.
~ correct | @outdated
Guide: It has no reason to favour the good answer. During pretraining, an outdated answer that really appeared was exactly as correct a prediction as a good one.
topic: It states a guess like a fact
> picture | gap-honesty
~ ask | @population
Guide: Ask for the population of a small town that it has barely seen.
~ fluent | @writes
Guide: It writes "The population is 14,212" as fluently as it would state the population of Paris.
~ unsure | @rarely
Guide: Text on the web rarely says "I am not sure", so the model does not say it either.
~ harm | @harmful
Guide: It will also complete harmful text as readily as helpful text. Nothing in next-token prediction penalised either.
topic: What closes each gap
> picture | gap-methods
~ copy | @examples
Guide: The format can be taught with examples to copy. That is supervised fine-tuning, and it is where post-training starts.
~ judge | @judgement
Guide: The preference for quality needs something else: a judgement of which answer is better. That is preference learning.
~ both | @third
Guide: The third gap, no boundaries and no honesty about guesses, is closed partly by both.
~ recap | @answer
say aloud: Why does a base model not favour a good answer over an outdated one? || In pretraining, an outdated answer that really appeared was exactly as correct a prediction as a good one.
~ open
leaves open: What do the examples to copy look like, and who writes them?
topic: Find the gap yourself
> picture | gaps-yourself
> play
`);
