# Script: Opening scene 5, learning becomes arithmetic (#22)

The script as built. The maintainer said to go ahead without a stop for markup.
"Joined" means that the words between the chapter's own phrases are the builder's. "Mine" means that the whole line is the builder's wording.
ch00, ch02 and ch03 are `ch00_preliminaries.md`, `ch02_transformer.md` and `ch03_pretraining.md`; the number after them is the line.

Story: `#opening`, straight after scene 4, which ends on "The text is numbers now, and the numbers in the table are random. So what is the learning?"

## What is said, and what moves

| Topic and what it opens on | Spoken line | What moves | Chapter |
|---|---|---|---|
| **A guess, and the right answer.** "the cat", a covered token, and the model | Give the model "the cat", and it has to predict the next token. | "the" and "cat" go into the model. | ch03 13, 70, joined |
| | It gives "sat" a probability of 0.1. | A bar from 0 to 1 fills to 0.1. | ch03 70 |
| | Nobody labels the data. The right answer is the token that actually came next, and here that is "sat". | The cover lifts from "sat". | ch03 50, joined |
| **How wrong, as a single number.** "how wrong?" over two empty axes | To improve, the model needs "how wrong" as a single number. That number is the loss, and smaller is better. | The question becomes the axis of the loss, and its curve is drawn. | ch00 157 |
| | If the right token gets a probability of 1, the loss is 0. At 0.1 it is 2.30. | A ball runs along the curve to each place. | ch00 177, ch03 89 |
| | *Guess:* What if the right token gets a probability of only 0.01? | | mine |
| | The loss grows to 4.6. Confident mistakes are punished hardest. | The ball climbs to 4.6. | ch00 177, ch03 96 |
| **What learning can change.** One weight as a dial, between its input and its output | The model computes with weights. A weight is a number that says how much an input counts, and in which direction. | The dial turns, and the output grows, shrinks and changes direction. | ch00 66, joined |
| | The weights start out random. GPT-2 small has 124 million numbers for learning to adjust. | Many dials turn to random places. | ch03 13, 44; ch00 66, joined |
| **A small step down.** A ball on the side of a bowl | Imagine the loss as a landscape. The weights say where you stand, and the height is the loss. | The height is marked. | ch00 187 |
| | You cannot see the landscape, but you can feel the slope where you stand. So move every weight a little against its slope. | The slope is drawn, then the ball steps. | ch00 187, 21 |
| | Then measure the slope again at the new position, and repeat. The loss goes down. | More steps, each one smaller. | ch00 197, 41 |
| | *Guess:* What if the step is too large? | | ch00 220, joined |
| | It jumps across the bowl and lands higher on the far side than where it started. | The ball jumps from side to side and climbs. | ch00 220 |
| **What the weights are arranged to do.** The sentence, one box for each word | Take "The cat sat on the mat because it was tired." The vector for "it" does not know what "it" refers to. | "it" lights up under a question mark. | ch02 307 to 309 |
| | With attention, each position collects what it needs from the others. Here "it" collects information from "cat". | Lines run from every word to "it", and "cat" travels along the thickest. | ch02 309 to 311 |
| | The feed-forward network then works on each position by itself. What it writes is new. | A small network opens under "it" and writes. | ch02 837, 838, 927 to 929 |
| | Attention brings the ingredients together, and the feed-forward network recognises what they add up to and writes down the consequence. | Each part grows for a moment. | ch02 824 |
| **Reading becomes learning.** A ring with predict, measure and adjust | Predict the next token, measure how wrong you were, adjust. | Each part lights as it is named. | ch03 13 |
| | Each time, the right token's score is pushed up, and every other score is pushed down. | The bar of "sat" grows and the others shrink. The other tokens have no names, and no bar has a number. | ch03 120 |
| | Run that step a million times on a trillion tokens, and reading has become learning. | A dot races around the ring. | ch03 52, joined |
| | *Say aloud:* What does learning from examples need? | | ch00 41 |
| | *Answer:* A function with adjustable numbers in it, a measure of how wrong it is, and a procedure for changing the numbers. | Each part appears beside its place in the ring. | ch00 41 |
| **Where to go from here.** The strip of four stages | *What this leaves open:* Reading, carrying out tasks, feedback, deployed. Each stage has stories of its own. Which one would you enter first? | Each stage opens like a door. | mine; the stages are the maintainer's |

## Behind the math door

- The loss: minus the logarithm of the probability of the right token (ch00 174, 177; ch03 89).
- The step: each weight moves against its slope, times the learning rate (ch00 194, 201).
- The bowl: the steps at a learning rate of 0.1 and of 1.1 (ch00 203 to 216).

## Every number

| Number | Where it is used | Chapter line |
|---|---|---|
| 0.1, the probability of "sat" | the guess | ch03 70 |
| 1 and 0 | the loss | ch00 177 |
| 0.1 and 2.30 | the loss | ch03 89 |
| 0.01 and 4.6 | the loss | ch00 177 |
| 124 million | the weights | ch03 44 |
| a million times, a trillion tokens | the ring | ch03 52 |
