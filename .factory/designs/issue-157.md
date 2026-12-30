# Script: A real run, from the data to the score (#157)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch04_post_training.md, section 3 "Parameter-efficient tuning: LoRA". The last column gives the lines in that file.
Story: `#real-run`, after "Merging an adapter".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. The job** | | 1185 to 1190 |
| 1 | Here is one real run. There is no matching run on GPT-2 small, so this one is on Qwen3-4B, a model of 4 billion weights that already answers like an assistant. | opens with the picture `real-job`, model |  |
| 2 | It had to learn to use memory tools inside a conversation: store a fact about the user, search for it later, and forget it on request. | tools |  |
| 3 | Its score on the task was 30.7. | score |  |
| | **2. Why LoRA was chosen** | | 1191 to 1241 |
| 4 | Training all the weights needs 64 gigabytes, before the kept activations. | opens with the picture `real-memory`, all |  |
| 5 | LoRA at rank 64, on every matrix, needs about 10. Rank 64 is the top of the usual range, because this was a new skill. | lora |  |
| 6 | Nobody ran the full version, so whether LoRA cost any score is not known. | open2 |  |
| 7 | *Math:* To count the adapter, press Show the math. | door: memory |  |
| | **3. A teacher writes the data** | | 1243 to 1251 |
| 8 | A much larger model, the teacher, played the task in episodes. One episode is many sessions with the same user. | opens with the picture `real-teacher`, play |  |
| 9 | A check kept only the episodes with every checked answer right, and nothing private given away. The first attempt kept 96 of 1,000. | keep |  |
| 10 | The teacher often failed to bring up a remembered constraint without being asked, such as an allergy when suggesting a dish. | short |  |
| 11 | So one extra line in its prompt told it to search memory for constraints. On a trial, its success went from 5 percent to 60. | hint |  |
| 12 | Then the line was removed from the saved conversations. The student learns to behave well from a prompt that never asked for it. | remove |  |
| 13 | *Math:* To see the shares, press Show the math. | door: kept |  |
| | **4. The audit** | | 1252 to 1262 |
| 14 | *Guess:* The kept conversations had a perfect score. Were they good data? | opens with the picture `real-audit`, guess |  |
| 15 | An audit found conversations that end on a tool's result with no closing reply, answers cut off, tool calls with nothing in them, and one reply that appeared 152 times. | faults |  |
| 16 | The score did not look at how a conversation ends, or whether a reply had been seen before. A filter on the score is not a filter on quality. | why |  |
| 17 | The faulty rows were dropped, and repeats were capped at 3 copies. 2,783 conversations became 2,332, and the model was trained again from the start. | clean |  |
| 18 | *Math:* To see every fault and its count, press Show the math. | door: audit |  |
| | **5. The run** | | 1264 to 1284 |
| 19 | Packing put about five conversations into one row. Each update used 16 rows, and the run made two passes over the data. | opens with the picture `real-run`, rows |  |
| 20 | That is about 60 updates. The first 16 were the warm-up. | steps |  |
| 21 | It took 529 seconds on one accelerator, which is under nine minutes. | time |  |
| 22 | *Math:* For the settings and the step count, press Show the math. | door: run |  |
| | **6. What it gave, and what it cost** | | 1286 to 1313 |
| 23 | The score on the task rose from 30.7 to 52.9. | opens with the picture `real-result`, gain |  |
| 24 | But a general score for following instructions fell from 82.3 to 79.5. There was no general data in the mix. | price |  |
| 25 | Freezing the weights did not prevent this forgetting. It keeps the original model recoverable. It does not keep the behaviour of the adapted model unchanged. | frozen |  |
| 26 | *Say aloud:* How could episodes with a perfect score contain faults? *Answer:* The score did not look at how a conversation ends, or at repeats. A filter on the score is not a filter on quality. | recap |  |
| 27 | *What this leaves open:* LoRA is one way to train something small. What are the others? | open |  |
| 28 | *Math:* To compare the two datasets, press Show the math. | door: result |  |
| | **7. Audit the rows yourself** | | 1252 to 1262 |
| 29 | *Math:* All the math of this story is under Show the math. | opens with the picture `real-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: the option of QLoRA that was weighed and turned down, the size of a checkpoint, and the reinforcement-learning stage that followed (lane #7 comes to it). The rows of the last topic are drawn after the audit's four faults; they are not rows of the real dataset, which the chapter does not show.
