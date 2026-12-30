# Design: the board with its three groupings and its questions (#49)

- **By what it is for:** the ten themes of chapter 12.
- **By phase:** pretraining, post-training, inference and evaluation, read from each entry's "Where it is used". Four stations on a line; a group of cards stands on the line that joins its phases, so quantisation and temperature are seen as one idea in post-training and inference. Chapter 12 places the KV cache in inference only, so it has one station.
- **By what it does to the work:** the four kinds of chapter 7, section 12. That review covers the optimisations of inference, so only the 16 concepts it names are shown.
- **Questions:** two from chapter 12's "Check yourself" that are answered by naming concepts, and the six rows of chapter 7's "Which one to reach for". The viewer picks cards. The chapter's full answer follows, because it can name things that have no card, such as prompt compression, and then what each concept costs, from its entry.
- For the two "Check yourself" questions the chapter prints no answer key. The right cards are the ones whose entries say they lower the memory of a training step, and the ones the theme "Data efficiency" introduces as replacing a label. This is the builder's reading.
- `tools/cards.js --check` looks every question and answer up in the chapters.
