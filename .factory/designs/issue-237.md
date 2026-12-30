# Script: One method, five models (#237)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch06_architecture_to_numbers.md, section 6 "Fine-tuning each of them". The last column gives the lines in that file.
Story: `#five-models`, in a new place, "Fine-tuning in numbers", after "Post-training by copying".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. The same idea on each** | | 499 to 501 |
| 1 | The method of copying is the same for every model. Start from the pretrained weights, show examples, and take a few passes with a low learning rate. | opens with the picture `tun-idea`, same |  |
| 2 | What differs is where the two halves of an example go: the input, and the answer. | halves |  |
| | **2. BERT-base: a label** | | 503 to 512 |
| 3 | BERT-base reads the whole input through its encoder. The usual job is to classify it. | opens with the picture `tun-bert`, in |  |
| 4 | The answer comes from a new small layer on the first token's vector. That layer is the only part that is untrained. | head |  |
| 5 | *Guess:* How many things does BERT learn from one example? | one |  |
| 6 | One: a label for the whole input. So it is fine-tuned on thousands of labelled examples, and for several passes. | label |  |
| 7 | *Math:* To count the new layer, press Show the math. | door: head |  |
| | **3. T5-base: two sides** | | 503 to 510 |
| 8 | T5-base reads the input with its encoder, and its decoder writes the answer. | opens with the picture `tun-sides`, in |  |
| 9 | Every token that the decoder writes is graded. Nothing in the model is new. | every |  |
| | **4. GPT-2 small: one sequence** | | 503 to 515 |
| 10 | In GPT-2 small the input is the first part of one sequence, and the answer is the rest. Llama 3.2 1B and Qwen3-4B do the same. | opens with the picture `tun-one`, seq |  |
| 11 | So these models need the mask that picks out the tokens of the answer. | mask |  |
| 12 | BERT and T5 do not. Their shape already separates what is read from what is graded. | shape |  |
| 13 | *Say aloud:* Why does T5 need no mask, when GPT-2 small does? *Answer:* GPT-2 small has the input and the answer in one sequence. T5 reads with one side and answers with the other. | recap |  |
| 14 | *What this leaves open:* Can the run even start? How much memory does it take on each model? | open |  |
| | **5. Place the example yourself** | | 503 to 510 |
| 15 | *Math:* The math of this story is under Show the math. | opens with the picture `tun-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: tagging, translation and summaries as jobs, which are examples in a table. The formula of the classifier's size (768 × 2 + 2) is not written out in the chapter; it gives the chapter's 1,538.
