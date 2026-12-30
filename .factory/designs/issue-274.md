# Design: the flash cards as data, made from chapter 12 (#274)

- `tools/cards.js` reads `chapters/ch12_concepts_inverted.md` and writes `cards/concepts.js`: the ten themes with the question each answers, and 103 concepts, each with what it is, its questions and answers, the other themes it serves, and where to read more.
- One question for each line of an entry but "What it is", "Also under" and "Read more". That makes 319 cards.
- The words are the chapter's. Formulas become plain HTML. A sentence that only points to a table of the appendix is left out.
- Unknown lines, loose text, unknown formula signs, an incomplete entry, or a difference with the chapter's lookup list stop the tool.
- `cards/places.js`, written by hand, joins each concept to the topic that tells it, its phases, and chapter 7's four kinds of work. The board (#48, #49) uses the same two files. Four concepts have no story: in-batch negatives (chapter 5, section 8 is not told), the standard error and the bootstrap, paired comparison, and calibration (chapter 8 is parked).
- **Changed from the lane's plan:** symbols are not folded away behind "Show the math". Tried on the 26 entries, folding cut the point out of the answer, such as "What does it enable?" for the feed-forward network. The chapter's sentence stays whole.
