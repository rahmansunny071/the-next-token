// Opening, scene 1. The first screen of the app: the thing everyone has already used.
// The conversation is the chapter's own multi-turn example (chapter 4, "Single-turn and multi-turn data").
PLAY.add('opening-1-a-conversation', `
# A conversation | card: Single-turn and multi-turn
source: ch04_post_training.md, "Single-turn and multi-turn data" · ch07_inference.md, "The whole path of a request"

topic: A conversation
> picture | chat
Guide: You have done this many times. You type a message, and a reply appears.
> send | Capital of France?
> reply | Paris·.
Guide: The reply did not arrive all at once. It was sent to you as it was produced.
> send | And of Italy?
> reply | Rome·.
~ recall | @reply
Guide: Your second message did not say the word capital. The reply used the first exchange.
> send | Which of the two is larger?
> reply | Rome·,· by· population·.
~ turns | @conversation
Guide: People ask a follow-up, correct the assistant, or refer back to something said earlier. A conversation with several exchanges is multi-turn.
~ wonder
Asker: How do you go from typing a message to getting a response?
leaves open: The reply appeared piece by piece. What is one piece, and how is it chosen?
`);
