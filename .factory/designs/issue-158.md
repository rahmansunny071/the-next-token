# Script: The other ways to train something small (#158)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch04_post_training.md, section 3 "Parameter-efficient tuning: LoRA". The last column gives the lines in that file.
Story: `#family`, after "A real run".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Where do the new numbers go?** | | 1315 to 1326 |
| 1 | LoRA is one answer to: freeze the model, and train something small. To keep the others apart, ask where the trainable numbers are. | opens with the picture `family-where`, freeze |  |
| 2 | They can be in the input, in new small layers inside each block, in a small part of the model's own weights, or beside its weight matrices, as with LoRA. | places |  |
| | **2. In the input** | | 1328 to 1359 |
| 3 | A prompt steers a model without changing any weight. But a written prompt is limited to vectors that belong to real tokens. | opens with the picture `family-input`, prompt |  |
| 4 | A soft prompt drops that limit. It is a few vectors in front of the input that belong to no token, and only they are trained. This is prompt tuning. | soft |  |
| 5 | 20 vectors of 768 numbers are 15,360 numbers. That is little to steer 12 blocks from the input. | count |  |
| 6 | Prefix tuning gives every block its own learned keys and values. It works much better, and trains 368,640 numbers. | prefix |  |
| 7 | These learned vectors use up context, cost compute on every request, and cannot be merged. But one frozen model can serve many tasks in the same batch. | cost |  |
| 8 | *Math:* To see both counts, press Show the math. | door: input |  |
| | **3. In new layers inside each block** | | 1361 to 1373 |
| 9 | Adapters are the original method. A small network goes into the block: down from 768 numbers to 64, an activation, and back up to 768. | opens with the picture `family-inside`, adapter |  |
| 10 | One sits after the attention part and one after the feed-forward part of each block. That is 2.38 million numbers. | two |  |
| 11 | There is an activation inside it, so it cannot be merged. The model stays a little deeper and slower. | stuck |  |
| 12 | *Math:* For the count, and a smaller member of this family, press Show the math. | door: inside |  |
| | **4. In some of its own weights** | | 1375 to 1380 |
| 13 | Another method adds nothing. It trains only the bias terms of the model, 102,144 numbers in GPT-2 small. | opens with the picture `family-own`, bias |  |
| 14 | Or train only the last few blocks. | last |  |
| 15 | Then the backward pass can stop at the lowest trained block. No other method here saves the memory of the activations that way. | stop |  |
| 16 | *Math:* To see the share of the model, press Show the math. | door: own |  |
| | **5. Beside the matrices** | | 1382 to 1394 |
| 17 | LoRA sits beside a weight matrix, as a change in a compact form. At rank 8, on query and value, it is 294,912 numbers. | opens with the picture `family-beside`, lora |  |
| 18 | Others are built on it. QLoRA stores the frozen model at 4 bits. | kin |  |
| 19 | *Math:* To see the others that are built on LoRA, press Show the math. | door: beside |  |
| | **6. Why LoRA is in general use** | | 1396 to 1417 |
| 20 | *Guess:* Why is an adapter slower in use than LoRA? | opens with the picture `family-why`, guess |  |
| 21 | LoRA can be merged. After that it costs nothing in use, and it takes no context. Prompt tuning, prefix tuning and adapters do not have all three. | table |  |
| 22 | Its rank is also a dial. Raising it moves smoothly toward training all the weights. | dial |  |
| 23 | *Say aloud:* Why can a soft prompt not be merged into the weights? *Answer:* It changes no weight. It is only extra vectors, in front of the input. | recap |  |
| 24 | *What this leaves open:* All of this copies written answers. What if a larger model could show every token that it considered? | open |  |
| 25 | *Math:* To see the methods side by side, press Show the math. | door: side |  |
| | **7. Sort the methods yourself** | | 1317 to 1407 |
| 26 | *Math:* All the math of this story is under Show the math. | opens with the picture `family-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: P-tuning, the small network that produces the prefixes in training, and training only a new output head. (IA)³, BitFit's name, rsLoRA, DoRA, AdaLoRA and VeRA are under "Show the math".
The chapter says that no inserted module can be merged, costs nothing at inference and takes no context. Its own table shows that (IA)³ does all three. So the story names the methods that do not: prompt tuning, prefix tuning and adapters.
