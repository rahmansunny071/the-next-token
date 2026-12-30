# Issue 287: symbols on the cards sit behind "Show the math"

The maintainer said on 2026-12-30 that the rule on symbols covers the cards too.

- `tools/cards-words.js` lists every sentence of chapter 12 with a symbol or a formula, with the words a card shows in its place, and the names that hold a symbol. One list, so the wording can be read and marked up in one place.
- `tools/cards.js` puts those words on the card and keeps the chapter's sentence as `math`. It stops when a sentence with a symbol has no words, or when the list holds one that the chapter no longer has.
- A size such as 1,024 × 768 is a number and stays. Letters, powers, roots and equations go behind the button.
- The card is still keyed by the chapter's name, so marks already kept in a browser stay. `title` is the name that is shown.
- "Show the math" on a card makes the card wait. In the board's entry it opens all of the entry's sentences.
- `tools/check.js` fails when a symbol is shown outside the math.
