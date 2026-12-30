# Script: What if the model does not fit on one device? (#109)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch03_pretraining.md, section 9 "Distributed training". The last column gives the lines in that file.
Story: `#devices`, the fourteenth story of "Pretraining".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Too large for one device** | | 1415 |
| 1 | A model with 70 billion parameters has 1.1 terabytes of training state: the weights, the gradients, and the two averages. | opens with the picture `too-large`, state |  |
| 2 | The largest accelerators hold about 80 gigabytes. So training is spread over many devices, and there are several ways to cut it. | device |  |
| | **2. Split the batch** | | 1419, 1425 |
| 3 | Data parallelism splits the batch. Take 64 sequences on 8 devices. Each device runs 8 sequences through its own full copy of the model. | opens with the picture `split-batch`, share |  |
| 4 | Then the gradients are averaged across the devices, and all of them apply the same update. | average |  |
| 5 | Its limit is that every device must hold the whole model and its training state. | limit |  |
| | **3. Split the training state** | | 1420, 1427 to 1435 |
| 6 | Sharded data parallelism splits the state as well. Over 64 devices, the 1.1 terabytes become about 17 gigabytes on each. | opens with the picture `split-state`, slices |  |
| 7 | When a layer is about to run, the devices send each other their slices of that layer, run it, and discard the pieces they do not own. | gather |  |
| 8 | The price is communication at every layer. | price |  |
| 9 | *Math:* To see what is shared out at each stage, press Show the math. | door: sharding |  |
| | **4. Split each matrix** | | 1421, 1437 |
| 10 | Tensor parallelism splits each large weight matrix. A matrix with 4,096 columns, on 4 devices, gives each one a block of 1,024 columns, and a quarter of the product to compute. | opens with the picture `split-matrix`, cut |  |
| 11 | It needs communication inside every layer. So it is used only among devices with very fast links, typically within one machine. | links |  |
| | **5. Split the layers** | | 1422, 1439 |
| 12 | Pipeline parallelism splits the layers. With 36 blocks on 4 devices, the first holds blocks 1 to 9, the second 10 to 18, and so on. | opens with the picture `split-layers`, blocks |  |
| 13 | Its problem is idleness. While the first stage works on the batch, the others wait. | idle |  |
| 14 | So split the batch into micro-batches that follow each other down the pipe. Some waiting is left at the start and at the end. It is called the pipeline bubble. | micro |  |
| 15 | *Math:* To see how large the bubble is, press Show the math. | door: bubble |  |
| | **6. Split the sequence** | | 1423, 1441 |
| 16 | Context parallelism splits the sequence. One sequence of 1 million tokens, on 8 devices, puts 125,000 positions on each. | opens with the picture `split-sequence`, chunks |  |
| 17 | But in attention, each position needs the keys and values of the others. So the devices pass their keys and values around in a ring, one chunk at a time. | ring |  |
| | **7. Real runs combine them** | | 1447 to 1449 |
| 18 | A common arrangement is tensor parallelism inside a machine, where links are fast. Across machines, the layers or the training state are split. And the batch is split over the whole cluster. | opens with the picture `combine-splits`, machine |  |
| 19 | GPT-2 small needs none of this to fit. Its full training state is 2.0 gigabytes. The only reason to use several devices is speed, and splitting the batch does that. | gpt |  |
| 20 | *Say aloud:* What does each method split? *Answer:* The batch, the training state, each matrix, the layers, or the sequence. | recap |  |
| 21 | *What this leaves open:* One sequence can be too long for a device. Who decides how long a sequence may be? | next |  |
| | **8. Run a pipeline yourself** | | 1415, 1427 to 1439 |
| 22 | *Math:* All the math of this story is under Show the math. | opens with the picture `run-a-pipeline` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
The four slices of one layer, the ring of eight devices and the three machines are drawn for the eye.
Left out: synchronous and asynchronous training, expert parallelism, and the devices that Qwen3-4B needs.
