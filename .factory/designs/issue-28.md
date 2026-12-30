# Script: One request, two phases (#28)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch07_inference.md, section 1 "The two phases". The last column gives the lines in that file.
Story: `#two-phases`, in "Inference", the first one.

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Training is done once** | | 66 to 71 |
| 1 | Training is done once. Inference happens for every request, for as long as the model is used. | opens with the picture `ph-once`, train |  |
| 2 | Here is one request. The prompt is: The capital of France is. That is five tokens. | ask |  |
| 3 | The answer comes in two phases, and they look nothing alike. | two |  |
| | **2. Prefill** | | 95 to 104 |
| 4 | The first phase is called prefill. Every prompt token is already known, so the model takes them all at once, in parallel, exactly as in training. | opens with the picture `ph-prefill`, all |  |
| 5 | Two things come out. One is the keys and values of every prompt token, in every layer. They are kept. | keep |  |
| 6 | *Guess:* Where does the first token of the answer come from? | first |  |
| 7 | From prefill. The scores at the last position are there already, and sampling from them gives the first token: Paris. | out |  |
| | **3. Decode** | | 106 to 127 |
| 8 | The second phase is called decode. Each step takes in only the newest token. | opens with the picture `ph-decode`, one |  |
| 9 | That token attends to the saved keys and values of everything before it, and saves its own. | look |  |
| 10 | Out comes the full stop. The next step takes that in, and gives the third token: the end-of-turn token. | stop |  |
| 11 | So three answer tokens took one prefill pass and two decode steps. | count |  |
| 12 | *Math:* To see the count for any answer, press Show the math. | door: passes |  |
| | **4. The whole path of a request** | | 128 to 139 |
| 13 | A request does more than that on its way in and out. The messages are written into the chat template, and the text becomes ids. | opens with the picture `ph-path`, template |  |
| 14 | Then the request waits in a queue. On a busy system this is often most of the wait for the first token. | queue |  |
| 15 | Then come prefill and the decode steps. | passes |  |
| 16 | Each new token is turned back into text, and sent as it is produced. | stream |  |
| 17 | At the end, the saved keys and values are freed, or kept for the next turn of the conversation. | freed |  |
| | **5. What ends an answer** | | 140 to 146 |
| 18 | Usually the model writes the end-of-turn token. It decided that it was finished. | opens with the picture `ph-ends`, turn |  |
| 19 | Or the answer reaches the length limit, and is cut off in the middle of a sentence. | limit |  |
| 20 | Or a stop string appears, a text that the caller has named. | string |  |
| 21 | Or the prompt and the answer together have reached the most that the model can read. | context |  |
| 22 | *Say aloud:* Why does an answer of three tokens need only two decode steps? *Answer:* The first token comes out of the prefill pass. Only the other two need a step of their own. | recap |  |
| 23 | *What this leaves open:* Both phases do the same arithmetic for each token. Why do they run into different limits? | open |  |
| | **6. Step through a request yourself** | | 95 to 146 |
| 24 | *Math:* The math of this story is under Show the math. | opens with the picture `ph-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
The picture draws six bars for the layers, and a short prompt of five tokens. The chapter's own example, "The capital of France is", is used.
