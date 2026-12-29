# Script: Opening scene 3, where the inclinations come from (#20)

The maintainer gave the go on 2026-12-29, with no changes to the lines. The scene is drawn and recorded as written here.
The last column gives the chapter file and the line in it: `ch03` is `ch03_pretraining.md`, `ch04` is `ch04_post_training.md`, `ch05` is `ch05_rl_alignment.md`, `ch07` is `ch07_inference.md`.
"Yours" marks your own framing. "Joined" means that the words between the chapter's own phrases are mine. "Mine" means that the whole line is my wording.

Story: `#opening`, straight after scene 2, which ends on "Where do these probabilities come from?"

**The strip.** From topic 2 on, a strip of four stages runs along the top of every picture: reading, carrying out tasks, feedback, deployed. A stage lights up when the story reaches it, and stays lit. It is drawn on its own, so that the home page (#23) can use it.

## What is said, and what moves

### 1. Shaped by what we read
Opens on: a person, with the three bars of scene 2 (mutex, lock, thread) in a thought bubble above them.

| # | Spoken line | What moves | Source |
|---|---|---|---|
| 1 | Start with people. How we communicate is shaped by what we read, what we hear and what we interact with. | A book, a sound wave and a second person drift in, each as it is named. | yours |
| 2 | To keep it simple, say that books are the only source. | The sound wave and the second person fade. More books arrive and stack up beside the person. | yours |

### 2. Trained by reading
Opens on: the strip with its first stage lit. Under it stands the model, with the stack of books beside it.

| # | Spoken line | What moves | Source |
|---|---|---|---|
| 3 | A model's reading is called pretraining. It gets a very large pile of text and one repeated operation: predict the next token, measure how wrong you were, adjust. | Pages stream into the model. On "predict" a line of text stops with its last token covered, and the model puts up a guess. On "measure" the cover lifts. On "adjust" the model's lights change. | ch03 13, joined |
| 4 | Nobody labels the data. The text is its own supervision: at every position the right answer is the token that actually came next. | The cover slides along the line, one token at a time, and each uncovered token gets a tick. | ch03 50 |
| 5 | To get good at this, the model has to learn spelling, grammar, facts, arithmetic and how arguments are built, because all of those help predict what comes next. | Each word appears beside the model as it is said. | ch03 50, joined |
| 6 | So the probabilities come from the text it has read. | The three bars of scene 2 grow out of the model. | mine; answers scene 2 |

### 3. The wrong job
Opens on: the first stage lit, and "What is the capital of France?" on its way to the model that has only read.

| # | Spoken line | What moves | Source |
|---|---|---|---|
| 7 | *Guess:* This model has only read. Give it "What is the capital of France?" What may it write next? (the answer / another question / either one) | The question enters the model. The story goes on after a few seconds, picked or not. | ch04 38, joined |
| 8 | It may answer. It may equally continue with "What is the capital of Germany? What is the capital of Spain?", because on the web a question is very often followed by more questions. | "Paris." appears and steps aside. Then the two questions write themselves under the first, and the three become one list on a web page. "Paris." fades. | ch04 38 |
| 9 | It is doing its job perfectly. Its job is the wrong one. | A tick on "what comes next?". Then a person waiting for a reply gets the list of questions. | ch04 38 |
| 10 | GPT-2 small is a model like this. It was only pretrained. | The model gets its name plate, "GPT-2 small". | ch04 153, joined |

### 4. Trained further, to carry out tasks
Opens on: the second stage lighting up, and the same model under it.

| # | Spoken line | What moves | Source |
|---|---|---|---|
| 11 | Everything done to a pretrained model to change what job it does is called post-training. | A bracket labelled "post-training" closes over the second and third stages. | ch04 40, joined |
| 12 | First, show it what answering looks like, many times, and train it to do the same. | Cards fly into the model. The front one reads "Capital of France?" and "Paris." | ch04 60, 75, 76, joined |
| 13 | Each card is a demonstration: it shows the behaviour without explaining it. | The front card grows, and the reply on it is outlined. | ch04 71 |
| 14 | Ask again, and now it answers. | "What is the capital of France?" goes in. "Paris." comes out, and nothing follows it. | joined from ch04 38, 76 |

### 5. Feedback, to tell good from bad
Opens on: the third stage lighting up, and two answers to "Explain what a mutex is." side by side.

| # | Spoken line | What moves | Source |
|---|---|---|---|
| 15 | Its answers are now as good as its demonstrations, and no better. Nothing so far has told it that one answer is better than another. | The two answers write themselves, labelled A and B. A: "A mutex is a lock that lets only one thread at a time into a section of code." B: "A mutex is a kind of variable used in programs." | ch05 42, 153, 154, joined |
| 16 | A person shown the two answers can say which is better in a few seconds. | A person looks at both and picks A. | ch05 44, 155 |
| 17 | With many judgements like this, the model is trained again, so that better answers become more likely and worse ones less likely. | Many picks flow into the model. The bar beside A grows and the bar beside B shrinks. | ch05 44, 555, joined |

### 6. Deployed
Opens on: the fourth stage lighting up, and the chat window of scene 1 under it.

| # | Spoken line | What moves | Source |
|---|---|---|---|
| 18 | Then it is deployed. You type a message, and each new token is sent to you as it is produced. | "Capital of France?" is typed and sent, and "Paris." streams back, as in scene 1. | ch07 137, joined; "deployed" is yours |
| 19 | Trained by reading, trained further to carry out tasks, given feedback to tell good from bad, then deployed. | The picture draws back until the strip fills it. Each stage plays its own small moment as it is named. | yours |

### 7. From reading to learning
Opens on: an open book on one side, and a machine that shows only numbers on the other.

| # | Spoken line | What moves | Source |
|---|---|---|---|
| 20 | *Say aloud:* A model that has only read may answer a question with more questions. Why? | A pause to answer. | mine, on ch04 38 |
| 21 | *Answer:* On the web, a question is very often followed by more questions. It is doing its job perfectly. Its job is the wrong one. | The list of questions from topic 3 comes back for a moment. | ch04 38 |
| 22 | *What this leaves open:* Books are static text, and a computer can only compute. How does reading become learning? | The page slides towards the machine and stops at its edge. Leads to scene 4. | yours |

## Behind the math door

Nothing. This scene uses no formula. The probability formula is behind scene 2's door.

## Every number

The only number spoken is a count of answers. No spoken line holds a measured number.

| Number | Where it is used | Source |
|---|---|---|
| "two", the two answers | 16 | ch05 44 |
| "one", as in "one repeated operation" | 3 | ch03 13 |
| 0.20, 0.50, 0.30, the heights of the three bars; no number is shown | 1, 6 | scene 2, from chapter 5, section 2.2 |
| Four stages; no number is spoken | the strip | yours, in #20 |

The bars in line 17 carry no numbers, because the chapter gives none for these two answers.

## Files it will touch

`scripts/opening-3-where-the-inclinations-come-from.js`, `pictures/opening-3.js`, the recordings in `voice/`, the opening's card and the script tags in `index.html`, and the table of samples in `README.md`.
`engine.js` and `pictures/film.js` stay as they are.
