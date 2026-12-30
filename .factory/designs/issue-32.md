# Script: Three weights and an outlier (#32)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch07_inference.md, section 7 "Quantisation". The last column gives the lines in that file.
Story: `#three-weights`, in "Inference", after "Out of memory, with no new requests".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Fewer bits, fewer bytes** | | 930 to 935 |
| 1 | A decode step takes as long as its bytes take to read. Quantisation makes the bytes fewer. | opens with the picture `qz-bits`, bytes |  |
| 2 | Each weight of GPT-2 small takes 16 bits, a quarter of a gigabyte for all. In 8 bits it is half of that, and in 4 bits a quarter. | half |  |
| 3 | So each step is shorter, even for a single user. And the freed memory has room for more caches. | two |  |
| 4 | *Math:* To see both models at each size, press Show the math. | door: sizes |  |
| | **2. Rounding onto a grid** | | 936 to 949 |
| 5 | Here are three weights: 0.50, minus 1.27, and 0.02. | opens with the picture `qz-grid`, line |  |
| 6 | In 8 bits, a weight becomes a whole number from minus 127 to 127. | marks |  |
| 7 | One step, the scale, is chosen so that the largest weight lands on the end. Here a step is 0.01. | scale |  |
| 8 | The weights land on 50, minus 127, and 2. Multiplied back, they are exactly what they were. | land |  |
| 9 | *Math:* To see the scale and the rounding, press Show the math. | door: absmax |  |
| | **3. The same weights in 4 bits** | | 936 to 949 |
| 10 | In 4 bits, the numbers run only from minus 7 to 7. So the steps are far wider. | opens with the picture `qz-four`, few |  |
| 11 | *Guess:* What happens to the smallest weight, 0.02? | gone |  |
| 12 | It becomes zero. The first weight comes back as 0.54, and the largest is kept. | zero |  |
| 13 | *Math:* To see all three in 4 bits, press Show the math. | door: fourbits |  |
| | **4. One outlier** | | 950 to 957 |
| 14 | Back to 8 bits. Now make one weight an outlier: minus 12.7. | opens with the picture `qz-outlier`, far |  |
| 15 | The largest weight sets the step. So the step was 0.01, and now it is 0.1. | wide |  |
| 16 | The small weight is gone again. One large value decided for all the others. | lost |  |
| 17 | *Math:* To see the three weights with the outlier, press Show the math. | door: outlier |  |
| | **5. A scale for each row** | | 950 to 957 |
| 18 | With one scale for the whole matrix, a few outliers decide the precision of everything. | opens with the picture `qz-row`, shared |  |
| 19 | Per-channel quantisation gives each row a scale of its own. An outlier costs precision only in its own row. | own |  |
| 20 | Put our outlier in another row, and the small weight comes back, as almost what it was. | back |  |
| 21 | The price is one more number for each row. | price |  |
| 22 | *Say aloud:* Why can one large weight ruin the others? *Answer:* It sets the scale. Every step becomes wider, and small weights round to zero. | recap |  |
| 23 | *What this leaves open:* In 8 bits, a scale for each row is enough. Is it enough in 4? | open |  |
| 24 | *Math:* To see the scale of the second row, press Show the math. | door: rows |  |
| | **6. Move the outlier yourself** | | 930 to 957 |
| 25 | *Math:* The math of this story is under Show the math. | opens with the picture `qz-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
The other formats and the vocabulary (line 970) are not told.
