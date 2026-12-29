// Opening, scene 2. The stream slows down until one token and its probability are visible.
// Every token and number is the chapter's: "Use a mutex" with 0.40, 0.90, 0.20 (chapter 5, section 2.3),
// the line from 0 to 1 with mutex 0.20, lock 0.50, thread 0.30 and the random number 0.15 (chapter 5, section 2.2).
// computed: 0.60 = 1 - 0.40
// computed: 0.10 = 1 - 0.90
// computed: 0.072 = 0.40 * 0.90 * 0.20
PLAY.add('opening-2-the-next-token', `
# The next token | card: Next-token prediction
source: ch03_pretraining.md, section 1 "The objective" · ch05_rl_alignment.md, sections 2.2 and 2.3 · ch07_inference.md, section 8 "Sampling"

topic: One token at a time
> picture | loop
~ prompt | What stops two threads writing at once?
Guide: Here is another message.
> write | Use· a· mutex
~ again
Guide: Now the same reply again, slowed down.
> step | Use 0.40 | all others 0.60
> step | a 0.90 | all others 0.10
> step | mutex 0.20 | lock 0.50 | thread 0.30
~ boxes | @piece
Guide: The reply came out one token at a time. Each piece in a box is one token.
topic: A probability for every entry in the vocabulary
> picture | vocabulary
~ fill | @each
~ sum | @adding
Guide: Before each token, the model gave a probability to every entry in its vocabulary. In GPT-2 small that is a list of 50,257 probabilities, adding up to 1.
~ dim
~ light | Use 0.40 | 0 | @use
~ light | a 0.90 | 1 | @90%
~ light | mutex 0.20 | 2 | @mutex
Guide: Having read the prompt, the model gave "Use" a 40% chance of coming next. Then "a", 90%. Then "mutex", 20%.
topic: How a token is picked
> picture | line
~ guess
= "mutex" had a 20% chance. If you send the same message again, the third token will be... | "mutex" every time | sometimes another token
~ blocks | mutex 0.20 | lock 0.50 | thread 0.30 | @lay
~ stretch | mutex 0.20 | @mutex
~ stretch | lock 0.50 | @lock
~ stretch | thread 0.30 | @thread
Guide: Here is how the third token is picked. Lay the probabilities end to end on a line from 0 to 1. Mutex owns 0 to 0.20, lock owns 0.20 to 0.70, and thread owns 0.70 to 1. Then take a random number between 0 and 1.
> first | 0.15
~ few | @draw
Guide: The random number was 0.15. It fell in the stretch of mutex, so mutex was picked. Draw again, and another number can fall in another stretch.
~ more
Guide: So the same prompt can give a different answer each time.
topic: The probability of a whole text
> picture | product
~ next | @what
~ clear | @probability
Guide: The model only ever answers one question: what comes next? The probability of a whole text is its next-token predictions multiplied together.
> share | Use 0.40
> share | a 0.90
> share | mutex 0.20
> whole
topic: Where the probabilities come from
> picture | where
~ bars
~ ask
Asker: Where do these probabilities come from?
leaves open: The model had a probability ready for every token. Nothing so far says how it got them.
door: formula | chain
door: derivation | catsat
~ table | @table
~ next | @answer
say aloud: Why does the model never need a table of every possible text? || It only has to answer "what comes next?" once for each token. The probability of the whole text is those next-token predictions multiplied together.
`, {
  doors: {
    chain: `<p>The probability of a text of <i>n</i> tokens is the product of <i>n</i> next-token predictions. Each one is the probability of a token given all the tokens before it.</p>
      <div class="math"><i>P</i>(<i>x</i><sub>1</sub>, …, <i>x</i><sub>n</sub>) = <i>P</i>(<i>x</i><sub>1</sub>) × <i>P</i>(<i>x</i><sub>2</sub> | <i>x</i><sub>1</sub>) × … × <i>P</i>(<i>x</i><sub>n</sub> | <i>x</i><sub>1</sub>, …, <i>x</i><sub>n−1</sub>)</div>
      <p>For the reply in this scene, after the prompt:</p>
      <div class="math">0.40 × 0.90 × 0.20 = 0.072</div>
      <p class="mute">Chapter 3, section 1, "The objective".</p>`,
    catsat: `<p>The chapter's example is the three-token text "the cat sat". Its probability is three next-token predictions multiplied together:</p>
      <div class="math">0.05 × 0.01 × 0.1 = 0.00005</div>
      <p>That is one in 20,000. "The model never had to store a table of every possible three-token text. It only had to answer 'what comes next?' three times."</p>
      <p class="mute">Chapter 3, section 1.</p>`,
  },
});
