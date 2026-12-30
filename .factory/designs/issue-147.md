# Script: The examples to copy (#147)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch04_post_training.md, section 2 "Supervised fine-tuning". The last column gives the lines in that file.
Story: `#demonstrations`, after `#gaps`.

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Show it, many times** | | lines 58 to 79 |
| 1 | The simplest repair is to show the model what answering looks like, many times, and train it to do the same. That is supervised fine-tuning, SFT for short. | opens with the picture `demo-row`, row |  |
| 2 | One training example is a conversation and the reply we want. The reply is called a demonstration, because it shows the behaviour without explaining it. | reply |  |
| 3 | The model is the same, and so is the training step. The data is what changes first. | same |  |
| | **2. One question, or a conversation** | | lines 71 to 92 |
| 4 | A row with one user message and one reply is single-turn. A conversation with several exchanges is multi-turn. | opens with the picture `turns`, single, multi |  |
| 5 | This one holds three demonstrations. Every assistant turn is one, and everything before it is the context it was written in. |  |  |
| 6 | "And of Italy?" means nothing alone. The model has to look back at the first question. | alone |  |
| | **3. Why single-turn rows are not enough** | | lines 94 to 103 |
| 7 | *Guess:* A model is trained only on single-turn rows. What does it do with a follow-up? | opens with the picture `follow-up`, guess |  |
| 8 | It answers the first question well, and then treats each follow-up as a new conversation. | new |  |
| 9 | The loss can only teach what the rows reward. In a single-turn row there is nothing earlier to look at. | reward |  |
| | **4. What a dataset mixes** | | lines 105 to 113 |
| 10 | No one kind of row covers what an assistant is asked to do. So a dataset mixes single questions with whole conversations. | opens with the picture `mixture`, kinds |  |
| 11 | Some rows start with a system prompt, which gives standing instructions, and some do not. | system |  |
| 12 | Some rows call a tool. And in some, the right reply is to decline, or to ask what the user meant. | more |  |
| | **5. Who writes the replies?** | | lines 117 to 123 |
| 13 | People can write them. That is slow and expensive, and gives the best control over tone and correctness. | opens with the picture `writers`, people |  |
| 14 | Or a stronger model writes them. It is called the teacher, and the model being trained is the student. This is the most common source today. | teacher |  |
| 15 | Or an earlier version of the same model writes many candidate replies, and only the best are kept. | earlier |  |
| | **6. The check** | | lines 125 to 141 |
| 16 | When a model writes, not every candidate becomes a row. Each one is tested, and only those that pass are kept. This is called rejection sampling. | opens with the picture `the-check`, test |  |
| 17 | A program can run the code in a reply. A judge model can say whether the answer is polite and stays on the question. And a person reads a sample by hand. | who |  |
| 18 | All of this happens once, before training. During SFT the student writes nothing. It is shown the kept reply, and trained to predict it one token at a time. | before |  |
| | **7. A mistake is a target** | | lines 103, 147 |
| 19 | A few thousand conversations are enough for one narrow job. A general assistant takes up to the low millions. | opens with the picture `mistake`, many |  |
| 20 | Quality matters more than volume. SFT rewards reproducing each reply token for token, so a mistake in the data is not noise that averages out. It is a target. | target |  |
| 21 | *Say aloud:* Why does a model need multi-turn rows? *Answer:* Only there does a later reply depend on earlier turns. Without them, it treats each follow-up as a new conversation. | recap |  |
| 22 | *What this leaves open:* The model reads one sequence of tokens. How does it know who is speaking? | open |  |
| | **8. Be the check yourself** | | lines 58 to 147 |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: that the model has rarely seen a conversation that goes on after a poor turn, and how multi-turn rows are simulated. Both are one paragraph on producing rows, and the real run (#157) shows how one dataset was made.
In the last topic the wrong candidates "Rome." and "What about Italy?" are not lines of the chapter; they show the two faults the chapter names, a mistake and a follow-up treated as a new conversation.
