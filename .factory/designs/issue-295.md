# "Dive deeper": the original chapter beside each topic (#295)

The maintainer's choice of 2026-12-30: the chapter word for word, with the math and the examples in closed blocks, the original figures, and GPT-2 only.

- **Pages.** `tools/deeper.js` turns chapters 0 to 8 and 14 into `deeper/<chapter>.js`. Formulas become MathML when the pages are made, so the site needs no library. The tool compares the words of page and chapter.
- **Closed:** display formulas and lines that are mostly symbols; blocks led by "Worked", "For example", "with numbers"; derivations; blocks that name another model and not GPT-2; columns and rows of other models in a table; the smaller headings of a part, except the one the topic is told from.
- **Open even so:** a part whose own subject is another model, when a story is told from it (RoPE, experts, the laptop case).
- **Left out:** "In the drill", "Check yourself" and "What you will write".
- **Which part:** found by shared words among the sections of the `source:` line; `tools/deeper-places.js` corrects it.
- **Page:** a panel like "Show the math", wider. One chapter is loaded at a time, by a script tag, because the site is also opened from a file.
