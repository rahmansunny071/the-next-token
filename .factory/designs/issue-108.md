# Script: How many bits does a number need? (#108)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch03_pretraining.md, section 8 "Precision". The last column gives the lines in that file.
Story: `#precision`, the thirteenth story of "Pretraining".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. What a number is made of** | | 1381 |
| 1 | A floating-point number stores a sign, an exponent and a fraction, like scientific notation. | opens with the picture `float-bits`, parts |  |
| 2 | The exponent bits set the range: how large and how small a number can be. | range |  |
| 3 | The fraction bits set the precision: how finely numbers of a given size can be told apart. | precision |  |
| | **2. Everyone wants 16 bits** | | 1390 |
| 4 | Halving the bits from 32 to 16 halves the memory, and the bytes moved. | opens with the picture `half-the-bits`, half |  |
| 5 | And accelerators multiply 16-bit matrices about twice as fast. | fast |  |
| | **3. Two ways to spend 16 bits** | | 1383 to 1394 |
| 6 | The format fp16 keeps precision, and gives up range. Its largest value is 65,504. | opens with the picture `two-formats`, fp16 |  |
| 7 | Gradients in a deep network are routinely too small for it, so they round to zero. Then learning silently stops in parts of the model, unless the loss is scaled up before the backward pass. | zero |  |
| 8 | The format bf16 keeps the full range of 32 bits, and gives up precision. It is the default for training large models on current hardware. | bf16 |  |
| 9 | The price: after 1.000, the next number it has is 1.008. There is nothing in between. | gaps |  |
| 10 | *Math:* To see the formats side by side, and how the loss is scaled, press Show the math. | door: formats |  |
| | **4. The update that vanishes** | | 1400 |
| 11 | Now update a weight. The weight is 1.0, and the update is 0.001. | opens with the picture `lost-update`, add |  |
| 12 | *Guess:* In bf16, what is the new weight? |  |  |
| 13 | It is 1.0. The update is less than half the gap, so it rounds back. | vanish |  |
| 14 | Every update is small compared with its weight. So a model whose weights live in bf16 simply stops learning. | stuck |  |
| | **5. Keep a master copy** | | 1402 |
| 15 | The answer is mixed precision. Keep a master copy of the weights in 32 bits. | opens with the picture `master-copy`, master |  |
| 16 | For each step, cast the weights down to bf16, and do the forward and backward passes there, where the speed is. | cast |  |
| 17 | Then apply the update to the master copy, where an update of 0.001 is thousands of gaps wide. | apply |  |
| 18 | *Math:* To see the gaps next to the update, press Show the math. | door: gaps |  |
| | **6. Only an updated number needs high precision** | | 1404 to 1411 |
| 19 | Using a weight in a multiplication needs about three significant digits, and 16 bits give that. Updating a weight needs far more, because the update is tiny beside the weight. | opens with the picture `used-or-updated`, used |  |
| 20 | So a weight that is being trained is kept at 4 bytes. A weight that is only used can be kept at 2 bytes, or fewer. | rule |  |
| 21 | This is why a model takes 2 bytes a parameter to run, and many more to train. | why |  |
| 22 | *Say aloud:* Why keep a master copy of the weights in 32 bits? *Answer:* An update is tiny beside its weight. In bf16 it rounds away. | recap |  |
| 23 | *What this leaves open:* One device can hold only so much. What if the training state does not fit on it? | next |  |
| | **7. Update a weight yourself** | | 1388, 1394, 1400 |
| 24 | *Math:* All the math of this story is under Show the math. | opens with the picture `update-a-weight` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
The picture of the bits, the gaps and the vanishing update are drawn from the chapter's table; the bytes to train are the ones of the memory story.
Left out: fp8 and its two layouts, the loss computed in 32 bits, and the frozen models of chapters 4 and 7 that sit at 16 or 4 bits.
