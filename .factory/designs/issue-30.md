# Script: Who gets a place in the batch? (#30)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch07_inference.md, section 5 "Batching". The last column gives the lines in that file.
Story: `#batching`, in "Inference", after "What does the person wait for?".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. One read, many tokens** | | 668 to 714 |
| 1 | A decode step for one request reads all the weights, to make one token. | opens with the picture `bt-why`, one |  |
| 2 | A decode step for 32 requests reads the weights once too, and makes 32 tokens. | many |  |
| 3 | For Qwen3-4B the step grows from 2.7 to 4.3 milliseconds, and the machine does 20 times the work. | gain |  |
| 4 | So each user's tokens come a little slower, and each token costs far less. | trade |  |
| 5 | *Math:* To see both models at both batch sizes, press Show the math. | door: both |  |
| | **2. Batching the prompts** | | 715 to 748 |
| 6 | *Guess:* 32 prompts of 1,024 tokens go through one prefill pass together. Does the machine do more work per second? | opens with the picture `bt-prompts`, pass |  |
| 7 | About the same. Prefill is limited by arithmetic, and 32 prompts have 32 times the arithmetic. | same |  |
| 8 | And every request in that batch waits 32 times longer for its first token. | wait |  |
| 9 | *Math:* To see the two times of prefill, press Show the math. | door: prefill |  |
| | **3. Waiting for the longest one** | | 749 to 756 |
| 10 | Now four requests share a batch. Three of them need 50 tokens, and one needs 2,000. | opens with the picture `bt-static`, fill |  |
| 11 | Static batching waits until all of them are finished. The three short ones are done early, and their places stay empty. | hold |  |
| 12 | Only 27% of the places ever made a token. | useful |  |
| 13 | *Math:* To see that share worked out, press Show the math. | door: slots |  |
| | **4. Let the next one in** | | 749 to 756 |
| 14 | Continuous batching decides again after every step. A request that is finished leaves. | opens with the picture `bt-continuous`, leave |  |
| 15 | A waiting request takes its place on the very next step, so the batch stays full. | join |  |
| 16 | Every serious serving system does this. | every |  |
| | **5. What the scheduler decides** | | 819 to 849 |
| 17 | So after every step the scheduler removes what is finished, and frees its cache. | opens with the picture `bt-loop`, remove |  |
| 18 | Then it counts the room. There is a limit for the number of requests, and one for the number of tokens in the cache. | room |  |
| 19 | It admits requests from the queue while there is room, and runs the step. | admit |  |
| 20 | The order of the queue matters. First come, first served is fair. The shortest prompt first lowers the average wait, and a long one may never start. | order |  |
| 21 | And when the queue is full, it is better to refuse a request at once than to let it wait for nothing. | reject |  |
| 22 | *Say aloud:* What does continuous batching fix that static batching does not? *Answer:* Places that stand empty until the longest answer is finished. A waiting request takes them on the next step. | recap |  |
| 23 | *What this leaves open:* A new request must be prefilled first. What happens to the people who are already reading? | open |  |
| | **6. Run the batch yourself** | | 666 to 849 |
| 24 | *Math:* The math of this story is under Show the math. | opens with the picture `bt-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
The 16 answer lengths in the last picture are made up for it, and its caption says so.
