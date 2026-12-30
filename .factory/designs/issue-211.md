# Script: The world of an episode: start, tools and limits (#211)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch05b_rl_environments.md, section 2 "Designing one". The last column gives the lines in that file.
Story: `#limits`, after "Should this be reinforcement learning at all, and which tasks".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. The same start for everyone** | | 261 to 268 |
| 1 | Every episode of a task begins from the same state. Otherwise the rewards in a group differ for reasons that are not the policy's doing. | opens with the picture `wld-start`, same |  |
| 2 | So reset completely: a fresh note store, with nothing left over from the last episode. | reset |  |
| 3 | Fix the randomness too. And if a tool calls a live website, record its answers once, and replay them. | seed |  |
| | **2. The tools** | | 269 to 277 |
| 4 | Give it few tools, each with one clear job. Five well-described tools beat twenty that overlap. | opens with the picture `wld-tools`, few |  |
| 5 | A malformed tool call comes back as an observation: unknown argument. The policy can read that, and correct it. | error |  |
| 6 | *Guess:* The note says: peanut allergy. The policy searches for: nuts. The search matches only exact words. Can training fix this? | find |  |
| 7 | No. No amount of training changes the search. The tool has to make the right thing possible. | no |  |
| | **3. What the policy is shown** | | 278 to 285 |
| 8 | Do not leak the answer. A list of files must not include the hidden tests. | opens with the picture `wld-shown`, leak |  |
| 9 | Bound the size. A result of 50,000 tokens would fill the context. Cut it, and say that it was cut. | cut |  |
| 10 | And keep the format stable, because the policy learns to read it. | keep |  |
| | **4. Four limits** | | 286 to 299 |
| 11 | Four limits are needed: turns in an episode, tokens in a turn, tokens in an episode, and time on the clock. | opens with the picture `wld-limits`, four |  |
| 12 | Say an episode may have 96 turns, of 2,048 tokens each. Then every turn is inside its limit, and the episode can still reach 196,608 tokens. | inside |  |
| 13 | So the tokens of an episode need a limit of their own: here 8,192. It is the one most often left out. | forgot |  |
| 14 | *Math:* To see the count, press Show the math. | door: longest |  |
| 15 | *Say aloud:* Which limit is most often left out, and what does it stop? *Answer:* The tokens of an episode. It stops many long turns that are each within their own limit. | recap |  |
| 16 | *What this leaves open:* The episode has ended. What was it worth? | open |  |
| | **5. Set the limits yourself** | | 286 to 299 |
| 17 | *Math:* The math of this story is under Show the math. | opens with the picture `wld-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: that a tool call must be written in the format the model was trained on, which the last story tells as a symptom, and what a cut-off episode is worth.
The seed 7, the file list and the smaller limits of the last topic are drawn to show the idea.
