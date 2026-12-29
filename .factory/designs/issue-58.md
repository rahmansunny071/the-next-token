# Script: Many layers, and the fixes (#58)

Built from this script on the maintainer's word to go with the recommended choices.
Source: `ch00_preliminaries.md`, sections 6 and 7. The last column gives the line in that file. "Joined" means that the words between the chapter's own phrases are mine.
Story: `#depth`, the fourth story of "How anything learns". It starts from the question the backward pass leaves open: what happens to the error on the way back through many layers?

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. One factor per layer** | | |
| 1 | In a deep network, the error walks back through every layer, and every layer multiplies it by a factor. | The error passes 12 layers, right to left. | 358, 364, joined |
| 2 | Each factor has two parts: the layer's weights, and the slope of its activation function. | One layer opens. | 364 |
| 3 | So the error at the first layer is the error at the top, multiplied by one factor per layer. | Every layer swells. | 364 |
| | **2. A little below 1, a little above** | | |
| 4 | Multiplying many numbers together is unforgiving. If the typical factor is a little below 1, the product shrinks with depth. If it is a little above 1, it grows. | Two curves leave 1, one down and one up. | 366 |
| 5 | At 0.9 per layer, the product is 0.35 after 10 layers and 0.005 after 50 layers. After 100 layers it is almost zero. | The curve, and the values; 0.00003 is written at 100. | 371 |
| 6 | *Guess:* Now the factor is 1.5 per layer. After 10 layers, the product is... (still close to 1 / far above 1) | The curve leaves the picture. | 373, joined |
| 7 | After 10 layers, the product is 58. It grows with every layer, and it becomes enormous. | 58, 6 × 10⁸ and 4 × 10¹⁷ are written. | 373, 389, joined |
| 8 | Only a factor of exactly 1 survives depth, and nothing in a plain network holds it there. | A flat line. | 375 |
| | **3. Vanishing** | | |
| 9 | When the product shrinks, the early layers receive a gradient that is almost zero. Their weights barely move, so they stay close to their random starting values. This is the vanishing gradient problem. | Only the layers near the top glow and move. | 381 |
| 10 | Sigmoid makes it nearly certain. Its slope is never more than 0.25, so even with ideal weights each layer multiplies the error by at most a quarter. Ten sigmoid layers reduce the signal a millionfold. | × 0.25 over ten layers. | 383 |
| | **4. Exploding** | | |
| 11 | When the product grows, gradients become enormous. One update throws the weights far across the landscape, and the loss jumps. This is the exploding gradient problem. | The ball is thrown across the hills. | 389 |
| 12 | It tends to show up suddenly, as a spike in a loss curve that had been falling smoothly. | The loss curve, with a spike. | 389 |
| 13 | The two problems are one problem. A product of many factors does not stay near 1 unless something keeps it there. | The three curves together. | 391 |
| | **5. The fixes** | | |
| 14 | Each fix takes hold of one part of the product. Initialisation controls the weights at the start. The aim is for a layer's output to have the same spread as its input. | The weights light up in every layer. | 395, 397 |
| 15 | Activations control the slope. ReLU and its relatives have a slope of 1 where they are active, in place of sigmoid's 0.25 at best. | Every slope becomes 1. | 399 |
| 16 | Residual connections add a path that skips the product. The gradient gets a route back to every earlier layer that passes through no weights and no activation at all. | A path over every layer, and the error on it. | 401 |
| 17 | Normalisation keeps the scale steady during training. It rescales the values flowing through the network to a fixed size at every layer. | A bar between the layers. | 405 |
| 18 | Gradient clipping is the emergency brake for explosions. If the gradient's overall length exceeds a threshold, the whole gradient is scaled down to that threshold. The direction is kept. | The gradient's arrow grows past a circle and is cut back to it. | 407 |
| 19 | Warm-up starts with a small learning rate and raises it over the first steps. That avoids large updates while the network is still far from any sensible state. | A small curve that rises, then stays level. | 409 |
| | **6. All of them at once** | | |
| 20 | GPT-2 small is 12 layers deep. Every one of them has two residual connections, two normalisation layers and an activation of the ReLU family. Models of this kind are trained with clipping and warm-up. | 12 layers, each filled in turn. | 419 |
| 21 | *Say aloud:* Which of the fixes does nothing for vanishing gradients? | | 407, 417 |
| 22 | *Answer:* Gradient clipping. It only caps the size of the step. | The arrow is cut back again. | 407 |
| 23 | *What this leaves open:* A network works on numbers. How does text become numbers? | "the cat" stands before a network. Leads to chapter 1. | mine |
| | **7. Sort the fixes.** No voice. Pick a fix, then the part of the product it controls. | | 411 to 417 |

Doors: the product and the chapter's table; how initialisation keeps the spread; the 1 in a residual connection's derivative.
The two gentle curves of line 4, the glow of the layers and the loss curve carry no numbers and are drawn for the eye.
