# Script: On your own laptop (#36)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch07_inference.md, section 11 "On-device ML". The last column gives the lines in that file.
Story: `#on-device`, in "Inference", after "Four questions before you run anything".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. One user, little memory** | | 1414 to 1431 |
| 1 | A server has 80 gigabytes for the model alone, and hundreds of users. | opens with the picture `dv-one`, server |  |
| 2 | A laptop has 8 to 16, shared with every open application, and it has one user. | laptop |  |
| 3 | On a phone, one application can use about 2 to 4. | phone |  |
| 4 | So there is no batch to fill. What is left is to make the weights smaller, and to get more than one token out of each pass. | lever |  |
| | **2. Several processors, one memory** | | 1432 to 1444 |
| 5 | A laptop chip has three processors that can do this work: the CPU, the GPU, and a neural engine. | opens with the picture `dv-chip`, three |  |
| 6 | All of them read the same memory. | pool |  |
| 7 | *Guess:* Use all three at once. Which phase gets faster? | which |  |
| 8 | Prefill. It is limited by arithmetic, and their arithmetic adds up. The bandwidth does not, so plain decode stays as it is. | pre |  |
| | **3. The wall** | | 1445 to 1469 |
| 9 | Plain decode reads every weight once for each token. So the most it can do is the bandwidth, divided by the bytes of the weights. | opens with the picture `dv-wall`, divide |  |
| 10 | At 120 gigabytes a second, GPT-2 small could reach 480 tokens a second. | gpt |  |
| 11 | Qwen3-4B reaches 15 in 16 bits, and 60 in 4 bits. | qwen |  |
| 12 | A faster processor does not move this wall. Only two things get past it: fewer bytes in each pass, or more tokens from each pass. | past |  |
| 13 | *Math:* To see the wall for more models, press Show the math. | door: wall |  |
| | **4. Experts** | | 1470 to 1496 |
| 14 | A mixture of experts stores many expert networks, and sends each token through only a few. | opens with the picture `dv-experts`, stored |  |
| 15 | One such model stores 26 billion parameters, and uses about 3.5 billion for each token. | example |  |
| 16 | So it reads few bytes, and could be fast. | fast |  |
| 17 | *Guess:* Does it need less memory? | fits |  |
| 18 | No. All the experts must be in memory. On a device, that is the first wall. | no |  |
| 19 | *Math:* To see it next to a dense model, press Show the math. | door: experts |  |
| | **5. What to do, in order** | | 1656 to 1694 |
| 20 | What to do, in order. Quantise the weights to 4 bits, and check the quality on your own task. | opens with the picture `dv-tools`, weights |  |
| 21 | Then cap the length of the context, and store the cache in fewer bits. | budget |  |
| 22 | Compute the system prompt once, and save its cache to the disk. | save |  |
| 23 | Take guesses from the prompt itself. That needs no draft model, and no memory for one. | guess |  |
| 24 | And send hard requests to a larger model in the cloud. | cloud |  |
| 25 | Measure for 5 to 10 minutes. A device slows down when it gets hot. | heat |  |
| 26 | *Say aloud:* Why does the neural engine make the first token come sooner, and leave the later ones as they are? *Answer:* It adds arithmetic, and prefill wanted that. Plain decode wanted bandwidth, and the neural engine reads the same memory as everything else. | recap |  |
| 27 | *What this leaves open:* Someone reports speeds above this wall, on a laptop. Can that be true? | open |  |
| | **6. Choose a model and a device yourself** | | 1410 to 1496 |
| 28 | *Math:* The math of this story is under Show the math. | opens with the picture `dv-yourself` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
The list of runtimes is not told.
