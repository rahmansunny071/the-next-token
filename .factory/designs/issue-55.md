# Script: The learning rate (#55)

Marked up by the maintainer on PR #71 and built from there.
The source for every line is `ch00_preliminaries.md`, section 4 "Gradient descent and the learning rate". The one exception is GPT-2 small's size, from chapter 2. The last column gives the line in that file.
"Joined" means that the words between the chapter's own phrases are mine.

Story: `#learning`, the first story of "How anything learns". It starts where the opening stops: each weight takes a small step in the direction that lowers the loss.

## What is said, and what moves

### 1. The loss as a landscape
Opens on: hills and valleys, with a ball standing high on a slope.

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| 1 | Imagine the loss as a landscape. The weights are the coordinates, and the height is the loss. We stand at the current weights and want to go down. | The height is labelled "loss" as it is said. The ball drops into place on "stand". | 187 |
| 2 | We cannot see the landscape, since evaluating the loss everywhere is impossible. But we can feel the slope where we stand. | Fog covers everything except the ground under the ball. A short tilted line appears under it on "slope". | 187 |

### 2. Which way is down
Opens on: one weight as a dot on a curve, with the weight along the bottom and the loss as height.

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| 3 | For one weight, the slope is how much the loss changes for a small change in the weight. If it is positive, increasing the weight raises the loss, so the weight should decrease. | The dot is nudged right and the loss rises. On "decrease" an arrow points left. | 189 |
| 4 | If it is negative, the weight should increase. Either way, move against the slope. | The dot moves to the other side of the curve. On "increase" the arrow points right. | 189 |
| 5 | Collect the slope for every weight into one list and you have the gradient. Gradient descent takes a step the opposite way, measures the slope again at the new position, and repeats. | Many small slopes line up in one list. Then the dot steps, a new slope line appears, and it steps again. | 191, 197 |

### 3. How big a step
Opens on: the bowl, with its bottom at 0 and the weight at 1.

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| 6 | The gradient says which way to go. It says nothing reliable about how far, because the slope is only measured at one point and the landscape curves. | A straight line along the slope leaves the curve of the bowl. | 201 |
| 7 | How far is set by the learning rate. Each step is the slope multiplied by the learning rate. | A dial marked "learning rate" appears. The step arrow grows and shrinks as the dial turns. | 194, 201, joined |
| 8 | GPT-2 small has about 124 million weights, and every one of them takes steps like this. The simplest landscape shows everything with just one: a bowl with its bottom at 0. The weight starts at 1. | Many small bowls, each with a weight stepping. They fade, and one bowl is left with its weight at 1. | 203, 209; `ch02_transformer.md` 1884, joined |

### 4. Too small, and nearly the best
Opens on: the bowl with the dial at 0.1.

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| 9 | At a learning rate of 0.1, the weight goes to 0.80, then 0.64, then 0.51, 0.41 and 0.33. A slow, steady approach. | One step for each number as it is said. A trail of dots stays behind. | 213 |
| 10 | At 0.45, the first step lands on 0.10, the next on 0.01, and the next on 0.001. That is fast, and nearly the best choice. | The dial turns to 0.45 and the weight starts again at 1. | 214 |

### 5. Too large
Opens on: the bowl with the dial at 0.45, about to turn.

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| 11 | *Guess:* Now the learning rate is doubled, to 0.9. The first step lands... (at the bottom / on the far side of the bowl) | The dial turns to 0.9. The story goes on after a few seconds, picked or not. | 214, 215, joined |
| 12 | It lands on the far side, at minus 0.80. Then 0.64, minus 0.51, 0.41 and minus 0.33. It overshoots each time, and still converges: it gets closer to the bottom. | The weight crosses the bowl with each number, a little lower each time. | 215, joined |
| 13 | At 1.1, the weight goes to minus 1.20, then 1.44, minus 1.73, 2.07 and minus 2.49. It overshoots by more each time. It diverges. | The weight climbs higher on each side until it leaves the picture. | 216 |
| 14 | Too small wastes steps. Too large jumps across the bowl and lands higher on the far side than where it started. | The bowls at 0.1 and 1.1 side by side. | 220 |

### 6. A steeper bowl
Opens on: a wide bowl and a steep bowl, with the same learning rate on both.

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| 15 | The boundary depends on how sharply the bowl curves. A steeper bowl diverges at a smaller learning rate. | Both weights step together. The one in the wide bowl settles and the one in the steep bowl climbs out. | 220 |
| 16 | A real loss curves differently in different directions, and the steepest direction sets the limit for all of them. | The two bowls turn into one landscape, steep across and nearly flat along. | 220 |

### 7. The number you choose
Opens on: the dial alone, with a person's hand on it.

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| 17 | The learning rate is not learned. It is a hyperparameter, chosen by the person training the model, and it is the one that matters most. | The weights move by themselves and the dial does not. The hand turns the dial. | 222 |
| 18 | *Say aloud:* What does a learning rate of 0.9 look like on the bowl, and what does 1.1 look like? | A pause to answer. | 445 (Check yourself, question 7) |
| 19 | *Answer:* At 0.9 the weight overshoots each time and still converges. At 1.1 it overshoots by more each time and diverges. | Both walks play again, side by side. | 215, 216 |
| 20 | *What this leaves open:* This was one weight in a bowl. What is a weight part of? | The dot becomes one of many. Leads to the next story, #56. | mine |

### 8. Try the learning rate
Opens on: the bowl with a dial you can turn, from 0.05 to 1.2 as on the lab's story page. No voice.

## Behind the math door

- **The formula:** the update `w ← w − η × slope`, then for the bowl, loss `w²`, slope `2w`, `w ← (1 − 2η) w`, with the chapter's table of factors 0.8, 0.1, −0.8 and −1.2. (lines 194 to 216)
- **The derivation:** for a bowl `c × w²` the factor is `1 − 2cη`, so a larger `c` diverges at a smaller learning rate. (line 220)

## Every number

| Number | Where it is used | Chapter line |
|---|---|---|
| 0 and 1, the bottom of the bowl and the start | 8 | 203, 209 |
| about 124 million, the size of GPT-2 small | 8 | `ch02_transformer.md`, section 10, line 1884 |
| 0.1: 0.80, 0.64, 0.51, 0.41, 0.33 | 9 | 213 |
| 0.45: 0.10, 0.01, 0.001 | 10 | 214 |
| 0.9: −0.80, 0.64, −0.51, 0.41, −0.33 | 11, 12 | 215 |
| 1.1: −1.20, 1.44, −1.73, 2.07, −2.49 | 13 | 216 |
| "doubled": 0.9 = 2 × 0.45 | 11 | computed from 214 and 215 |
| 0.05 to 1.2, the range of the dial | topic 8 | `story/index.html` in the lab, not the chapter |

The two bowls of topic 6 carry no numbers, because the chapter gives none.

## Files it will touch

`scripts/learning-1-the-learning-rate.js`, `pictures/learning.js`, the recordings in `voice/`, one card in `index.html`, and the table of samples in `README.md`. In `engine.js`, the end of a story now scrolls like a picture, so that a dial at the end stays in view.
