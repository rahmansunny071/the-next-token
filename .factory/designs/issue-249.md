# Script: The best token is not always the best start (#249)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch07_inference.md, section 8 "Sampling". The last column gives the lines in that file.
Story: `#beam`, in "Inference", after "What reaches the draw".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Always the top token** | | 1011 to 1022 |
| 1 | Greedy decoding takes the most probable token every time. | opens with the picture `be-greedy`, top |  |
| 2 | On open text it can fall into a loop. I think that is a good idea. | idea |  |
| 3 | Once that is written, the most probable thing to come next is the same phrase again. | again |  |
| 4 | And so it goes on, until the length limit. | limit |  |
| | **2. Two paths** | | 1011 to 1022 |
| 5 | Here is its other weakness. The first token is A, with 60%, or B, with 40%. | opens with the picture `be-paths`, fork |  |
| 6 | *Guess:* Does the better sequence start with the most probable token? | best |  |
| 7 | Not always. After A, the best next token has only 30%. After B, it has 90%. | after |  |
| 8 | So the sequence that begins with B is twice as probable. | end |  |
| 9 | *Math:* To see both products, press Show the math. | door: paths |  |
| | **3. Keep more than one alive** | | 1011 to 1022 |
| 10 | Beam search keeps several partial sequences, and not one. Here it keeps two. | opens with the picture `be-beam`, two |  |
| 11 | At each step, every one of them is extended, and the best two overall stay. | extend |  |
| 12 | So it finds the better sequence. A beam of one is exactly greedy. | find |  |
| 13 | This suits tasks with one right answer, such as translation. For open text it is too bland, and models are sampled instead. | use |  |
| | **4. More ways to edit the scores** | | 1068 to 1079 |
| 14 | Before the draw, the scores can be edited. A repetition penalty lowers every token that has already appeared. | opens with the picture `be-edits`, rep |  |
| 15 | Too strong, and the model avoids words that it needs, such as a name. | name |  |
| 16 | A logit bias adds a fixed number to chosen tokens, to favour or to forbid them. | bias |  |
| 17 | And a seed fixes the random numbers, so the same draw can be repeated. | seed |  |
| | **5. Forcing a format** | | 1080 to 1087 |
| 18 | Sometimes the output must be valid JSON, every time. | opens with the picture `be-format`, json |  |
| 19 | Constrained decoding works out which tokens could legally come next, and sets all the others to zero. | legal |  |
| 20 | Here only yes or no can follow. The model chooses between them by its own probabilities. | yes |  |
| 21 | *Guess:* The output is always valid. Is it always right? | right |  |
| 22 | No. The guarantee is about the form, and not about the content. | form |  |
| 23 | *Say aloud:* When does a beam help, and when does it not? *Answer:* It helps where there is one right answer, as in translation. For open text it makes the result blander, so models are sampled. | recap |  |
| 24 | *What this leaves open:* Each token still waits for the one before it. Must it? | open |  |
| | **6. Run the beam yourself** | | 1007 to 1087 |
| 25 | *Math:* The math of this story is under Show the math. | opens with the picture `be-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
The bars of the edited scores carry no numbers, because the chapter gives none.
