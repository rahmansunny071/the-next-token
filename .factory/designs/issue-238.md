# Script: All weights or LoRA: will it start? (#238)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch06_architecture_to_numbers.md, section 6 "Fine-tuning each of them". The last column gives the lines in that file.
Story: `#will-it-start`, in "Fine-tuning in numbers", after "One method, five models".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Two prices for a parameter** | | 517 to 519, and 566 to 567 |
| 1 | A number needs high precision only if it is updated. So a trained parameter takes 16 bytes, and a frozen one takes 2. | opens with the picture `mem-prices`, two |  |
| 2 | With all weights trained, every parameter pays 16. | all |  |
| 3 | With LoRA, the model's own parameters pay 2, and only the adapter pays 16. | lora |  |
| | **2. GPT-2 small** | | 568 to 576 |
| 4 | Take GPT-2 small. Training all its weights takes 1.99 gigabytes. | opens with the picture `mem-small`, all |  |
| 5 | With LoRA, the frozen model takes 0.25 gigabytes, and the adapter 0.04. That is 0.29 gigabytes in total. | lora |  |
| 6 | So LoRA saves 1.7 gigabytes. But nobody was short of them. | short |  |
| 7 | *Math:* To follow each step, press Show the math. | door: small |  |
| | **3. The adapter of each model** | | 519 to 564 |
| 8 | Every adapter here has rank 16, on every matrix in every block. | opens with the picture `mem-adapter`, rank |  |
| 9 | For GPT-2 small that is 2.65 million parameters: 2.1% of the model. | gpt |  |
| 10 | For T5-base it is 6.49 million, because each decoder block has four more attention matrices. | cross |  |
| 11 | The adapter of Qwen3-4B has 33 million parameters. That is only 0.82% of the model. | qwen |  |
| 12 | *Math:* To see each matrix counted, press Show the math. | door: adapters |  |
| | **4. Where it decides something** | | 577 to 588 |
| 13 | *Guess:* LoRA saves by the same factor of about 7 on every model. For which models does it decide something? | opens with the picture `mem-decides`, ask |  |
| 14 | The large ones. For Llama 3.2 1B it turns 20 gigabytes into under 3. That moves the run from a large accelerator to a laptop. | llama |  |
| 15 | For Qwen3-4B it turns 64.4 gigabytes into 8.6. | qwen |  |
| 16 | That is why LoRA arrived with the large decoders, and was not needed for BERT. | why |  |
| 17 | One cost stays as it was: the activations. Both passes still run through every block. | acts |  |
| 18 | *Say aloud:* Why is LoRA not needed for BERT? *Answer:* All of BERT's weights train in 1.75 gigabytes, and nobody was short of that. | recap |  |
| 19 | *What this leaves open:* LoRA trains under 3% of the weights. Does it also save 97% of the compute? | open |  |
| 20 | *Math:* To see all five models side by side, press Show the math. | door: sides |  |
| | **5. Choose the training yourself** | | 577 to 586 |
| 21 | *Math:* The math of this story is under Show the math. | opens with the picture `mem-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out of the spoken lines: the count of the adapter matrix by matrix, and the size of the adapter as a file. Both are in the math panel.
