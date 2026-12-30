# Script: LoRA saves memory, and much less compute (#239)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch06_architecture_to_numbers.md, section 6 "Fine-tuning each of them". The last column gives the lines in that file.
Story: `#lora-compute`, in "Fine-tuning in numbers", after "All weights or LoRA: will it start?".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. The same job on each** | | 590 to 601 |
| 1 | Take one job: 10,000 examples of about 100 tokens, and three passes. That is 3 million tokens. | opens with the picture `lcp-job`, job |  |
| 2 | On one accelerator, GPT-2 small does it in 14 seconds, and Qwen3-4B in 7.5 minutes. | times |  |
| 3 | Beside pretraining that is small: seconds and minutes, against hours and months. | small |  |
| 4 | So the arithmetic is almost never the cost of a fine-tune. The memory is, and the data. | cost |  |
| 5 | *Math:* To see the job on all five models, press Show the math. | door: job |  |
| | **2. What a step is made of** | | 603 to 616 |
| 6 | A training step is about three forward passes of work: one for the forward pass, and two for the backward pass. | opens with the picture `lcp-step`, three |  |
| 7 | The backward pass has two jobs. It carries the error down through every layer. And at each matrix, it works out that matrix's gradient. | two |  |
| 8 | With LoRA, that second job is skipped for every frozen matrix. | skip |  |
| 9 | The first one stays, because the error has to reach the adapters in the lowest block. | stays |  |
| 10 | *Math:* To see this as a formula, press Show the math. | door: step |  |
| | **3. How much it saves** | | 618 to 636 |
| 11 | *Guess:* LoRA trains under 3% of the weights. How much of the compute does it save? | opens with the picture `lcp-saves`, ask |  |
| 12 | About 30%. GPT-2 small still does 69% of the work, and Qwen3-4B 67%. | third |  |
| 13 | Memory is paid for each parameter that is trained. Compute is paid for each parameter that the data passes through, frozen or not. | why |  |
| 14 | *Math:* To see where the 69% comes from, press Show the math. | door: share |  |
| | **4. When the model is used** | | 638 to 646 |
| 15 | Later, when the model is used, an adapter kept separate costs a little on every token: 2.1% more for GPT-2 small, and 0.8% more for Qwen3-4B. | opens with the picture `lcp-use`, apart |  |
| 16 | Merged, it costs nothing. The model is back to its original matrices, with different values in them. | merged |  |
| 17 | *Say aloud:* Why does LoRA save so much memory, and so little compute? *Answer:* Frozen weights need no training state. But the data still passes through them. | recap |  |
| 18 | *What this leaves open:* The model can copy answers now. How does it learn which of two answers is better? | open |  |
| 19 | *Math:* To see the cost of each token, press Show the math. | door: use |  |
| | **5. Set up the job yourself** | | 590 to 636 |
| 20 | *Math:* The math of this story is under Show the math. | opens with the picture `lcp-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out of the spoken lines: the FLOPs of the job, which are in the math panel.
The times are the chapter's, computed for one accelerator and not measured.
