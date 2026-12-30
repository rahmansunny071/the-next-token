# Script: Four bits, in practice (#248)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch07_inference.md, section 7 "Quantisation". The last column gives the lines in that file.
Story: `#four-bits`, in "Inference", after "Three weights and an outlier".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. The middle or the tails** | | 958 to 969 |
| 1 | Most weights of a matrix lie close to zero. A few lie far out, near one. | opens with the picture `qp-tails`, most |  |
| 2 | In 4 bits there are only 15 levels. A scale that reaches the far ones has such wide steps that every ordinary weight rounds to zero. | cover |  |
| 3 | A scale that covers the ordinary ones keeps them, and the far ones are cut down. | clip |  |
| 4 | With the 255 levels of 8 bits there is room for both. With 15 you choose. | choose |  |
| 5 | *Math:* To see both scales in numbers, press Show the math. | door: levels |  |
| | **2. A scale for each small group** | | 958 to 984 |
| 6 | So the 4-bit formats cut a row into groups of 32 or 64 weights, and give each group a scale of its own. | opens with the picture `qp-group`, cut |  |
| 7 | Now an outlier costs precision only among its few neighbours. | near |  |
| 8 | The scales take room too. So a 4-bit weight really takes about 4.5 bits. | extra |  |
| 9 | *Math:* To see where the half bit comes from, press Show the math. | door: half |  |
| | **3. One layer at a time** | | 985 to 1006 |
| 10 | To quantise a model, first measure it on the tasks that matter. | opens with the picture `qp-steps`, measure |  |
| 11 | Then gather a few hundred inputs that look like real use. They are called calibration data. | calib |  |
| 12 | Go through the model one layer at a time: choose the scales, and round. | layer |  |
| 13 | GPTQ rounds the weights one at a time, and adjusts the rest to make up for the error. AWQ finds the weights that matter most, and protects them. | fix |  |
| 14 | The embedding table, the final layer and the normalisation weights are often left at 8 or 16 bits. | leave |  |
| 15 | And then measure again. | again |  |
| | **4. The damage is uneven** | | 985 to 1006 |
| 16 | *Guess:* The average over a benchmark hardly moves. Is the model unharmed? | opens with the picture `qp-uneven`, where |  |
| 17 | Not everywhere. Arithmetic, code and structured output need exactness, and they can get much worse. | hurt |  |
| 18 | So look at each task separately, and give the worst few layers more bits. | task |  |
| | **5. What it buys** | | 928 to 1006 |
| 19 | For Qwen3-4B, one token reads 2.3 gigabytes, and no longer 8. | opens with the picture `qp-buys`, read |  |
| 20 | For one token, 2.7 milliseconds become about 0.8. | time |  |
| 21 | The weights must be multiplied back as they are used. That costs arithmetic, and decode has arithmetic to spare. | spare |  |
| 22 | The cache can be stored in 8 bits too. Then twice as many sequences fit. | cache |  |
| 23 | *Say aloud:* Why is 4 bits riskier than 8, by more than the bits suggest? *Answer:* With 15 levels you must choose between covering the outliers and keeping the ordinary weights apart. With 255 there is room for both. | recap |  |
| 24 | *What this leaves open:* All of this was about how fast a token comes. Which token should it be? | open |  |
| | **6. Choose the range yourself** | | 958 to 1006 |
| 25 | *Math:* The math of this story is under Show the math. | opens with the picture `qp-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
The 29 weights in the pictures are drawn for them, and the caption of the last one says so.
