# Script: What a training token teaches (#136)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch06_architecture_to_numbers.md, sections 2 "Five models, component by component" and 5 "The compute". The last column gives the lines in that file.
Story: `#teaches`, the seventh story of "Architecture to numbers".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Paid for, and graded** | | 473-483 |
| 1 | Compute is paid for every token that passes through the model. The loss is computed only on the graded ones. | opens with the picture `paid-and-graded`, pay |  |
| 2 | GPT-2 small predicts a next token at every position. It gets a training signal from every token it pays for. | gpt |  |
| | **2. BERT and T5 pay for more than they learn from** | | 99-109, 473-483 |
| 3 | *Guess:* BERT reads 512 tokens in pretraining. How many of them are graded? | opens with the picture `graded-share`, guess |  |
| 4 | 77, the hidden ones: 15%. BERT pays for 512 tokens to learn from 77. | bert |  |
| 5 | T5 is graded on the 128 tokens it writes, and pays for 640. That is 20%. | tfive |  |
| 6 | This is one of the reasons that next-token prediction has won as a pretraining task. | won |  |
| 7 | *Math:* To see the shares side by side, press Show the math. | door: graded-shares |  |
| | **3. One billion tokens through each model** | | 484-492 |
| 8 | Give each model the same text, one billion tokens. On one accelerator BERT takes 1.1 hours, T5 1 hour, and GPT-2 small 1.3. | opens with the picture `billion-each`, small |  |
| 9 | Llama 3.2 1B takes 13 hours, and Qwen3-4B 42. | large |  |
| 10 | *Math:* To see the compute behind the hours, press Show the math. | door: billion-tokens |  |
| | **4. The largest of the three is the cheapest** | | 492-494 |
| 11 | T5 is the largest of the three small models, and the cheapest per token of text. | opens with the picture `largest-is-cheapest`, size |  |
| 12 | Only 20% of its tokens go through its expensive stack, the decoder. The other 80% are read by the encoder. | why |  |
| 13 | So the parameter count predicts the cost per token for a single stack. For two stacks it does not. | rule |  |
| 14 | *Math:* To see T5's price for a billion tokens, press Show the math. | door: two-stack-price |  |
| | **5. The published runs** | | 495 |
| 15 | BERT-base was trained on about 43 billion tokens. On that accelerator it would take two days. | opens with the picture `published-runs`, bert |  |
| 16 | T5-base read about 34 billion input tokens. | tfive |  |
| 17 | With 20 tokens for every parameter, GPT-2 small takes 3 hours, and Qwen3-4B 140 days. | twenty |  |
| 18 | *Math:* To see how the tokens were counted, press Show the math. | door: published-counts |  |
| 19 | *Say aloud:* T5-base has twice the parameters of BERT-base. Why do a billion tokens cost it less? *Answer:* Most of its tokens go only through the encoder, the cheaper stack. | recap |  |
| 20 | *What this leaves open:* Which choice in an architecture moves which of these numbers? | open |  |
| | **6. Set the text yourself** | | 484-492 |
| 21 | *Math:* All the math of this story is under Show the math. | opens with the picture `teach-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: the comparison with supervised fine-tuning, which belongs to post-training.
