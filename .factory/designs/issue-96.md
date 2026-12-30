# Script: What makes the scores good (#96)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch03_pretraining.md, "The question" and 1 "The objective". The last column gives the lines in that file.
Story: `#objective`, the first story of "Pretraining".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. The text is its own supervision** | | 46 to 52 |
| 1 | The transformer returns a score for each possible next token. With random weights, those scores are noise. | opens with the picture `own-supervision`, noise |  |
| 2 | Something has to make them good. Nobody labels the data for that. At every position, the right answer is the token that actually came next. | text, answer |  |
| 3 | To get good at this one game, a model has to learn spelling, grammar, facts, arithmetic and how arguments are built. All of them help to predict what comes next. | learns |  |
| | **2. The loss over a text** | | 74 to 92 |
| 4 | At each position, look up the probability the model gave to the token that really came next. Here it gave 0.5, then 0.1, then 0.9. | opens with the picture `loss-average`, given |  |
| 5 | Each probability becomes a loss: 0.69, 2.30 and 0.11. The loss of the whole text is their average, 1.03. | losses, average |  |
| 6 | The one bad prediction contributes more than twice as much as the other two together. | dominates |  |
| 7 | *Math:* To see the average as a formula, press Show the math. | door: nll, door: threelosses |  |
| | **3. A model that knows nothing** | | 94 to 96 |
| 8 | Before any training, the model knows nothing. It spreads probability evenly over the 50,257 tokens of GPT-2 small's vocabulary. | opens with the picture `knows-nothing`, even |  |
| 9 | *Guess:* What is its loss? |  |  |
| 10 | The loss is 10.82. It is the logarithm of the size of the vocabulary. | first |  |
| 11 | Check this number first, in any training run. If a run starts far from it, something is broken before learning has started. | check |  |
| 12 | *Math:* To see where 10.82 comes from, press Show the math. | door: firstloss |  |
| | **4. The honest answer wins** | | 97, 98 |
| 13 | Suppose that after some context, the next token really is "yes" 70% of the time, and "no" 30% of the time. | opens with the picture `honest`, facts |  |
| 14 | *Guess:* Which model gets the lowest loss? |  |  |
| 15 | A model that exaggerates to 0.9 scores 0.76. One that hedges at 0.5 scores 0.69. The honest 0.7 scores 0.61, and no other number beats it. | exaggerate, hedge, honest |  |
| 16 | So the loss is lowest at the true distribution of the data. That is what we mean by a model of language. | language |  |
| 17 | *Math:* To see how these losses are made, press Show the math. | door: honest |  |
| | **5. A push for every score** | | 100 to 124 |
| 18 | Take three tokens with scores 2, 1 and 0. The softmax gives them the probabilities 0.665, 0.245 and 0.090. The first token is the right one. | opens with the picture `pushes`, scores, probs |  |
| 19 | It should have had 1. So its score is pushed up, by the 0.335 that is missing. | up |  |
| 20 | The other two wrongly held some of the probability. Their scores are pushed down, by 0.245 and by 0.090. | down |  |
| 21 | The worse the prediction, the larger the push. If the right token already had 0.99, its push would be only 0.01. | smaller |  |
| 22 | *Math:* To see why the pushes are so simple, press Show the math. | door: gradient |  |
| | **6. A number too big to store** | | 126 to 169 |
| 23 | A computer cannot evaluate this loss as it is written. Scores near 100 are normal, and the softmax turns them into numbers too big to store. The computer stores infinity, and everything after it is useless. | opens with the picture `overflow`, big, infinity |  |
| 24 | Think of the height difference between two mountain peaks. You could measure each from the centre of the Earth. Or you could stand on one peak and measure from there. | peaks |  |
| 25 | So subtract the largest score from every score first. 100, 99 and 98 become 0, minus 1 and minus 2. Only the gaps decide the probabilities, so the answer is the same. | shift |  |
| 26 | The rule in code: hand the loss function the scores, never probabilities you computed yourself. | rule |  |
| 27 | *Math:* To see that the trick is exact, press Show the math. | door: logsumexp |  |
| | **7. One pass, a prediction at every position** | | 171 to 193 |
| 28 | Take the text "The cat sat on the mat". It gives five training examples, because every position predicts the token after it. | opens with the picture `teacher-forcing`, rows |  |
| 29 | Each prediction is made from the true tokens before it, and not from the model's own guesses. Even if the model would have guessed "dog" after "The", the next position is still shown the true "cat". This is called teacher forcing. | true, dog |  |
| 30 | The causal mask stops each position from looking at anything after it. So all five predictions come out of one pass, and none has seen its answer. | mask |  |
| 31 | A batch of 32 sequences of 2,048 tokens gives about 65,000 training examples in a single pass. | batch |  |
| 32 | *Math:* To see that count, press Show the math. | door: examples |  |
| 33 | *Say aloud:* What should the first loss of GPT-2 small be, and why? *Answer:* 10.82. A model that knows nothing gives every token the same probability, and the loss of that is the logarithm of the size of the vocabulary. | recap |  |
| 34 | *What this leaves open:* A loss of 2.3 means little to the ear. How can it be said so that it means something? | ear |  |
| | **8. Push the scores yourself** | | computed in the page |
| 35 | *Math:* All the math of this story is under Show the math. | opens with the picture `push-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
The losses, the curve of the honest answer and the pushes are computed. The noise of the untrained model and the bars of its vocabulary are drawn for the eye.
Left out: the example "the cat sat" as a product, which opening scene 2 already tells; padded positions and the target -100, which chapter 4 uses again; perplexity and bits per byte, which are the next story.
