# Script: Will it fit? The memory of each model (#134)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch06_architecture_to_numbers.md, "The question" and section 4 "The memory". The last column gives the lines in that file.
Story: `#fit`, the fifth story of "Architecture to numbers".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. A laptop: to run, or to train** | | 372-381 |
| 1 | To run, Qwen3-4B needs 8 gigabytes. To train, it needs 64 gigabytes, before any text is fed in. A laptop can run it, and cannot train it. | opens with the picture `laptop-question`, run |  |
| 2 | The training state of GPT-2 small, BERT-base or T5-base is under 4 gigabytes. A single ordinary accelerator is enough. | small |  |
| 3 | Llama 3.2 1B sits between: 2.5 gigabytes to run and 20 to train. | between |  |
| 4 | *Math:* To see the weights and the training state of all five, press Show the math. | door: weights-and-state |  |
| | **2. Activations: the length decides** | | 383-397 |
| 5 | Training keeps what every block computed, for the backward pass. GPT-2 small keeps 170 megabytes for a sequence of 1,024 tokens. | opens with the picture `length-decides`, kept |  |
| 6 | BERT has the same blocks and keeps half, 85 megabytes, because its sequence is half as long. | half |  |
| 7 | T5 has two lengths. The encoder's activations grow with the input, and the decoder's with the output. | sides |  |
| 8 | *Math:* To see the activations of all five, press Show the math. | door: activations-each |  |
| | **3. Logits: where the models differ most** | | 399-409 |
| 9 | *Guess:* The logits are one score for every token of the vocabulary. Which model produces them at every position it reads? | opens with the picture `who-writes-scores`, rows |  |
| 10 | GPT-2 small. For 1,024 tokens its logits take 206 megabytes. | gpt |  |
| 11 | T5 produces them only for the output it writes: 16 megabytes. BERT, classifying into two classes, produces two numbers for the whole sequence. | others |  |
| 12 | *Math:* To see the logits of all five, press Show the math. | door: logits-each |  |
| | **4. A batch of 32** | | 411-422 |
| 13 | Now 32 sequences at once. The training state does not grow. The activations and the logits grow 32 times. | opens with the picture `batch-of-32`, grow |  |
| 14 | GPT-2 small then needs 14 gigabytes, and BERT, classifying, 4.5. | totals |  |
| 15 | Qwen3-4B, with 32 sequences of 8,192 tokens, would need 823. That cannot be one batch on one device. | qwen |  |
| 16 | So the batch is made smaller, one or two sequences, with gradient accumulation, activation checkpointing, and the loss computed in chunks. | tools |  |
| 17 | *Math:* To see the totals of all five, press Show the math. | door: batch-totals |  |
| 18 | *Say aloud:* Which memory cost does not grow with the batch? *Answer:* The training state. It is paid for every parameter, and not for every token. | recap |  |
| 19 | *What this leaves open:* BERT classifies without logits. How much compute does that save? | open |  |
| | **5. Raise the batch yourself** | | 383-422 |
| 20 | *Math:* All the math of this story is under Show the math. | opens with the picture `fit-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
The bars at the end are drawn to the scale of each model, so two models cannot be compared by their length; the caption says so.
Left out: LoRA, which post-training will tell.
