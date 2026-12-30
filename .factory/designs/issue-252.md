# Script: A case to unravel, on a 16 GB laptop (#252)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch07_inference.md, section 11 "On-device ML". The last column gives the lines in that file.
Story: `#unravel`, in "Inference", after "On your own laptop".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. The claims** | | 1497 to 1516 |
| 1 | A developer posted results for a model with 27 billion parameters, called Bonsai 2.5, on a laptop with 16 gigabytes. | opens with the picture `ca-claims`, post |  |
| 2 | The post gives the wall itself: about 15.6 tokens a second for plain decode. | wall |  |
| 3 | And then it claims 29 to 36 tokens a second on new code, and 83 to 112 when editing code. | above |  |
| 4 | The engine is not published, and no independent measurement of these speeds was found. So the question is: does the arithmetic allow it? | ask |  |
| | **2. Making it fit** | | 1517 to 1540 |
| 5 | In 16 bits this model takes 54 gigabytes. In 4 bits it is about 15, and still does not fit beside the operating system. | opens with the picture `ca-fit`, big |  |
| 6 | Here, every weight is one of three values: minus one, zero, or plus one. | three |  |
| 7 | Stored that way, the model is at most 7.7 gigabytes. It has to be trained for this. Rounding a finished model would not do. | size |  |
| 8 | And three quarters of its layers keep a memory of fixed size, and no growing cache. | hybrid |  |
| 9 | *Math:* To see the sizes and the wall, press Show the math. | door: fit |  |
| | **3. Prefill, on every processor** | | 1541 to 1554 |
| 10 | The first claim: a new prompt is read at 340 tokens a second, using every processor at once. | opens with the picture `ca-prefill`, claim |  |
| 11 | The GPU alone could not do that. It is possible only if the neural engine does most of the work. | gpu |  |
| 12 | Weights of three values help. Multiplying by them is no multiplication at all: subtract, skip, or add. | add |  |
| 13 | This is the least supported number in the post. | doubt |  |
| 14 | *Math:* To see the operations this needs, press Show the math. | door: prefill |  |
| | **4. Decode, past the wall** | | 1555 to 1584 |
| 15 | *Guess:* The wall is 15.6 passes a second. How can 100 tokens a second be possible? | opens with the picture `ca-decode`, how |  |
| 16 | Several tokens from each pass. The wall limits the passes, and says nothing about the tokens in one. | passes |  |
| 17 | New code needs about two tokens from each pass. A small extra output layer guesses them. | two |  |
| 18 | An edit mostly copies the file. So the draft is the file itself: find the last few tokens in it, and propose what followed them there. | copy |  |
| 19 | That can give 5 to 7 tokens in each pass. The arithmetic allows it. | seven |  |
| 20 | *Math:* To see the tokens for each pass, press Show the math. | door: perpass |  |
| | **5. An edit in the middle** | | 1585 to 1599 |
| 21 | The post also claims that after a change in the middle of the context, everything is ready again 6.45 times sooner. | opens with the picture `ca-edit`, change |  |
| 22 | But every token after the change has looked at the old text. So what is saved for those tokens is not exact any more. | rule |  |
| 23 | Either the engine computes more again than it says, or the result is an approximation. That is the question for the author. | question |  |
| | **6. What holds up** | | 1600 to 1655 |
| 24 | Eight agents at once reach 52.1 tokens a second in total, and not 125. The small chip runs out of arithmetic early. | opens with the picture `ca-verdict`, agents |  |
| 25 | So most of the claims are allowed by the arithmetic. One needs a measurement, and one an explanation. | yes |  |
| 26 | And all of them are for editing code, the best case for every one of these tools. An ordinary chat would stay near the wall. | best |  |
| 27 | *Say aloud:* How can decode be faster than bandwidth divided by bytes? *Answer:* That wall limits the passes per second. If guesses are right, each pass gives several tokens. | recap |  |
| 28 | *What this leaves open:* There are many techniques now. Which one do you reach for? | open |  |
| 29 | *Math:* To see each claim with its verdict, press Show the math. | door: verdict |  |
| | **7. Check a claim yourself** | | 1497 to 1655 |
| 30 | *Math:* The math of this story is under Show the math. | opens with the picture `ca-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
The story says that the engine is not published and that no independent measurement was found, as the chapter does.
