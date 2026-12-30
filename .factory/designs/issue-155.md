# Script: Where the adapters go, and what they save (#155)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch04_post_training.md, section 3 "Parameter-efficient tuning: LoRA". The last column gives the lines in that file.
Story: `#adapters`, after "LoRA: two thin matrices beside a frozen one".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Which matrices** | | lines 954 to 978 |
| 1 | LoRA is applied to a chosen list of matrices. Each one on the list gets an adapter of its own, and the others stay frozen without one. | opens with the picture `adapt-matrices`, list |  |
| 2 | The LoRA paper chose the query and value matrices of every block. At rank 8, that is 0.29 million numbers in GPT-2 small. | two |  |
| 3 | Every matrix, at rank 16, is 2.65 million: 2.1% of the model. That is common now, and usually better. | every |  |
| 4 | *Math:* To see the count for each matrix, press Show the math. | door: count-matrices |  |
| | **2. Which blocks** | | lines 997 to 1029 |
| 5 | The list can also leave blocks out. An adapter in every block is the default. | opens with the picture `adapt-blocks`, all |  |
| 6 | Adapters in the top blocks only save memory and time. That fits a change close to the output, such as a format or a style. | top |  |
| 7 | It does not fit a new skill, because the lower blocks then cannot change how the input is read. | skill |  |
| 8 | *Math:* To see the count for the top quarter, press Show the math. | door: count-blocks |  |
| | **3. What a frozen weight still needs** | | lines 1031 to 1072 |
| 9 | A trained weight takes 16 bytes: the weight itself, its gradient, and the two averages of Adam. | opens with the picture `adapt-bytes`, four |  |
| 10 | *Guess:* A frozen weight is never updated. Which of the four does it still need? | frozen |  |
| 11 | Only the weight itself, because the forward pass multiplies by it. That leaves 4 bytes. | one |  |
| 12 | And a number needs high precision only if it is updated. Updates are tiny, and a coarse number would lose them. A frozen weight can be coarse, so 2 bytes are enough. | coarse |  |
| 13 | *Math:* To see an update that is lost, press Show the math. | door: lost-update |  |
| | **4. The memory of a run** | | lines 1074 to 1084 |
| 14 | With all weights trained, GPT-2 small holds 2.0 gigabytes for its weights, gradients and averages. | opens with the picture `adapt-memory`, full |  |
| 15 | With LoRA, the frozen model takes 0.25 and the adapter 0.04. Together that is 0.29, barely more than running the model. | lora |  |
| 16 | *Math:* To see the count, press Show the math. | door: memory |  |
| | **5. What LoRA does not shrink** | | lines 1086 to 1116 |
| 17 | The values kept for the backward pass stay almost the same. To reach an adapter in block 1, the gradient has to travel down from the loss, through every block. | opens with the picture `adapt-through`, down |  |
| 18 | The frozen weights are the road that it travels on. They are used, and they are not updated. | road |  |
| 19 | At each layer there are two gradients: one for the weights, and one to hand down to the layer below. Freezing removes only the first. | two |  |
| 20 | *Math:* To see the two gradients, press Show the math. | door: two-gradients |  |
| | **6. The one case where they do shrink** | | lines 1118 to 1127 |
| 21 | Put adapters only in blocks 10, 11 and 12. The gradient passes those three, and stops. Nothing below needs one. | opens with the picture `adapt-early`, stop |  |
| 22 | Blocks 1 to 9 still run in the forward pass, but their values are not kept. About three quarters of that memory goes away. | kept |  |
| | **7. One step further: QLoRA** | | lines 1129 to 1134 |
| 23 | QLoRA stores the frozen model at 4 bits a weight. Each weight can take only 16 different values, but it never has to absorb an update. | opens with the picture `adapt-qlora`, four |  |
| 24 | The frozen part of GPT-2 small takes only about 0.06 gigabytes now, and not 0.25. The adapter stays at 16 bits and learns as before. | drop |  |
| 25 | The cost: the forward pass is a little slower, and the frozen model slightly less accurate. | cost |  |
| 26 | *Say aloud:* The weights are frozen. Why is the backward pass still long? *Answer:* The gradient has to travel through them, down to the lowest adapter. | recap |  |
| 27 | *What this leaves open:* The run is over. What do you do with the adapter? | open |  |
| | **8. Place the adapters yourself** | | lines 960 to 1027 |
| 28 | *Math:* All the math of this story is under Show the math. | opens with the picture `adapt-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: how the code names a block and how the PEFT library is told which blocks to wrap (lines 1003 to 1019), because the story shows the choice and not the code; and the list of values that a frozen block keeps for the backward pass.
