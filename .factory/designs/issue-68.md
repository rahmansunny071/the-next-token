# Script: Keeping the numbers in range (#68)

Built from this script on the maintainer's word to go with the recommended choices.
Source: `ch02_transformer.md`, section 8; the growth of the vector from the end of section 7; the place of the norm from section 10; RMSNorm from section 11. The last column gives the line in that file. "Joined" means that the words between the chapter's own phrases are mine.
Story: `#normalisation`, the seventh story of "The transformer".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. The vector grows** | | |
| 1 | Every part adds to the token's vector, and none takes anything away. It is a bank account that only ever receives deposits. | Deposits pile up. | 1187, 1188 |
| 2 | Measure it on a stack of 36 small layers. The vector goes in with size 1, and comes out with size 4.5. | A vector passes through and grows. | 1123, 1130, 1184, 1185 |
| | **2. Attention stops blending** | | |
| 3 | A score is a query times a key. If both are 4.5 times larger, the score is about 20 times larger. | | 1195, 1196 |
| 4 | Say the scores of three tokens are 2, 1 and 0. The softmax gives the weights 0.67, 0.24 and 0.09. That is a blend of three tokens. | Three bars. | 1196 to 1198 |
| 5 | Now multiply the scores by 20. The first token gets all the weight. The head copies one token, and training cannot adjust it. | The first bar takes all. | 1198 to 1200 |
| | **3. A detector fires when it should not** | | |
| 6 | Take the detector that needs two things to be present. Each scores 1, and the bias is minus 1.5. One alone gives minus 0.5, so it stays silent. | Bars over and under zero. | 1202 to 1204 |
| 7 | With the vector 4.5 times larger, one alone gives 3, and the detector fires. The bias was set for a size that no longer holds. | The bars again. | 1204 to 1206 |
| 8 | Nothing about the meaning of the vector changed. Only its size did. | The same pattern in two sizes. | 1227, 1228 |
| | **4. A volume control** | | |
| 9 | The fix is normalisation: a volume control in front of every part. It measures the actual vector each time, and rescales it. | A knob. | 1233, 1234 |
| 10 | GPT-2 uses LayerNorm. It works on each token's vector on its own. Take a vector of four numbers: 2, 4, 6 and 8. | Four bars. | 1277 to 1279, 1299, 1300; 1675 |
| 11 | Their mean is 5. Subtract it from each number. Then divide by their spread, 2.236. | The bars move and shrink. | 1300 to 1306; 1912, 1913 |
| 12 | *Guess:* Multiply every number by 5 before the norm. What comes out? | | 1309, 1310 |
| 13 | The same numbers. LayerNorm keeps the pattern of a vector, and throws away its overall size. | 10, 20, 30, 40 give the same result. | 1309 to 1311 |
| | **5. Where the norm goes** | | |
| 14 | The model of 2017 put the norm after each addition, on the stream itself. So the gradient has to pass through a norm at every addition. | A norm on the stream, twice. | 1315, 1316, 1326 to 1329 |
| 15 | GPT-2 put it in front of each part, on the branch. The part reads a normalised copy, and the stream is touched by nothing but additions. | A norm on each branch. | 1580, 1581, 1597 to 1599; 1784, 1785 |
| 16 | Models built this way train at great depth. Every current LLM does it. | | 1599, 1600 |
| | **6. One norm at the end** | | |
| 17 | But then the stream itself is never normalised, and what leaves the last layer has an uncontrolled size. So one final norm comes after it, just before the scores. | | 1605 to 1608 |
| 18 | *Say aloud:* What is the norm for? | | 1218 |
| 19 | *Answer:* It fixes the size of the vector before each part reads it. So both parts keep behaving the same way at every depth. | Three sizes become one. | 1218 to 1221 |
| 20 | *What this leaves open:* Every part has now been told on its own. How do they work as one model? | Leads to #69. | 1633, 1634 |
| | **7. Turn the volume yourself.** No voice. Multiply the four numbers or add to them; GPT-2's LayerNorm, or RMSNorm of later models on a toggle. | | 1308 to 1311, 1945 to 1965 |

Door: LayerNorm's formula, with the worked example (1282 to 1306).
The weights, LayerNorm and RMSNorm are computed by the page. The deposits, the strips and the knob are drawn for the eye.
BatchNorm is left out: the issue does not ask for it, and no model in the app uses it.
