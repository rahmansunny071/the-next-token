# Script: What the pieces do to a model in use (#61)

Built from this script on the maintainer's word to go with the recommended choices.
Source: `ch01_tokenization.md`, sections 6 and 9; the tokenizer is section 5's, with its three merges. The last column gives the line in that file. "Joined" means that the words between the chapter's own phrases are mine.
Story: `#in-use`, the third story of "Text becomes numbers".
**Every token boundary shown is computed on the page by the chapter's three merges ("ug", "hug", "pug").** No boundary of a real tokenizer is shown, because the chapter gives none.

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. New text, the same merges** | | |
| 1 | In use, the merges are already learned. New text is cut into chunks, and the merges are replayed in the order they were learned. | "hug pug bun" falls into chunks; the three merges below. | 306 to 308 |
| 2 | Take the small tokenizer with three merges: first "ug", then "hug", then "pug". | Each merge acts on the text. | 260 to 264 |
| 3 | The text "hug pug bun" comes out as more tokens than words. | The two counts. | computed |
| | **2. Tokens are not words** | | |
| 4 | So token count is not word count. English runs about 1.3 tokens per word. Code, JSON and many other languages run much higher. | 10 words, 13 tokens, and a bar that runs on. | 552, 553 |
| 5 | Cost is counted in tokens, and so is the limit on how much text the model can read at once. So measure tokens. | A ruler. | 553, 554 |
| | **3. Some languages cost more** | | |
| 6 | The training text had "bun" only once, so its letters were never merged. It breaks into many small pieces. | " hug" closes up; " bun" does not. | 241, 556 to 558 |
| 7 | The same happens to a script that was rare in the training text. And it can start from more bytes: most Chinese characters are three bytes, and most emoji are four. | Three characters and their bytes. | 325, 556, 557 |
| 8 | So some languages cost two to three times more. The same content costs more, and fills the model's limit sooner. | A bar twice to three times as long. | 556 to 558 |
| | **4. Letters the model never sees** | | |
| 9 | *Guess:* Ask a model to count the letters in "hug". What does it receive? (the letters h, u and g / the id 257) | | 560, 561, joined |
| 10 | It receives the id 257. The model works with pieces it has never seen spelled out. | "hug" closes into 257 and goes to the model. | 263, 561 |
| 11 | That is why counting the letters in a word, or reversing it, is hard. It is a limit of what the model was shown, not of its reasoning. A cleverer prompt does not fix it. | The two questions. | 560 to 563 |
| | **5. A small edit moves the cuts** | | |
| 12 | Now change one letter to a capital. The merges were learned on the small "h", so the word is cut in a different place. | "Hug" becomes "H" and "ug". | 565, joined |
| 13 | A changed space or capital changes where the token boundaries fall, and therefore which ids the model receives. | The ids under both. | 565, 566 |
| 14 | So a prompt reformatted "with no changes" can behave differently. Prompts need version control, like code. | | 566, 567 |
| | **6. Markers that are never cut** | | |
| 15 | Special tokens are set aside before any cutting. The marker for the end of a text, and the tags around a chat turn, are always exactly one token. | The tags step aside, one token each. | 572 to 574 |
| 16 | Chat models rely on this. The marker that ends a turn is a single token, and the model stops when it emits it. | The model emits it and stops. | 574 to 576 |
| 17 | *Say aloud:* Why is counting letters hard for a language model? | | 611 |
| 18 | *Answer:* The model works with pieces it has never seen spelled out. It is a limit of what it was shown, not of its reasoning. | | 560 to 562 |
| 19 | *What this leaves open:* Text is ids now, and ids select vectors. How do vectors become a score for the next token? | Leads to chapter 2. | mine |
| | **7. Cut your own text.** No voice. A text is cut by the three merges, with its bytes, words and tokens counted. | | 306 to 308 |

Doors: digits; decoding, and why the bytes are joined first.
The byte values of the three characters, 72 for "H", and all counts on the pictures are computed by the page. The bar for code and JSON has no number.
