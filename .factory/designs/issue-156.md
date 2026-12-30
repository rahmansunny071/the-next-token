# Script: Merging an adapter, and training with one (#156)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch04_post_training.md, section 3 "Parameter-efficient tuning: LoRA". The last column gives the lines in that file.
Story: `#merge`, after "Which matrices get an adapter".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Add it into the weights** | | 1136 to 1150 |
| 1 | Multiply the two thin matrices once, multiply the result by the scale, and add it to the frozen matrix. | opens with the picture `merge-add`, multiply |  |
| 2 | Save the sum as the new weights, and throw the adapter away. The 12,288 numbers have become part of 589,824. | same |  |
| 3 | The merged model has the same shape, the same file size and the same speed as the original. | speed |  |
| 4 | *Math:* To see why this gives the same output, press Show the math. | door: merged |  |
| | **2. Or keep it as a small file** | | 1150 to 1162 |
| 5 | Ten tasks were ten full models. For a model of 4 billion weights, that is ten files of 8 gigabytes. | opens with the picture `merge-files`, full |  |
| 6 | With adapters, it is one model of 8 gigabytes, and ten small files of 66 megabytes. A server holds the model once, and switches adapters between requests. | small |  |
| 7 | The price is a little extra work at each adapted layer. | price |  |
| 8 | *Math:* To see the count, press Show the math. | door: ten-tasks |  |
| | **3. Merge first, quantise afterwards** | | 1136 to 1162 |
| 9 | *Guess:* You want a merged model at 4 bits. What comes first? | opens with the picture `merge-order`, order |  |
| 10 | Merge first. The change of an adapter is small. Added to weights that have already been rounded to 4 bits, much of it is rounded away. | first |  |
| 11 | But the merge needs room for the full-precision model. A machine that trained comfortably with QLoRA may not have it. | room |  |
| | **4. The steps of a run** | | 1164 to 1172 |
| 12 | Freeze every weight. | opens with the picture `merge-steps`, freeze |  |
| 13 | Wrap each chosen matrix: put it into a new layer, with one thin matrix of small random numbers and one of zeros beside it. | wrap |  |
| 14 | Give the optimizer only the thin matrices. | hand |  |
| 15 | Train as usual, and save the adapter alone, or merge it. | train |  |
| | **5. The settings** | | 1172 to 1183 |
| 16 | For a change of format or style, a rank of 4 to 8 is typical. For a new skill, 16 to 64. | opens with the picture `merge-settings`, rank |  |
| 17 | Start low, and raise it if the training loss will not fall. | low |  |
| 18 | The learning rate is about ten times higher than when all weights are trained. The adapter starts at no change and is small, so it needs larger steps. | rate |  |
| 19 | *Math:* To see all the settings, press Show the math. | door: settings |  |
| | **6. What goes wrong** | | 1419 to 1428 |
| 20 | *Guess:* The adapted model gives exactly the answers of the base model. Why? | opens with the picture `merge-wrong`, same |  |
| 21 | The thin matrix of zeros is still zero. The optimizer was not given the adapter. So print the number of trainable parameters before the run. | zero |  |
| 22 | If an adapter gives nonsense, it may sit on a different base model. It is a correction to one specific set of weights. | base |  |
| 23 | *Say aloud:* Why do you merge before you quantise? *Answer:* The change is small. In weights that are already rounded, much of it is rounded away. | recap |  |
| 24 | *What this leaves open:* So much for the method. What did a real run look like? | open |  |
| | **7. Find what went wrong yourself** | | 1419 to 1428 |
| 25 | *Math:* All the math of this story is under Show the math. | opens with the picture `merge-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: the prices of a merge beyond the room for the full-precision model, how the dropout works (its value is under "Show the math"), and Qwen3-4B's own shapes in the main stream.
