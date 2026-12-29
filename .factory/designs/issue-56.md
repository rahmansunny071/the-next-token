# Script: A neuron, a layer, and why layers need a bend (#56)

For the maintainer to mark up line by line on the pull request. Nothing is drawn or recorded before that.
The source for every line is `ch00_preliminaries.md`, sections 1 "A neuron and a layer" and 2 "Activation functions", and its opening "The question" for the small network. GPT-2 small's numbers are from chapter 2. The last column gives the line in that file.
"Joined" means that the words between the chapter's own phrases are mine.

Story: `#learning`, the second scene. It starts from the question that the learning rate leaves open: what is a weight part of?

## What is said, and what moves

### 1. One neuron
Opens on: two inputs on the left, a circle on the right, and a line from each input to the circle.

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| 1 | A neuron takes several inputs, multiplies each by a number, and adds the results. | A dot leaves each input, passes its line and falls into the circle, which fills. | 60, joined |
| 2 | Those numbers are its weights: how much each input counts, and in which direction. One more number is added, the bias: what the output is when all the inputs are zero. | Each line gets its weight. On "bias" the inputs drop to zero and one bar is left in the circle. | 64, 66 |
| 3 | A positive weight says: more of this input pushes the output up. A negative one says the opposite, and a weight near zero says the input is ignored. | One input grows three times: the output rises, then falls, then stays where it is. The line is thick and orange, thick and blue, then almost gone. | 66 |
| 4 | Together, the weights and the bias are the neuron's parameters, the numbers learning will adjust. | The weights and the bias light up, and each gets the small bowl of the last story. | 66 |

### 2. A layer
Opens on: the one neuron, and a second one sliding in under it, joined to the same inputs.

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| 5 | One neuron computes one number. A layer is several neurons looking at the same inputs, each with its own weights. | The lines of the second neuron are drawn from the same two inputs. | 70 |
| 6 | Here is a network small enough to check by hand. The inputs are 1 and 2. The first neuron has weights 1 and 0.5, and a bias of 0. It computes 1 times 1, plus 0.5 times 2, which is 2. | Each product appears on its line as it is said, and 2 lands in the first circle. | 26, 48, 54, 82, joined |
| 7 | The second has weights minus 1 and 0.25, and also a bias of 0. It computes minus 1 times 1, plus 0.25 times 2, which is minus 0.5. | The same for the second circle. | 48, 82, joined |
| 8 | A network feeds the output of one layer into the next. The layers between input and output are called hidden layers, because the training examples say nothing about what their values should be. Their neurons are called hidden units. | An output neuron slides in on the right. On "hidden" a curtain passes over the middle layer. | 45, 90, joined |
| 9 | This one has 2 hidden units and 1 output. In GPT-2 small, one hidden layer has 3,072 units. | The two circles shrink into a tall column of dots. | 45; `ch02_transformer.md` 1831, joined |

### 3. Why layers need a bend
Opens on: the small network, whole, with every weight on its line.

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| 10 | Feed the first layer's output straight into the second. The two layers together compute 1.5 times the first input, plus 0.1, and nothing more. | The hidden layer folds away. One line is left from the first input, marked 1.5, and the line from the second input fades. | 96, 102 |
| 11 | *Guess:* Now stack a hundred layers, each fed straight into the next. They can represent... (much more than one layer can / exactly what one layer can) | A hundred thin layers slide in. The story goes on after a few seconds, picked or not. | 102, joined |
| 12 | Exactly what one can: a straight-line relationship between input and output. | The hundred fold into one, and a straight line is drawn. | 102 |
| 13 | To get more, something between the layers has to bend. An activation function is a simple non-linear function applied to each number of a layer's output separately. Now the layers no longer merge. | The straight line bends. A small curve slides in after each hidden unit, and the fold is tried again and stops. | 104, 110 |

### 4. Three ways to bend
Opens on: an empty graph, with the number going in along the bottom and the number coming out as height.

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| 14 | Sigmoid squashes any number into the range 0 to 1. It was the original choice because it looks like a neuron switching on. | The curve is drawn from left to right. | 114, 120 |
| 15 | Its slope is the problem. The largest it ever gets is 0.25, at 0. At 2 it is 0.105, and at 5 it is 0.007. | A dot rides the curve with the slope line of the last story under it. It goes flat as the numbers are said. | 120 |
| 16 | A unit whose input is large in either direction is saturated: its output barely moves when its input does. | The dot is pushed back and forth at the far end, and its height hardly changes. | 120 |
| 17 | Tanh is the same shape stretched to run from minus 1 to 1. Its largest slope is 1 and not 0.25. It still saturates: the slope at 2 is 0.07. | The sigmoid stretches into tanh. The dot goes from 0 to 2. | 122, 128 |
| 18 | ReLU passes positive numbers through and replaces negative ones with zero. For positive inputs the slope is exactly 1 however large the input, so there is no saturation. | The bent line is drawn, flat and then rising. The dot climbs with the same slope all the way. | 130, 136 |
| 19 | Its weakness is the other half. A unit whose input is negative has slope 0. | The dot slides to the left, onto the flat part, and its slope line lies flat. | 136 |
| 20 | Modern language models use smooth relatives of ReLU, which keep a small slope for negative inputs. | The corner turns round, and the slope line on the left lifts a little. | 144 |

### 5. The forward pass
Opens on: the small network with a ReLU curve after each hidden unit.

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| 21 | The small network uses ReLU. The first layer gave 2 and minus 0.5. ReLU passes the 2 through and replaces minus 0.5 with zero. | Both numbers enter their curves. 2 comes out as 2, and minus 0.5 comes out as 0 and its unit goes grey. | 146, 149, joined |
| 22 | The output neuron has weights 0.5 and minus 1, and a bias of 0.1. It computes 0.5 times 2, plus minus 1 times 0, plus 0.1, which is 1.1. | Each product appears on its line, and 1.1 lands in the output. | 50, 51, 150, joined |
| 23 | Computing the output from the input like this is the forward pass. | The whole run plays once more, left to right, without stopping. | 153 |
| 24 | *Say aloud:* What happens to two layers with nothing between them? | A pause to answer. | 441 (Check yourself, question 3), reworded |
| 25 | *Answer:* They are one layer. Something between them has to bend. | The two layers fold into one, then a curve slides in and they stay apart. | 102, 104 |
| 26 | *What this leaves open:* The network said 1.1 and the right answer was 2. Which way should each weight move? | 1.1 and 2 side by side, and every weight with a question mark. Leads to the next story, #57. | 157, joined |

### 6. Try the network
Opens on: the small network, with a slider for each input and a switch between "ReLU" and "nothing between". No voice. All the numbers are computed from the chapter's weights. With "nothing between", moving the second input never changes the output.

## Behind the math door

- **The matrix form:** `z = W x + b`, each row of `W` one neuron's weights, and the first layer worked out as `(2, −0.5)`. (lines 62 to 84)
- **The collapse:** `W₂(W₁x + b₁) + b₂ = (W₂W₁)x + (W₂b₁ + b₂)`, with `W₂W₁ = (1.5, 0)`. (lines 98 to 102)
- **The three curves:** sigmoid, tanh and ReLU with their derivatives, and the chapter's table of range, largest slope and how each fails. (lines 114 to 142)

## Every number

| Number | Where it is used | Chapter line |
|---|---|---|
| inputs 1 and 2 | 6 | 54 |
| weights 1, 0.5, −1, 0.25, and biases 0 | 6, 7 | 48, 49 |
| 2 and −0.5, the first layer's output | 6, 7, 21 | 82, 83 |
| 2 hidden units, 1 output | 9 | 45 |
| 3,072, the hidden units in GPT-2 small | 9 | `ch02_transformer.md` 1831 |
| 1.5 and 0.1, the two layers as one | 10 | 102 |
| a hundred layers | 11 | 102 |
| sigmoid: range 0 to 1; slope 0.25 at 0, 0.105 at 2, 0.007 at 5 | 14, 15 | 114, 120 |
| tanh: range −1 to 1; slope 1 at most, 0.07 at 2 | 17 | 122, 128 |
| ReLU: slope 1 and 0 | 18, 19 | 136 |
| weights 0.5 and −1, and bias 0.1 | 22 | 50, 51 |
| 1.1, the output | 22, 26 | 150 |
| 2, the right answer | 26 | 54, 157 |

## Files it will touch

`scripts/learning-2-a-neuron-and-a-bend.js`, a new `pictures/network.js` (the small network is used again by #57), the recordings in `voice/`, the "How anything learns" card in `index.html`, and `README.md`.
