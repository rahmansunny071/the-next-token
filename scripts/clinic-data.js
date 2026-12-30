// The clinic: a symptom, time to choose what to check first, then the likely cause, the check and the fix.
// The cases are chapter 14, section 3. Each choice that is not the cause is the cause of another case.
PLAY.add('clinic-data', `
# The clinic: data and tokens | card: The clinic: data and tokens
source: ch14_what_went_wrong.md, section 3 "Data and tokenization"

topic: Menus and cookie notices
> picture | clinic-data-1
~ see
Guide: The model produces navigation bars, cookie notices and menus.
check: What do you check first? | How the text is cut into tokens | The length it was trained at | *The extraction of the text
~ why
Guide: The likely cause: extraction was skipped or weak, so page furniture was left in the training text.
see: data/0
topic: Word for word
> picture | clinic-data-2
~ see
Guide: The model recites passages word for word.
check: What do you check first? | *Duplicates in the data | The mixture of the data | The token ids of the prompt
~ why
Guide: The likely cause: duplicates in the training data. Text that is seen many times is memorised.
~ note | fix
Guide: The fix: remove exact and near-duplicate documents.
see: data/1
topic: Excellent on the benchmark only
> picture | clinic-data-3
~ see
Guide: Benchmark scores are excellent, and the model is poor on fresh questions of the same kind.
check: What do you check first? | Spelling it was never shown | *The test set in the training data | The extraction of the text
~ why
Guide: The likely cause: contamination. The benchmark's items were in the training data, so the score measures memory.
~ note | check
Guide: The check: measure the overlap of long runs of tokens between the test set and the training data. Or see whether the model can complete a test question from its first few words.
~ note | fix
Guide: The fix: decontaminate, and measure on questions written after the training cutoff.
see: data/5
topic: Strong here, weak there
> picture | clinic-data-4
~ see
Guide: The model is strong on one kind of text, and weak on another.
check: What do you check first? | Duplicates in the data | The length it was trained at | *The mixture of the data
~ why
Guide: The likely cause: the mixture. The proportions of web text, code, books, maths and dialogue were lopsided.
see: data/0
topic: One language costs more
> picture | clinic-data-5
~ see
Guide: The same request costs two to three times more in one language than in another.
check: What do you check first? | *How the text is cut into tokens | The test set in the training data | The mixture of the data
~ why
Guide: The likely cause: a script that was rare in the tokenizer's training text never had its common sequences merged.
Guide: So it breaks into many small pieces.
~ note | check
Guide: The check: count tokens, not words.
see: in-use/2
topic: It cannot count letters
> picture | clinic-data-6
~ see
Guide: The model cannot count the letters in a word, or reverse it.
check: What do you check first? | Duplicates in the data | *Spelling it was never shown | The extraction of the text
~ why
Guide: The likely cause: it works with tokens it has never seen spelled out.
Guide: That is a limit of what it was shown, and a cleverer prompt does not fix it.
see: in-use/3
topic: A prompt changed with no changes
> picture | clinic-data-7
~ see
Guide: A prompt was reformatted with no changes, and now behaves differently.
check: What do you check first? | The test set in the training data | The extraction of the text | *The token ids of the prompt
~ why
Guide: The likely cause: a changed space or capital moves the token boundaries, so the model receives different ids.
~ note | fix
Guide: The fix: keep prompts under version control, like code.
see: in-use/4
topic: It falls apart past a length
> picture | clinic-data-8
~ see
Guide: The model is fine up to the length it was trained at, and falls apart beyond it.
check: What do you check first? | *The length it was trained at | Duplicates in the data | How the text is cut into tokens
~ why
Guide: The likely cause: with RoPE, the slow clocks covered only part of one turn in training. At longer distances they reach angles the model has never seen.
~ note | fix
Guide: The fix: rescale the positions at inference, or train a final stage at the longer length.
see: stretch/1
`);
