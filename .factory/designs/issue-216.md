# Script: Four programs and one training step (#216)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch05b_rl_environments.md, section 4 "Using one in training". The last column gives the lines in that file.
Story: `#four-programs`, after "Test it before any GPU".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Four programs** | | 539 to 561 |
| 1 | Training with a checker was one program. With an environment there are four kinds, running at the same time. | opens with the picture `stp-programs`, one |  |
| 2 | The trainer holds the policy, computes the loss, and updates the weights. It needs a GPU. | trainer |  |
| 3 | The rollout server has a copy of the policy on a GPU of its own. It answers one kind of request: here is a conversation so far, write the next turn. | server |  |
| 4 | An environment worker runs one episode. It keeps the state, runs the tools, and enforces the limits. Many run side by side, on CPUs, with no model inside. | worker |  |
| 5 | And the graders score the finished episodes. | grader |  |
| | **2. Why the server is separate** | | 548 to 561 |
| 6 | Writing an episode is inference: thousands of tokens, one at a time. An inference engine does this several times faster than the training code can. | opens with the picture `stp-server`, why |  |
| 7 | The price is that there are two copies of the policy. So after every update, the new weights must be pushed to the server. | price |  |
| 8 | *Guess:* That push fails, and nobody notices. What happens? | stale |  |
| 9 | The server keeps writing with old weights. And the trainer learns from episodes its own policy would no longer produce. | old |  |
| | **3. One step, in order** | | 563 to 591 |
| 10 | Push the weights. Then draw tasks, and start a group for each: say 8 episodes of the same task. | opens with the picture `stp-order`, push |  |
| 11 | A worker sends the conversation so far, gets the next turn back, runs the tool, and appends the result. This repeats for every turn. | loop |  |
| 12 | With every token the server sends back the probability that the policy gave it. The worker saves both. | save |  |
| 13 | The grader scores each episode. The trainer computes the advantages inside each group, and updates the policy. | score |  |
| 14 | Then the episodes are thrown away, and the step starts again. | away |  |
| | **4. Where the three policies are** | | 580 to 591 |
| 15 | The current policy is in the trainer. | opens with the picture `stp-three`, now |  |
| 16 | The old policy is not a model here. It is the saved probabilities, stored beside the tokens of each episode. | saved |  |
| 17 | The reference is in the trainer too. With LoRA it is the same model, with the adapter switched off. | ref |  |
| 18 | *Say aloud:* What crosses between the programs, and what never does? *Answer:* Weights, text and numbers cross. A gradient never does. | recap |  |
| 19 | *What this leaves open:* An episode gets one reward, at its end. How does that reach a turn at the start? | open |  |
| | **5. Cut a connection yourself** | | 539 to 591 |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: the names of the inference engines and the training libraries, which are examples and not the idea.
The saved probabilities in the pictures are made up to show what is stored.
