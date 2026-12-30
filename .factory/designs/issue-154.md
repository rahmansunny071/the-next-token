# Script: LoRA: two thin matrices beside a frozen one (#154)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch04_post_training.md, section 3 "Parameter-efficient tuning: LoRA". The last column gives the lines in that file.
Story: `#lora`, after "What a low-rank change is".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. The two thin matrices** | | lines 796 to 845 |
| 1 | Keep the query matrix of GPT-2 small frozen, and choose a rank of 8. | opens with the picture `lora-scale`, frozen |  |
| 2 | The first thin matrix holds 8 patterns to check the input for, one in each column. The second holds 8 vectors to add to the output, one in each row. | first |  |
| 3 | Each has 6,144 numbers. Together they are 2.1% of the frozen matrix, and they are everything that trains. The pair is called an adapter. | count |  |
| 4 | *Math:* To see the adapter as a formula, and the count, press Show the math. | door: the-adapter, door: adapter-count |  |
| | **2. The way of an input through the layer** | | lines 806 to 818 |
| 5 | A token's vector goes through the frozen matrix, as before. | opens with the picture `lora-way`, main |  |
| 6 | And beside it, through the adapter. The first thin matrix makes 8 numbers: how strongly the input matches each pattern. | side |  |
| 7 | The second makes the vector to add from those 8 numbers. Added to the output of the frozen matrix, that is the result of the layer. | add |  |
| 8 | *Math:* To see what the layer computes, press Show the math. | door: the-layer |  |
| | **3. How do the two start?** | | lines 847 to 851 |
| 9 | *Guess:* How should the two thin matrices start? | opens with the picture `lora-start`, ask |  |
| 10 | One random, the other all zeros. Then the change is zero at the start, and the model computes exactly what the pretrained model computes. | zero |  |
| 11 | Training starts from a model that already works, and moves away from it a little at a time. | away |  |
| | **4. Why not both at zero?** | | lines 853 to 875 |
| 12 | Let the adapter be one number times another. How far does the product move when you nudge the second one? | opens with the picture `lora-both-zero`, product |  |
| 13 | If the first is 3, a nudge of 0.1 moves the product by 0.3. If the first is 0, the product does not move at all. | three |  |
| 14 | So with both at zero, neither has a gradient. Each is waiting for the other, and nothing ever moves. | wait |  |
| 15 | And with both random, every adapted layer adds noise from the first forward pass, and the first steps are spent undoing the damage. | noise |  |
| 16 | *Math:* To see the nudges, and the three ways to start, press Show the math. | door: starts |  |
| | **5. A scale for the push** | | lines 877 to 914 |
| 17 | A higher rank adds up more pairs of a pattern and a vector. If each adds 0.1, then rank 8 pushes with 0.8, and rank 64 with 6.4. | opens with the picture `lora-alpha`, sum |  |
| 18 | So a higher rank would push 8 times harder, as if the learning rate had been raised 8 times. | hard |  |
| 19 | So divide by the rank. Now the rank changes only how many patterns there are, and not how hard they push. One fixed number then sets the strength. | divide |  |
| 20 | *Math:* To see the scale, press Show the math. | door: alpha, door: alpha-table |  |
| | **6. An amendment, and not a new part** | | lines 916 to 928 |
| 21 | Attention organises information. The feed-forward network processes it. LoRA has no role of its own: it takes on the role of the matrix it is attached to. | opens with the picture `lora-role`, parts |  |
| 22 | On the query and key matrices, it changes what a token searches for, and what it can be found by. | query |  |
| 23 | On the value and output matrices, it changes what gets moved once a match is made. | value |  |
| 24 | On the feed-forward matrices, it changes which patterns trigger, and what they write. | ffn |  |
| | **7. What it can teach** | | lines 930 to 952 |
| 25 | LoRA adds, and does not replace: every pattern that pretraining learned still triggers. And it can be taken off again. | opens with the picture `lora-teach`, adds |  |
| 26 | It re-wires features that the model has. That suits a format, a tone or a habit. For a large body of new facts, the rank must go up, or all the weights must be trained. | rewire |  |
| 27 | SFT with LoRA is one run, with the same conversations, the same mask and the same loss. Only the update goes to the adapter. | same |  |
| 28 | *Say aloud:* Why does one of the two matrices start at zero? *Answer:* So that the change is zero at first, and the run starts from the model that already works. | recap |  |
| 29 | *What this leaves open:* A block has several matrices. Which of them get an adapter? | open |  |
| | **8. Choose the start yourself** | | lines 847 to 875 |
| 30 | *Math:* All the math of this story is under Show the math. | opens with the picture `lora-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: Qwen3-4B drawn to scale (its counts are under Show the math), and that the pairs of a trained adapter partly cancel, which is under Show the math too.
