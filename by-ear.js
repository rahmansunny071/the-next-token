// The spoken lines that make no sense without their picture, and what a tape (the mode Audio) says in their place: another recording, or
// nothing (''). tools/voice.py records the new lines under the name by-ear.
window.BY_EAR = {
  'Your second message did not say the word capital. The reply used the first exchange.': 'You ask for the capital of France, and the reply is Paris. Then you ask: and of Italy? That second message does not say the word capital. The reply uses the first exchange.',
  'Here is another message.': 'Here is another message: What stops two threads writing at once? The reply is: use a mutex.',
  'Now the same reply again, slowed down.': '',
  'The reply came out one token at a time. Each piece in a box is one token.': 'The reply came out one token at a time. The three words, use, a and mutex, are one token each.',
  'Which phase produces the first output token?': '',
  'So they go through in pieces. The picture cuts GPT-2 small into six: three blocks at a time, and then the output layer in two halves.': 'So they go through in pieces. Say that GPT-2 small is cut into six: three blocks at a time, and then the output layer in two halves.',
  'Look at the rows. The second is the first times 2, and the third is the first times 3. One row is really there: rank 1.': 'Take a small matrix. Its second row is the first times 2, and its third row is the first times 3. One row is really there: rank 1.',
  'Here no row can be built from the others: rank 3, full rank. A matrix whose rank is much smaller than its size is low rank.': 'Take another one, where no row can be built from the others: rank 3, full rank. A matrix whose rank is much smaller than its size is low rank.',
  'At the first dot the vector splits. One copy goes around, untouched. The other is normalised, and then attention reads it, with 12 heads and the causal mask.': 'In front of attention the vector splits. One copy goes around, untouched. The other is normalised, and then attention reads it, with 12 heads and the causal mask.',
};
