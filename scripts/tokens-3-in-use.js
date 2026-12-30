// Text becomes numbers, the third story: what the pieces do to a model in use.
// The lines and numbers are from chapter 1, sections 6 and 9. Every cut that is shown is made by section 5's three merges.
PLAY.add('tokens-3-in-use', `
# What the pieces do to a model in use | card: Tokens in use
source: ch01_tokenization.md, sections 5 "Training, worked by hand", 6 "Encoding and decoding" and 9 "What tokenization does to a deployed system"

topic: New text, the same merges
> picture | replay
~ chunks | @chunks
~ order | @order
Guide: In use, the merges are already learned. New text is cut into chunks, and the merges are replayed in the order they were learned.
~ merge | 0 | @ug
~ merge | 1 | @hug
~ merge | 2 | @pug
Guide: Take the small tokenizer with three merges: first "ug", then "hug", then "pug".
~ count | @more
Guide: The text "hug pug bun" comes out as more tokens than words.
topic: Tokens are not words
> picture | per-word
~ english | @english
~ higher | @code
Guide: So token count is not word count. English runs about 1.3 tokens per word. Code, JSON and many other languages run much higher.
~ measure | @cost
Guide: Cost is counted in tokens, and so is the limit on how much text the model can read at once. So measure tokens.
door: formula | perword
math: To see the rule for English, press Show the math.
topic: Some languages cost more
> picture | rare-script
~ bun | @bun
Guide: The training text had "bun" only once, so its letters were never merged. It breaks into many small pieces.
~ script | @script
~ bytes | @chinese
Guide: The same happens to a script that was rare in the training text. And it can start from more bytes: most Chinese characters are three bytes, and most emoji are four.
~ cost | @two
Guide: So some languages cost two to three times more. The same content costs more, and fills the model's limit sooner.
door: derivation | decoding
math: To see how bytes become characters again, press Show the math.
topic: Letters the model never sees
> picture | hidden-letters
= Ask a model to count the letters in "hug". What does it receive? | the letters h, u and g | the id 257
~ id | @257
~ unseen | @never
Guide: It receives the id 257. The model works with pieces it has never seen spelled out.
~ reverse | @reversing
Guide: That is why counting the letters in a word, or reversing it, is hard. It is a limit of what the model was shown, not of its reasoning. A cleverer prompt does not fix it.
door: derivation | digits
math: To see what the same cuts do to numbers, press Show the math.
topic: A small edit moves the cuts
> picture | one-capital
~ capital | @capital
Guide: Now change one letter to a capital. The merges were learned on the small "h", so the word is cut in a different place.
~ ids | @ids
Guide: A changed space or capital changes where the token boundaries fall, and therefore which ids the model receives.
~ prompt | @prompt
Guide: So a prompt reformatted "with no changes" can behave differently. Prompts need version control, like code.
topic: Markers that are never cut
> picture | markers
~ aside | @aside
~ one | @one
Guide: Special tokens are set aside before any cutting. The marker for the end of a text, and the tags around a chat turn, are always exactly one token.
~ stop | @stops
Guide: Chat models rely on this. The marker that ends a turn is a single token, and the model stops when it emits it.
~ spelled | @answer
say aloud: Why is counting letters hard for a language model? || The model works with pieces it has never seen spelled out. It is a limit of what it was shown, not of its reasoning.
~ next
leaves open: Text is ids now, and ids select vectors. How do vectors become a score for the next token?
topic: Cut your own text
> picture | cut-yourself
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    perword: `<p>For English, as an estimate:</p>
      <div class="math">tokens ≈ 1.3 × words</div>
      <p>Code, JSON and many other languages have a larger number in place of 1.3.</p>
      <p class="mute">Chapter 1, section 9.</p>`,
    digits: `<p>Plain byte-pair encoding splits digit strings wherever its merges happen to fall. So the same digit can sit at different places in different tokens, which hurts arithmetic.</p>
      <p>Recent tokenizers restrict number tokens to one digit, or to at most three.</p>
      <p class="mute">Chapter 1, section 9.</p>`,
    decoding: `<p>To decode, look up the bytes for each id, join all the bytes together, and only then turn the bytes into text.</p>
      <p>The trap is doing it one token at a time. Byte-pair encoding works on bytes and knows nothing of characters, so the bytes of one character can end up in two different tokens. Decode each token separately and you are asking for half a character, which is not valid text.</p>
      <p>Join first, decode second, and the round trip is exact for any input.</p>
      <p class="mute">Chapter 1, section 6.</p>`,
  },
});
