# Script: Several questions at once (#64)

Built from this script on the maintainer's word to go with the recommended choices.
Source: `ch02_transformer.md`, section 4 "Many heads"; GPT-2 small's numbers from section 10. The last column gives the line in that file. "Joined" means that the words between the chapter's own phrases are mine.
Story: `#heads`, the third story of "The transformer".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. One set of weights, one answer** | | |
| 1 | One attention gives a position one set of weights, and so one average of the values. That is a single answer to a single question. | Every word reaches "it", and one strip comes out. | 482, 483 |
| 2 | But "it" in this sentence needs two things. It needs to know what it refers to, "animal", and what is being said about it, "tired". | Two paths, in two colours. | 485 to 487 |
| | **2. What one head does badly** | | |
| 3 | One softmax must share. The weights sum to 1, so looking at both words gives each about half. The result is a blur, in which neither is cleanly available. | Two strips mix into one. | 492 to 494 |
| 4 | And one value matrix must serve every purpose. From "animal" you want which thing it is. From "tired" you want what state it is in. One head takes both in the same way. | One matrix serves both words. | 495 to 500 |
| | **3. Heads, side by side** | | |
| 5 | So the layer runs several attentions side by side, called heads. Each head has its own queries and keys, so it can look somewhere different. It has its own values, so it can take something different. | Two heads with their own parts. | 502 to 504 |
| 6 | One head can put all its weight on "animal", while another puts all its weight on "tired". Nothing is averaged away. The results sit side by side. | One path for each head; the strips meet. | 504 to 506 |
| | **4. The width is divided** | | |
| 7 | The heads split the width of the model between them. In GPT-2 small a vector has 768 numbers, and there are 12 heads. Every head reads the whole vector, and makes its queries, keys and values 64 numbers long. | The whole vector reaches every head. | 543 to 559; 1832, 1833 |
| 8 | What the heads return is laid side by side, 768 numbers again. A last matrix mixes that into one vector. | | 561, 562; 587 |
| 9 | *Guess:* Do 12 heads need more weights than one head of the full width? | | 596 |
| 10 | They need the same. Many heads do not add weights, they share them out among separate questions. | One square, and the same square in 12 strips. | 619 to 623, 653, 654 |
| 11 | That has a price. Each question is asked with a smaller vector, and so with a cruder notion of what is relevant. | One strip stays lit. | 656 to 659 |
| | **5. What heads turn out to ask** | | |
| 12 | When trained models are examined, their heads ask very different questions. One always looks at the previous token. In another, a verb finds its object. In another, "it" finds "animal". | A small drawing for each kind. | 512 to 519 |
| 13 | One finds an earlier occurrence of the same context, and looks at what followed it. After "Harry Pot", it looks at "ter". | | 520 |
| 14 | One spreads its weight almost evenly, and gathers a rough summary of the topic. And one parks its weight on a token that carries little, because it has nothing to contribute here. | | 521, 522, 526 |
| | **6. Three cautions** | | |
| 15 | Nobody assigns these roles. All heads are built the same way, and start from random weights. What each one does emerges from training, and differs from one model to the next. | Squares of weights go from random to patterns. | 531 to 533 |
| 16 | Many heads are not clean. A head often does several things, or something with no tidy description. | The untidy ones swell. | 534, 535 |
| 17 | And heads are partly redundant. After training, a large share of them can be removed with little loss in quality. | Some fade. | 536 to 539 |
| 18 | *Say aloud:* Why several heads, and not one? | | 480 |
| 19 | *Answer:* One head has one set of weights, so it averages what it looks at into a blur. Several heads can look at different places, and take different things. | | 482 to 506 |
| 20 | *What this leaves open:* Every head compares what the tokens contain. Would it notice if the words changed places? | "dog bites man" turns round. Leads to #65. | 713 to 717 |
| | **7. Point the heads yourself.** No voice. Choose two words, for one head or for two. | | 492 to 506 |

Door: why the number of weights does not depend on the number of heads (596 to 654).
"It" looks ahead to "tired" in the chapter's own example, which the causal mask of the previous story would forbid. So the first picture says that this sentence is read whole, with no causal mask.
All patterns and strips are drawn for the eye; no trained model is measured.
