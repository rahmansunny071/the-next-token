# Script: A larger model, or more text? (#104)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch03_pretraining.md, section 5 "Scaling laws". The last column gives the lines in that file.
Story: `#scaling`, the ninth story of "Pretraining".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. The answer follows a law** | | 956 to 962 |
| 1 | With a fixed compute budget, you can train a large model on less text, or a small model on more. Which is better? | opens with the picture `straight-line`, choice |  |
| 2 | Train many models of different sizes, on different amounts of text, and plot the final loss. | dots |  |
| 3 | When each step along both axes is a multiplication, the points fall on straight lines. That is called a power law. | line |  |
| 4 | So fit the line on small, cheap runs, and read off what a model a hundred times larger will reach. | extend |  |
| | **2. Each small gain costs a doubling** | | 960 to 962 |
| 5 | Double the parameters, and a loss of 3.00 becomes 2.85. Double again, and it becomes 2.71. | opens with the picture `doublings`, first |  |
| 6 | Each further 5% costs another doubling. Going from 3.00 to 2.00 this way takes a model about 250 times larger. | price |  |
| 7 | *Math:* To see the power law with its numbers, press Show the math. | door: power |  |
| | **3. Grow both together** | | 964 to 972 |
| 8 | Two models got the same compute. One had 280 billion parameters, and was trained on 300 billion tokens. | opens with the picture `same-compute`, big |  |
| 9 | The other had 70 billion parameters, and was trained on 1.4 trillion tokens. | small |  |
| 10 | *Guess:* Which one was better? |  |  |
| 11 | The one with 70 billion. The larger model had been badly under-trained. | winner |  |
| 12 | So parameters and tokens should grow together, at roughly 20 training tokens per parameter. This is known by the name of the smaller model, Chinchilla. | rule |  |
| | **4. Three sources of loss** | | 974 to 986 |
| 13 | One part of the loss is the entropy of language itself. No model can beat it. | opens with the picture `loss-parts`, floor |  |
| 14 | One part comes from the model being too small to represent the text. | model |  |
| 15 | And one part comes from not having trained on enough of it. | data |  |
| 16 | With 100 times the budget, the best split makes the model 7.9 times larger, and the text 12.6 times longer. | hundred |  |
| 17 | *Math:* To see the fitted law and where the split comes from, press Show the math. | door: chinchilla |  |
| | **5. What the law does not say** | | 988 to 992 |
| 18 | Loss falls smoothly, and a skill can arrive suddenly. The law does not predict when. | opens with the picture `law-limits`, jump |  |
| 19 | Remove the spam and the repeats, and the whole curve shifts down. The law for the old data said nothing about that. | data |  |
| 20 | And the best size is flat. A model twice or half that size loses little, so what fits on the hardware can decide. | flat |  |
| | **6. Smaller, and trained for longer** | | 994 to 1000 |
| 21 | The rule keeps the training compute low. But a model that will serve billions of requests pays at every request, and a larger one pays more. | opens with the picture `serve-cost`, serve |  |
| 22 | So it pays to train a smaller model for longer. The extra training is paid once, and every request is cheaper. | longer |  |
| 23 | By the rule, the 124 million parameters of GPT-2 small would be matched with about 2.5 billion tokens. Many recent small models get far more than 20 tokens per parameter. | gpt |  |
| 24 | *Math:* To see the rule for two models, press Show the math. | door: matched |  |
| 25 | *Say aloud:* Why can a smaller model win at the same compute? *Answer:* It can be trained on more text. A large model that sees too little text is under-trained. | recap |  |
| 26 | *What this leaves open:* The law is fitted on small runs. How are those runs used to choose a recipe? | next |  |
| | **7. Split a budget yourself** | | 964 to 986 |
| 27 | *Math:* All the math of this story is under Show the math. | opens with the picture `split-a-budget` |  |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
The points on the straight line, the curve of the best size and the height of the three parts of the loss are drawn for the eye; the doublings are computed from the chapter's exponent.
Left out: the older name for both laws, the full derivation line by line (the door has the result), and the active parameters of a mixture-of-experts model.
