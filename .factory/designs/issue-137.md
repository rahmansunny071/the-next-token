# Script: Which choice moves which number (#137)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch06_architecture_to_numbers.md, section 7 "Which choice moves which number". The last column gives the lines in that file.
Story: `#choices`, the eighth story of "Architecture to numbers".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Take the causal mask away** | | 654 |
| 1 | Every choice in an architecture meets the same four costs: the parameters, the training state, the activations, and the compute per token. | opens with the picture `board-mask`, costs |  |
| 2 | *Guess:* BERT has no causal mask. Which cost does that move? | guess |  |
| 3 | Only the compute. Each token attends to twice as many others, so the attention term doubles. | answer |  |
| 4 | *Math:* To see this row of the table, press Show the math. | door: mask-row |  |
| | **2. Drop the biases and the position table** | | 658-659 |
| 5 | *Guess:* T5, Llama and Qwen drop the biases. How much smaller does that make the model? | opens with the picture `board-extras`, guess |  |
| 6 | About 0.1%. Nothing else changes much. | biases |  |
| 7 | Dropping the table of positions saves under 1 million parameters. That hardly moves anything either. | position |  |
| 8 | *Math:* To see both rows, press Show the math. | door: extras-rows |  |
| | **3. The vocabulary and its table** | | 656-657 |
| 9 | A larger vocabulary moves all four. The table gets more rows, and the logits and the output layer grow in proportion. | opens with the picture `board-vocabulary`, larger |  |
| 10 | *Guess:* All five models reuse the embedding table as the output layer. Does that save compute? | guess |  |
| 11 | No. It saves parameters, 23 to 389 million of them. The multiplication is still done. | reuse |  |
| 12 | *Math:* To see both rows, press Show the math. | door: vocabulary-rows |  |
| | **4. The newer block** | | 660-661 |
| 13 | Sharing keys and values shrinks those two matrices to a quarter, and the compute slightly. | opens with the picture `board-newer`, share |  |
| 14 | The third matrix of the gated feed-forward network does move the numbers: 12 squares where there were 8, and three wide tensors to keep where there were two. | gated |  |
| 15 | *Math:* To see both rows, press Show the math. | door: newer-rows |  |
| | **5. A longer sequence** | | 663 |
| 16 | *Guess:* Now the sequence gets longer. What happens to the parameters? | opens with the picture `board-longer`, guess |  |
| 17 | No change, and none in the training state. The activations grow in proportion, and the attention weights with the square of the length. | answer |  |
| 18 | *Math:* To see this row, press Show the math. | door: longer-row |  |
| | **6. What decides whether a run fits** | | 656, 660, 666 |
| 19 | Most choices that people argue about change the parameters by little or nothing. | opens with the picture `what-decides`, argue |  |
| 20 | The costs that decide whether a run fits are the activations and the logits. They are set by the sequence length, the batch and the vocabulary. | decide |  |
| 21 | The length and the batch are not in the parameter count at all. | outside |  |
| 22 | *Say aloud:* Reusing the embedding table as the output layer: what does it save, and what does it not? *Answer:* It saves parameters. It does not save compute. | recap |  |
| 23 | *What this leaves open:* Sharing keys and values matters most when the model is used. What does a model keep in memory while it answers? | open |  |
| | **7. Judge the choices yourself** | | 652-666 |
| 24 | *Math:* All the math of this story is under Show the math. | opens with the picture `choices-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: the row about classifying with BERT, which the stories of the memory and the compute tell; the row "More blocks, or more width", whose cell for the compute only repeats the parameters.
In the last topic, "about 0.1% fewer", "under 1 million fewer" and "negligible" count as costs that hardly move; the caption says so.
