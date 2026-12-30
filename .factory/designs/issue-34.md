# Script: Guess first, then check (#34)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch07_inference.md, section 9 "Speculative decoding". The last column gives the lines in that file.
Story: `#guess-ahead`, in "Inference", after "The best token is not always the best start".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Waiting for the token before** | | 1120 to 1125 |
| 1 | A token cannot be started until the one before it exists. So each one waits for its own read of the weights. | opens with the picture `sp-wait`, chain |  |
| 2 | Meanwhile, nearly all of the arithmetic is idle. | idle |  |
| 3 | And checking several tokens in one pass reads the weights only once. It is a small prefill. | prefill |  |
| | **2. A small model guesses** | | 1126 to 1155 |
| 4 | So let a cheap model guess ahead. Here is a text: def add, a, b. | opens with the picture `sp-draft`, text |  |
| 5 | The draft model proposes four tokens, one after another. They say: return a minus b. | four |  |
| | **3. The large model checks** | | 1126 to 1155 |
| 6 | The large model takes the end of the text and all four guesses, in one pass. After every token, it says what it would have written. | opens with the picture `sp-check`, five |  |
| 7 | It would have written return, and a. Both are accepted. | two |  |
| 8 | In the third place it would have written plus. So minus is rejected, and plus is taken. | plus |  |
| 9 | One pass of the large model gave three tokens: return, a, plus. | count |  |
| | **4. Why b is thrown away** | | 1126 to 1155 |
| 10 | *Guess:* The right code is a plus b, and b was guessed. Can it stay? | opens with the picture `sp-away`, right |  |
| 11 | No. The answer after it was computed for a text with a minus in it, and that text no longer exists. | wrong |  |
| 12 | But the plus is free. The large model worked it out in the same pass. So a round always gives at least one correct token. | free |  |
| 13 | In the cache, the rows of the minus and the b are cut off. | cut |  |
| | **5. The same text, sooner** | | 1165 to 1186 |
| 14 | For Qwen3-4B, this round takes 3.8 milliseconds. Three plain steps take 8.1. | opens with the picture `sp-same`, time |  |
| 15 | And the text is the same as the large model would have written alone. No quality is lost. | exact |  |
| 16 | If 70% of the guesses are accepted, four guesses give 2.8 tokens for each pass of the large model. | expect |  |
| 17 | *Math:* To see the expected tokens, and why the result is exact, press Show the math. | door: expected, door: exact |  |
| | **6. When it helps** | | 1156 to 1201 |
| 18 | Code has many tokens that its rules force, so guesses are often right. Open text is harder to guess. | opens with the picture `sp-when`, code |  |
| 19 | And when the answer copies from the prompt, the prompt itself can be the draft. | copy |  |
| 20 | It competes with a large batch, because both use the idle arithmetic. When a server is full, guesses take work from other requests. | crowd |  |
| 21 | So it is for quick answers, when the load is light. | light |  |
| 22 | *Say aloud:* Why does speculative decoding help least on a busy server? *Answer:* It uses idle arithmetic, and a large batch has already used that up. | recap |  |
| 23 | *What this leaves open:* Decode now gets more from each read. What about a prompt of many thousands of tokens? | open |  |
| 24 | *Math:* To see how many guesses are best, press Show the math. | door: length |  |
| | **7. Be the draft model yourself** | | 1116 to 1201 |
| 25 | *Math:* The math of this story is under Show the math. | opens with the picture `sp-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
The proof that the text stays exact is in the math panel.
