# Script: From a configuration to a budget (#130)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch06_architecture_to_numbers.md, "Overview: what you are learning here", "The question", 1 "The procedure", 3 "The parameters", 4 "The memory" and 5 "The compute". The last column gives the lines in that file.
Story: `#budget`, the first story of "Architecture to numbers".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Five models, and their sizes** | | 12, 40-54 |
| 1 | Here are five models. BERT-base has 110 million parameters, GPT-2 small 124 million, and T5-base 223 million. Llama 3.2 1B has 1.24 billion, and Qwen3-4B has 4.02 billion. | opens with the picture `five-sizes`, small, large |  |
| 2 | BERT and GPT-2 small hold nearly the same blocks, and still cost different amounts per token. A laptop can hold Qwen3-4B, and still not train it. | puzzle |  |
| 3 | The headline number explains neither. For that, go from the components to the count, and from the count to memory and compute. | path |  |
| | **2. From a file to a count** | | 58-63, 142-243 |
| 4 | It starts from the configuration file, which is a dozen numbers. GPT-2 small has a width of 768, 12 blocks, and a vocabulary of 50,257. | opens with the picture `config-to-count`, config |  |
| 5 | Step one: the components. What is in a block, how many blocks there are, and what sits before and after them. | components |  |
| 6 | Step two: the parameters. A matrix holds its rows times its columns. Count every component, and add them up. That makes 124 million. | count |  |
| 7 | *Math:* To see the count for GPT-2 small, press Show the math. | door: config-count |  |
| | **3. What the model costs** | | 64-65, 372-382 |
| 8 | Step three: memory for the weights. At 16 bits, that is 2 bytes a parameter. GPT-2 small needs 0.25 gigabytes. | opens with the picture `model-cost`, weights |  |
| 9 | Step four: memory for training them. That is 16 bytes for every trained parameter, or 1.99 gigabytes. | train |  |
| 10 | Training keeps the weight, its gradient, and the two running averages of Adam. | why |  |
| 11 | *Math:* To see both sums, press Show the math. | door: model-memory |  |
| | **4. What the text costs** | | 66-67, 383-410 |
| 12 | Step five: memory for the data passing through, the activations and the logits. It grows with the number of sequences, and with their length. | opens with the picture `text-cost`, data |  |
| 13 | Step six: compute. That is 2 FLOPs per parameter per token going forward, and 6 in training. Only parameters that are multiplied count. | compute |  |
| 14 | *Math:* To see these sums for one sequence, press Show the math. | door: text-memory |  |
| | **5. The model, or the text?** | | 69-71 |
| 15 | The parameters and the memory for them depend only on the model. They are the same whatever text is fed in. | opens with the picture `model-or-text`, sort |  |
| 16 | The activations, the logits and the compute depend on the text: how many tokens, in how many sequences. | other |  |
| 17 | *Guess:* You double the length of the text. Does the training state grow? |  |  |
| 18 | No change. The training state is paid for every parameter, and not for every token. | still |  |
| 19 | And one more thing counts: how many of the tokens pass through each part of the model. That is where models differ most, and where the rules of thumb go wrong. | parts |  |
| 20 | *Say aloud:* Which costs grow with the text? *Answer:* The activations, the logits and the compute. | recap |  |
| 21 | *What this leaves open:* Two of the five models are not decoders. What are they? | next |  |
| | **6. Set the text yourself** | | 368-460 |
| 22 | *Math:* All the math of this story is under Show the math. | opens with the picture `budget-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
The bars of the training state, the activations and the logits side by side are drawn for the eye.
Left out: LoRA, which the chapter's introduction names and post-training will tell, and the table of symbols.
