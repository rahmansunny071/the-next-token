# Script: Three kinds of model (#131)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch06_architecture_to_numbers.md, sections 2 "Five models, component by component" and 5 "The compute". The last column gives the lines in that file.
Story: `#kinds`, the second story of "Architecture to numbers".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. An encoder alone: BERT** | | 91-93 |
| 1 | BERT is an encoder: one stack of blocks, and no causal mask. Every token attends to every other token, to its left and to its right. | opens with the picture `bert-alone`, look |  |
| 2 | The output is one vector per input token. A small layer on top classifies the sentence, tags each word, or scores a pair of sentences. BERT does not generate text. | out |  |
| | **2. An encoder and a decoder: T5** | | 95 |
| 3 | T5 has two stacks. The encoder reads the input, with attention in both directions. The decoder writes the output one token at a time, under a causal mask. | opens with the picture `t5-two-stacks`, stacks |  |
| 4 | Each decoder block has a second attention part, called cross-attention. Its queries come from the decoder. Its keys and values come from the encoder's output. | cross |  |
| 5 | Every task is written as text in and text out. | text |  |
| | **3. A decoder alone: GPT-2 small** | | 97 |
| 6 | GPT-2 small is a decoder alone: one stack, with a causal mask. Llama 3.2 1B and Qwen3-4B are decoders too. | opens with the picture `gpt-one-stack`, stack |  |
| 7 | The prompt and the answer are one sequence, and the model predicts each next token. | sequence |  |
| | **4. What each one learns to predict** | | 99-109 |
| 8 | BERT learns by masked language modelling. 15% of the input tokens are hidden, and it predicts them from both sides. | opens with the picture `pretraining-tasks`, masked |  |
| 9 | T5 learns by span corruption. About 15% of the input is cut out in short spans, each replaced by a marker. The decoder writes the missing spans. | spans |  |
| 10 | GPT-2 small learns by next-token prediction, as you have seen. | next |  |
| | **5. Which positions are graded** | | 99-109, 473-483 |
| 11 | *Guess:* Which of the three is graded at every position? | opens with the picture `graded-positions`, rows |  |
| 12 | GPT-2 small. Every position predicts a next token, so every position is graded. | all |  |
| 13 | BERT is graded only on the hidden tokens. T5 is graded on every token its decoder writes, and on none that its encoder reads. | some |  |
| 14 | *Math:* To see how many positions that is, press Show the math. | door: graded-count |  |
| | **6. Inside, nearly the same block** | | 113-138 |
| 15 | Inside, three of the models are alike. BERT-base, T5-base and GPT-2 small are 768 wide, with 12 heads of 64, and a feed-forward width of 3,072. | opens with the picture `same-dimensions`, same |  |
| 16 | All five models reuse the embedding table as the output layer. T5 uses one table three times: for the encoder's input, the decoder's input and the output. | table |  |
| 17 | And the newer the model, the fewer small extras it has. Biases, shifts in the norm and tables of positions are gone from Llama and Qwen. | extras |  |
| 18 | *Math:* To see the five models side by side, press Show the math. | door: five-configurations |  |
| 19 | *Say aloud:* In cross-attention, what comes from the encoder? *Answer:* The keys and the values. The queries come from the decoder. | recap |  |
| 20 | *What this leaves open:* T5-base has nearly the same blocks as BERT-base. Why does it have twice the parameters? | open |  |
| | **7. Ask who sees whom** | | 89-97 |
| 21 | *Math:* All the math of this story is under Show the math. | opens with the picture `who-sees-whom` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
"The cat sat on the mat" stands for any text; the chapter gives no example sentence here.
Left out: the comparison with supervised fine-tuning, which belongs to post-training; the kind of feed-forward part, which the story of the newer block tells; the longest input.
