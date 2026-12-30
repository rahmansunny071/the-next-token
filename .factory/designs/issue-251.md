# Script: More ways to do less work (#251)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch07_inference.md, section 10 "The arithmetic, worked end to end". The last column gives the lines in that file.
Story: `#less-work`, in "Inference", after "Never write the table".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Layers without a cache** | | 1326 to 1348 |
| 1 | Some layers can keep a state of fixed size, and no cache. Each new token updates the state, and the old tokens are not kept. | opens with the picture `le-hybrid`, state |  |
| 2 | Mamba and linear attention are the two common kinds. A model that mixes them with ordinary attention layers is called a hybrid. | kinds |  |
| 3 | If 27 of the 36 layers of Qwen3-4B were like that, the growing cache at 32,000 tokens would fall from 4.7 to 1.2 gigabytes. | falls |  |
| 4 | The price: exact recall of something far back is harder. | price |  |
| | **2. A smaller model** | | 1326 to 1348 |
| 5 | Distillation trains a small model to copy a large one, and then serves the small one. | opens with the picture `le-small`, student |  |
| 6 | With 1 billion parameters, a token takes 0.7 milliseconds, and not 2.7. | quick |  |
| 7 | The price is a training run, and lower quality outside of what it was trained to copy. | price |  |
| | **3. Taking parts out** | | 1326 to 1348 |
| 8 | Pruning removes parts of the model. Structured pruning takes out whole layers or heads, so there is less to read. | opens with the picture `le-prune`, layers |  |
| 9 | Unstructured pruning sets single weights to zero, wherever they are small. | zeros |  |
| 10 | *Guess:* Does an ordinary chip save anything on those zeros? | save |  |
| 11 | No. The matrix keeps its shape, and the zeros are read and multiplied like any other number. | no |  |
| 12 | *Math:* To see the bytes and times of these three, press Show the math. | door: sizes |  |
| | **4. Fewer tokens in the prompt** | | 1326 to 1348 |
| 13 | Prompt compression sends fewer tokens. A small model removes the words that carry little. | opens with the picture `le-prompt`, words |  |
| 14 | A prompt of 2,000 tokens cut to 800 is prefilled in 32 milliseconds, and not 80. Its cache shrinks too. | cut |  |
| 15 | The risk is that something needed is cut. | risk |  |
| | **5. An answer from before** | | 1326 to 1348 |
| 16 | Semantic caching turns a question into a vector, and compares it with earlier ones. If one is close enough, its saved answer is returned, and the model does not run. | opens with the picture `le-semantic`, vector |  |
| 17 | *Guess:* Flights to Paris, and flights from Paris. Would their vectors be close? | paris |  |
| 18 | Very close. And they need different answers. Prefix caching has no such risk, because it needs identical tokens. | wrong |  |
| | **6. Caches that wait, and many adapters** | | 1326 to 1358 |
| 19 | Someone who is reading an answer is not using their cache. It can be moved to the machine's ordinary memory, and back when they write again. | opens with the picture `le-wait`, away |  |
| 20 | Bringing back 1.2 gigabytes takes 38 milliseconds. Computing it again takes 330. | back |  |
| 21 | And twelve customers with their own fine-tuned models can share one base model, each with a small adapter: 8.8 gigabytes, and not 96. | base |  |
| 22 | *Say aloud:* What is the difference between structured and unstructured pruning? *Answer:* Structured pruning removes whole layers or heads, so the matrices are smaller. Unstructured pruning sets single weights to zero, and saves nothing unless the format and the chip can skip them. | recap |  |
| 23 | *What this leaves open:* There are many ways now. How do you know in advance what a machine will manage? | open |  |
| 24 | *Math:* To see these numbers together, press Show the math. | door: stack |  |
| | **7. Apply them yourself** | | 1326 to 1358 |
| 25 | *Math:* The math of this story is under Show the math. | opens with the picture `le-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
The sentence shown under prompt compression is written for the picture and is not spoken.
