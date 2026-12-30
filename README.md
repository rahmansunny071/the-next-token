# The Next Token

First samples of the interactive, narrated way to learn LLMs from the `llm-fundamentals-lab` chapters.
Open `index.html` in a browser. No server and no install are needed.

Pick a story and it plays by itself: messages type and send themselves, replies stream in, dials move, and the page scrolls down to follow.
After a reload the story waits at the same topic behind a Play button, because browsers allow no sound until you click or press a key.
The outline on the left lists the topics of the open story, and only those; the home page has no outline. Click one to jump back or forward, and the story plays on from there. A `topic:` line in a scene script adds an entry.
Scroll up, press the space bar or press Pause and it waits. The questions carry on after a few seconds whether you pick an answer or not.

## The home page

The opening comes first. Under it is the strip of four stages from opening scene 3: reading leads to pretraining, carrying out tasks to post-training by copying, feedback to post-training by judging, and deployed to inference. Below the strip are the places about the machine: how anything learns, text becomes numbers, the transformer, and architecture to numbers. A place with a dashed border and "not built yet" has no story. A story that has played to its end is marked as finished, and the mark is kept in this browser only.

To add a story, put its card inside its place in `index.html`, and take `empty` and the "not built yet" line out of a place that gets its first one. The place "Architecture to numbers" carries `data-after`, the story it is told after, because it stands above stories that come before it; `tools/faithful.js` reads it when it checks that no term is used before it is introduced.

## The samples

The five opening scenes play as one continuous story. The other scenes are stories of their own.

| Sample | What it shows | Taken from |
| --- | --- | --- |
| Opening, scene 1: A conversation | A message typed and sent, a reply that streams in, a conversation across three exchanges | Chapter 4, "Single-turn and multi-turn data"; chapter 7, "The whole path of a request" |
| Opening, scene 2: The next token | The stream slowed down to one token and its probability; drawing the third token on a line from 0 to 1; the reply's probability as a product | Chapter 3, section 1; chapter 5, sections 2.2 and 2.3; chapter 7, section 8 |
| Opening, scene 3: Where the inclinations come from | People are shaped by what they read; then a strip of four stages: reading (pretraining), carrying out tasks, feedback, deployed. A model that has only read continues a question with more questions | Chapter 3, "The question"; chapter 4, "The question" and section 2; chapter 5, "The question" and sections 1.2 and 3.1; chapter 7, "The whole path of a request". The book-reading analogy and the four stages are the maintainer's own framing |
| Opening, scene 4: Text becomes numbers | "the cat" becomes bytes, token ids and vectors, one stage growing out of the last; the embedding table, and where its numbers come from | Chapter 1, "Overview", "The question" and sections 1, 2, 3, 4 and 7 |
| Opening, scene 5: Learning becomes arithmetic | A guess, the loss as a curve, weights as dials, a step down a bowl, attention and the feed-forward network, and the loop of predicting, measuring and adjusting | Chapter 0, "The question" and sections 1, 3 and 4; chapter 2, sections 3 and 6; chapter 3, "Overview", "The question" and section 1 |
| How anything learns: The learning rate | One weight in a bowl, stepping at a learning rate of 0.1, 0.45, 0.9 and 1.1; a steeper bowl; who chooses the learning rate. At the end, a dial to turn | Chapter 0, section 4 |
| How anything learns: A neuron, a layer, and a bend | A neuron's weights and bias; a small network worked out by hand; a hundred layers that fold into one; sigmoid, tanh and ReLU; the forward pass to 1.1. At the end, two inputs to move and a switch that takes the bend away | Chapter 0, "The question" and sections 1 and 2 |
| How anything learns: The backward pass | The loss as a square; why one slope at a time is too slow; the error walking back through the small network until every weight has its slope; one step, and a unit that learns nothing. At the end, a choice of how big a step to take | Chapter 0, sections 2, 3 and 5 |
| How anything learns: Many layers, and the fixes | The error multiplied once per layer, at 0.9, 1.5 and 1; vanishing and exploding gradients; what initialisation, activations, residual connections, normalisation, clipping and warm-up each take hold of. At the end, the fixes to sort | Chapter 0, sections 6 and 7 |
| Text becomes numbers: Where the pieces come from | Byte-pair encoding on "the cat in the hat"; the number of merges as a dial; why the space goes in front of a word; three merges by hand on "hug hug hug pug pug bun", with the tie rule. At the end, the three merges to do yourself | Chapter 1, sections 3 to 5 |
| Text becomes numbers: An id is a name | Why an id is a label and not a quantity; the row it selects in the embedding table; which rows learn, and why "cat" and "dog" end up alike; one row for "bank" in every sentence. At the end, a small table whose rows move only if you put their tokens in the text | Chapter 1, sections 7 and 8 |
| Text becomes numbers: What the pieces do to a model in use | New text cut by merges that are already learned; tokens are not words; why some languages cost more; letters the model never sees; one capital that moves the cuts; special tokens. At the end, a text of your own to cut | Chapter 1, sections 5, 6 and 9 |
| The transformer: How a token finds what it needs | A lookup made soft; the query, the key and the value; four positions worked out from scores to weights to a blend; the square of weights for a sentence. At the end, a query to change | Chapter 2, section 3 |
| The transformer: What a token may not see | The causal mask as a square of allowed positions; minus infinity before the softmax, and what goes wrong after it; padding, and both masks together. At the end, positions to forbid | Chapter 2, section 3, "Masks" |
| The transformer: Several questions at once | One head gives a blur, two heads keep both answers; how 12 heads share 768 numbers; what heads turn out to ask, and three cautions. At the end, heads to point | Chapter 2, section 4 |
| The transformer: Where is each token? | Why attention cannot tell order; GPT-2 small's learned row for each position, and where the table ends; then what later models changed: RoPE, with a pair of arrows. At the end, tokens to move | Chapter 2, sections 5 and 12 |
| The transformer: Something has to compute | Why a blend cannot decide; GPT-2 small's 768 to 3,072 to 768; detectors that fire or stay silent and the rows they write; "Tower" after "Eiffel"; GELU. At the end, a detector to set | Chapter 2, section 6 |
| The transformer: A path around every part | Why a deeper plain network was worse and "do nothing" is hard; learning the change; the residual stream going up, the gradient coming down, and the measurement on 36 layers. At the end, a message to send through a stack | Chapter 2, section 7 |
| The transformer: Keeping the numbers in range | What a vector 4.5 times larger does to attention and to a detector; LayerNorm on 2, 4, 6 and 8; why the norm moved in front of each part; the final norm. At the end, a volume to turn, with RMSNorm on a toggle | Chapter 2, sections 7, 8, 10 and 11 |
| The transformer: GPT-2 small, assembled | One token's vector travels up: embedding and position, 12 layers, the final norm, a score for each of 50,257 entries, the next token; where the 124 million parameters are, counted one matrix at a time behind a door. At the end, a model to click, with Qwen3-4B on a toggle | Chapter 2, sections 9, 10, 14 and 15 |
| The transformer: Mixture of experts | GPT-2 small is dense; 8 experts and a router that picks 2 of them per token; the total size and the active size, 29% of the layer; how a router collapses. At the end the viewer is the router | Chapter 2, sections 15 and 16 |
| Pretraining: What makes the scores good | The text as its own supervision; the loss of a text as an average; the first loss, 10.82; why the honest 0.7 scores best; the push on every score; scores measured from the largest; one pass that predicts at every position. At the end the scores are yours to set, and to improve step by step | Chapter 3, section 1 |
| Pretraining: How unsure is the model? | Perplexity as a number of choices; four predictions of which two are certain and two are lost; one word in two tokenizers; a bit as a yes-or-no question; bits per byte, and one total divided by another. At the end the viewer cuts "unbelievable" into tokens | Chapter 3, section 1 |
| Pretraining: Where does the text come from? | The seven stages from crawl to packing; repeats found with shingles, the smallest hash and buckets; a test kept out of the training data; three documents padded and then packed; one pass over the data. At the end the viewer skips a stage and sees what follows | Chapter 3, section 2 |
| Pretraining: What happens in one training step? | Forward, backward and update, with what each costs; the weights before the first step; the five operations of a step; old gradients set to zero; an outlier batch; norm clipping and value clipping. At the end the viewer puts a step in order | Chapter 3, section 3 |
| Pretraining: What is the best rule for a step? | Plain descent bouncing across a narrow valley; the running average of momentum; a stride for each weight; Adam and its empty start; overfitting and weight decay; decay inside and outside the gradient. At the end the viewer switches each idea on | Chapter 3, section 3 |
| Pretraining: What does a training step hold in memory? | The four numbers held for every weight; a score for every entry at every position; what each block keeps for the backward pass; a batch of 32; activation checkpointing and micro-batches. At the end the viewer sets the batch, with Qwen3-4B on a toggle | Chapter 3, section 3 |
| Pretraining: How is overfitting held back? | Training loss beside held-out loss; dropout on four activations and its 37 places in GPT-2 small; the usual target and the smoothed one, with the loss of each; early stopping with a patience of 3. At the end the viewer sets the smoothing and the model's confidence | Chapter 3, sections 3 and 4 |
| Pretraining: How much should one step see? | A batch counted in tokens; the noise of small and large batches; the critical batch size, with the chapter's made-up numbers; the linear scaling rule; warm-up and cosine decay; steps from the budget. At the end the viewer sets the batch and the warm-up of a run | Chapter 3, section 4 |
| Pretraining: A larger model, or more text? | Losses on a straight line; what a doubling of the parameters buys; two models at the same compute and the 20 tokens per parameter; three sources of loss; what the law does not say; a smaller model trained for longer. At the end the viewer splits a budget | Chapter 3, section 5 |
| Pretraining: How do you choose a recipe you can only train once? | Rungs, a fitted curve and the full run it predicts; two recipes that cross; what the ladder cannot see; the compute multiplier read sideways; a chart of finished models with its frontier; a published example. At the end the viewer moves a target loss | Chapter 3, section 5 |
| Pretraining: What does a run cost? | A vector times a matrix; one token through GPT-2 small; three passes in training; the peak rate and what is achieved; the price of a whole run, and of one with 32 times the parameters; what the rule leaves out. At the end the viewer prices a run, with Qwen3-4B on a button | Chapter 3, section 6 |
| Pretraining: Which settings do you tune first? | Parameters and hyperparameters; what to tune first; the range test; a grid and random search with 9 runs each; 27 settings halved to one; searches that learn from earlier runs; a winner that was only lucky; settings carried up to a large model. At the end the viewer searches | Chapter 3, section 7 |
| Pretraining: How many bits does a number need? | The bits of a number; half the bits; two ways to spend 16 bits; an update that vanishes; the master copy in 32 bits; the bytes to run a model and to train it. At the end the viewer updates a weight in three formats | Chapter 3, section 8 |
| Pretraining: What if the model does not fit on one device? | A training state next to one accelerator; the batch, the training state, a matrix, the layers and a sequence, each cut over devices; how a real run combines them. At the end the viewer runs a pipeline and sees its bubble | Chapter 3, section 9 |
| Pretraining: How long can a sequence be? | One window for the prompt and the reply; the table of positions that ends at 1,024; attention weights that grow with the square of the length; fewer and longer sequences; what helps when one sequence is too large; long documents; the advertised and the effective length. At the end the viewer chooses a length | Chapter 3, section 10 |
| Pretraining: How is RoPE stretched to a longer context? | A row of clocks from fast to slow; the slow ones that move on to angles training never showed; the table of GPT-2 small, with nothing to stretch; Position Interpolation; NTK-aware scaling and YaRN; a larger base. At the end the viewer sets a length and a method | Chapter 3, section 10 |
| Pretraining: What do you check when a run breaks? | A run that diverges, oscillates or stalls; the order to check, from the data to the architecture; the first loss that is known in advance; loss curves with their likely cause; one case worked to the log of zero. At the end the viewer raises a logit until the loss breaks | Chapter 3, section 11 |
| Architecture to numbers: From a configuration to a budget | Five models and their sizes; the configuration of GPT-2 small; the steps from it to the parameters, the memory and the compute; which steps depend on the model and which on the text. At the end the viewer sets the text and reads the budget | Chapter 6, "The question" and sections 1, 4 and 5 |
| Architecture to numbers: Three kinds of model | BERT as an encoder, T5 as an encoder and a decoder with cross-attention, GPT-2 small as a decoder; masked language modelling, span corruption and next-token prediction; which positions are graded; what the blocks have in common. At the end the viewer picks a token and sees what it attends to | Chapter 6, sections 2 and 5 |
| Architecture to numbers: The same block, three different sizes | A block of GPT-2 small counted in squares of its width, attention 4 and feed-forward 8; the embedding table; BERT-base, which differs in its vocabulary; T5-base, with a second stack and cross-attention; what hardly weighs anything. At the end the viewer picks stacks, blocks and a vocabulary | Chapter 6, section 3 |
| Architecture to numbers: What the newer block is made of | The rule of thumb; keys and values shared across heads; the third matrix of the gated feed-forward network; Qwen3-4B's wider queries; the rule checked on the five models. At the end the viewer makes the changes and reads the squares | Chapter 6, section 3 |
| Architecture to numbers: Will it fit? The memory of each model | Weights and training state of the five models; activations, which follow the length; logits at every position, only at the output, or not at all; a batch of 32. At the end the viewer picks a model and a batch | Chapter 6, section 4 |
| Architecture to numbers: Which parameters do the work | The embedding table looked up at the input and multiplied at the output; BERT without an output layer; the two prices of T5; the arithmetic of attention, which has no parameters; one sequence through each model. At the end the viewer moves 640 tokens between T5's sides | Chapter 6, section 5 |
| Architecture to numbers: What a training token teaches | The graded share of a sequence in BERT, T5 and GPT-2 small; the hours that one billion tokens take each model; why T5, the largest of the small ones, is the cheapest; the published runs. At the end the viewer picks a model and an amount of text | Chapter 6, sections 2 and 5 |
| Architecture to numbers: Which choice moves which number | The parameters, the training state, the activations and the compute as four boxes, and what each choice does to them: the causal mask, biases and positions, the vocabulary and its table, the newer block, a longer sequence. At the end the viewer marks the costs that a choice moves and checks the answer | Chapter 6, section 7 |
| Post-training by copying: Why a model that predicts text is not yet useful | What a base model still lacks: the format, a preference for quality, and boundaries and honesty, each with an example; which method closes each gap. At the end the viewer names the gap that an answer shows | Chapter 4, "The question" and section 1 |
| Post-training by copying: The examples to copy | A demonstration; single-turn and multi-turn rows; the kinds of row a dataset mixes; people, a teacher model or an earlier version as the writer; the check before training. At the end the viewer keeps or throws away candidate replies | Chapter 4, section 2, "The data: demonstrations" |
| Post-training by copying: Who is speaking? The chat template | The plain layout for GPT-2 small, reserved markers, the end-of-turn token, and the rows that a new token needs. At the end the viewer sets the score of a new token and sees what it takes from the top choice | Chapter 4, section 2, "The chat template" |
| Post-training by copying: From a conversation to a training row | A row of eight tokens: who wrote each one, the shift by one, and the targets that are blanked; padding; a conversation that is too long; a row with nothing to grade. At the end the viewer marks the graded tokens | Chapter 4, section 2, "From a conversation to a training row" |
| Post-training by copying: What the mask does, and what it does not | The causal mask beside the target mask; several answers graded in one pass; a row with a tool call; the loss of one row with the mask, 1.21, and without it, 3.63. At the end the viewer switches the grading of each position | Chapter 4, section 2, from "What the mask does and does not do" to "How the grading is switched off" |
| Post-training by copying: One run of supervised fine-tuning | One loss for a batch of rows, the first loss of a run beside 10.82, the graded share, a run with one exchange in each row beside a run with five, and packing. At the end the viewer sets up a run | Chapter 4, section 2, "Over a batch: one loss, one update" and "One step, and one run" |
| Post-training by copying: A gentle run, and where copying stops | Catastrophic forgetting, a learning rate ten times lower, stopping on the held-out loss, symptoms and their causes in the data, a reply repeated 152 times, and the limit of imitation. At the end the viewer finds the cause of a symptom | Chapter 4, section 2, from "The settings, and why they differ from pretraining" to "SFT from data to update, in one place" |
| Post-training by copying: What a low-rank change is | The two costs of training every weight, the change that fine-tuning makes to one matrix, the rank of three small matrices, a low-rank matrix as two smaller ones, and the one job of a rank 1 change. At the end the viewer sends inputs through it | Chapter 4, section 3, "The problem it solves" and steps 1 to 3 of "The idea" |
| Post-training by copying: LoRA: two thin matrices beside a frozen one | The frozen query matrix with its two thin matrices drawn to scale, the way of an input through the layer, the three ways to start, the scale, and what an adapter changes on each matrix. At the end the viewer chooses the start and takes steps | Chapter 4, section 3, from "Step 4: how LoRA stores the change" to "What kind of thing LoRA is, next to attention and feed-forward" |
| Post-training by copying: Where the adapters go, and what they save | Which matrices and which blocks get an adapter, what a frozen weight still needs, the memory of a run, why the values for the backward pass stay, and QLoRA. At the end the viewer places the adapters | Chapter 4, section 3, from "Which matrices" to "The one case where the activations do shrink" |
| Post-training by copying: Merging an adapter, and training with one | An adapter added into the weights or kept as a small file, merging before quantising, the steps and the settings of a run, and what goes wrong. At the end the viewer finds what went wrong with an adapter | Chapter 4, section 3, "Merging", "Training with LoRA: the steps and the settings" and "What goes wrong with LoRA" |
| Post-training by copying: A real run, from the data to the score | One real LoRA run on Qwen3-4B: why LoRA, a teacher that writes the data, the audit, the run, the gain and the forgetting. At the end the viewer audits rows | Chapter 4, section 3, "A real run, from the memory count to the result" |
| Post-training by copying: The other ways to train something small | The four places where new trainable numbers can go, with a counted method of each on GPT-2 small, what each costs in use, and why LoRA is in general use. At the end the viewer sorts the methods | Chapter 4, section 3, "The rest of the PEFT family" |
| Post-training by copying: Soft labels: every token the teacher considered | What a student can copy from a teacher, hard and soft labels on cat, kitten and dog, how far the student is from the teacher, and the temperature. At the end the viewer turns the temperature | Chapter 4, section 4, "The problem it solves" and "Soft labels" |
| Post-training by copying: The student, and data that a model writes | One distillation step, DistilGPT-2, what the teacher costs, copying only text, a filter on a model's own attempts, a synthetic-data pipeline and what goes wrong. At the end the viewer runs the pipeline | Chapter 4, section 4, from "The loss, written out, and one step" to "What goes wrong, and what it looks like" |
| Post-training by judging: The loop: write, score, compare, update | Why there is no answer key, the policy and the reward model, three answers scored 4, 7 and 5, the advantage, the update, and what goes wrong with the plain loop. At the end the viewer scores three answers | Chapter 5, "The question" and "The whole chapter in one story" |
| Post-training by judging: Preference data: from a pick to a probability | Why comparing is easier than writing, one row of preference data on the mutex question, how rows are collected, and the rule from two hidden scores to a probability. At the end the viewer moves the scores | Chapter 5, sections 1.1 to 1.3 |
| Post-training by judging: The reward model, and what it gets wrong | A copy of the model with its output layer swapped, the last position, the loss on a pair, how the update reaches every weight, how good it can get, and its flaws. At the end a small reward model learns from the viewer's picks | Chapter 5, sections 1.4 to 1.6 |
| Post-training by judging: Why a score cannot be pushed back, and the way round | Why the reward cannot be the loss, what a smooth calculation is, picking a token as a jump, and the way round: the probabilities of the text that was written. At the end the viewer moves a probability until the pick jumps | Chapter 5, sections 2.1 to 2.3 |
| Post-training by judging: How a reward reaches the weights | The advantage as a multiplier on the loss of copying, a positive, a negative and a zero advantage, what moves and what is frozen, the baseline, and one training step. At the end the viewer sets the rewards and turns the baseline off | Chapter 5, sections 2.4 to 2.7 |
| Post-training by judging: What the plain loop costs, and what PPO adds | What is wrong with the plain loop, the three stages of RLHF, why there is no right answer in the third, the three additions of PPO, and the current policy, the old policy and the reference. At the end the viewer matches each addition to its problem | Chapter 5, sections 2.8 and 3.1 to 3.3 |
| Post-training by judging: Using a batch again: the ratio and the clip | Why an old batch is stale, the probability ratio that counts it again, what the ratio does not say, and the clip that holds it between 0.8 and 1.2. At the end the viewer takes gradient steps on one batch, with and without the clip | Chapter 5, section 3.4 |
| Inference: Why the bottlenecks differ | The cook and the porter; one weight at a time; what the cache saves; then 32 requests sharing one porter, with one box of cache for each. At the end, dials for the number of requests, tokens per request, compute and memory bandwidth, in decode or prefill | Chapter 7, the overview and sections 2, 3 and 5 |

## What is real and what is a stand-in

- **Every example and number is the chapters'.** The conversation is chapter 4's ("Capital of France?", "Paris."). "Use a mutex" with 0.40, 0.90 and 0.20, and the line with mutex 0.20, lock 0.50, thread 0.30 and the random number 0.15, are chapter 5's. The cook and the porter numbers are computed from chapter 7's formulas and match its tables.
- **The cook and the porter keep the true proportion** between the two times; only the length of a step is stretched so that you can see it. The numbers flowing through the chip are made up.
- **The weight in the bowl is computed** with chapter 0's rule, and the numbers beside it are the chapter's rounded ones. In the pictures of many weights, of the two bowls and of the loss seen from above, the shapes are drawn for the eye.
- **The small network is chapter 0's**, with its weights, and at the end the page computes it for the inputs you choose. In the backward pass its slopes and steps are computed too. After one step the loss is written as the chapter's 0.036; the exact value rounds to 0.035. In the pictures of many layers, the curves at 0.9, 1.5 and 1 are computed; the glow of the layers and the loss curve with its spike are drawn for the eye. The bars in the first picture of a neuron, and the bending line beside the layers, are drawn for the eye.
- **The merges are real**: the page counts the pairs in chapter 1's small texts and merges them, and cuts every text in the third story with those three merges. No real model's tokenizer is on the page. The bars that show a common word, a less common word and a string never seen before are drawn for the eye.
- **The small embedding table is chapter 1's**, and the page computes its slopes and steps. The coloured rows of the larger tables and the arrows for "cat" and "dog" are drawn for the eye.
- **The attention example is chapter 2's**: the page computes its scores, weights and output, also for the query you choose and the positions you mask. The square of weights for the sentence about the cat, and all patterns of the many heads, are drawn for the eye. So are the rows of the position table and the speeds of the clocks after the first; the turns and dot products of RoPE are computed at the end of that story.
- **The detector for "Eiffel Tower" is computed** at the end of its story, with the chapter's match of 1 for each part and bias of −1.5, and so are the curves of ReLU and GELU. The other detectors, their bars and their rows are drawn for the eye.
- **The stack that carries a message is computed** at the end of the story on residual connections, with small layers of random weights. The bars of the messages before it and the fading colours of the layers are drawn for the eye; 0.000000004 and 3.0 are the chapter's measurement.
- **The norms are computed** on the chapter's 2, 4, 6 and 8, and so are the weights that sharpen when the scores grow. The deposits, the strips and the knob are drawn for the eye.
- **The sizes of the assembled model are the chapter's**, and the bar of parameters is drawn to size. The scores and probabilities at its top are drawn for the eye; no model runs.
- **The sizes of the mixture of experts are the chapter's**, the active share is computed, and the bars are drawn to size. The router's scores, which experts win for a token, and the bars of the collapse are drawn for the eye; the weights are a softmax of those scores.
- **The losses, the curve of the honest answer and the pushes are computed** from the chapter's probabilities and scores. The noise of the untrained model and the bars of its vocabulary are drawn for the eye.
- **The perplexity and the bits per byte of the word you cut are computed**, with the chance of the whole word shared evenly over its tokens. The words that stay plausible in the vocabulary are drawn for the eye.
- **What follows from a skipped stage is the chapter's own table.** The hash values and the pages on the belt are drawn for the eye.
- **What goes wrong in a wrong order is the chapter's own.** The gradients of single sequences and the values in the weights are drawn for the eye.
- **The paths across the valley are computed** with the real rule of each optimiser, on a loss that is steep across and nearly flat along.
- **Every size in the last picture is computed** with the chapter's count: 16 bytes per weight, 4 bytes per score, 2 bytes per activation.
- **Both losses in the last picture are computed**, for four tokens with the rest shared evenly, as in the chapter's table.
- **The steps, the peak and the schedule of the last picture are computed**: 2.5 billion tokens divided by the batch, and the linear scaling rule from a batch of 256 at a rate of 10⁻⁴.
- **The curve of the last picture is computed** from the chapter's two exponents, as the loss above the entropy of language compared with its lowest value.
- **The curves are the chapter's made-up ones.** Recipe C, whose curve crosses recipe A's, is made up for this story, because the chapter only says that curves may cross.
- **The last picture is computed in the page** with the chapter's rule and its accelerator of 400 trillion FLOPs per second. It gives accelerators no extra cost for talking to each other.
- **The scores in the last picture are made up,** and it says so. The learning rate decides them alone, as in the chapter's example.
- **The last picture rounds in the page:** every sum goes to the nearest number the format has next to 1.
- **The pipeline is a chart of time.** Every micro-batch takes one slot on every stage, and the pale squares are waiting.
- **The last picture is computed** from the chapter's memory at 1,024 tokens, and says that GPT-2 small stops there.
- **The last picture computes each clock** from the formula in the chapter. Its YaRN is drawn without the blend between fast and slow, and says so.
- **The last picture computes the loss** in fp32, the browser's `Math.fround`, once through the probability and once from the logit directly.
- **The budget at the end is computed** from the chapter's formulas, for GPT-2 small and for Qwen3-4B.
- **The memory at the end of "Will it fit?" is computed.** It is the chapter's arithmetic for one sequence of each model's usual length, times the batch.
- **The cost at the end of "Which parameters do the work" is computed**, with the chapter's rule for T5.
- **The hours at the end of "What a training token teaches" are computed**, with the chapter's rule and its accelerator.
- **No model runs in the page.** Both sides of the conversation are scripted.
- **The voice is recorded** with Kokoro, an open voice model (Apache-2.0), one mp3 per line in `voice/<scene>/`. The highlighted word is an estimate within each sentence. After you change a spoken line, record it with `tools/voice.py`; until then that line is silent and passes at reading pace.

## Files

- `scripts/` one file per scene. The scene is plain text inside the file: read and mark these up.
- `home.js` draws the home page's four stages and marks the finished stories.
- `engine.js` plays a script. The line formats are listed at its top. Math goes on `door:` lines at the end of the topic it belongs to, followed by a `math:` line, which is spoken and lights up the "Show the math" button. The panel opens at the math of the topic being told, with the earlier topics below, and the story waits while it is open.
- `pictures/` the animated pictures: `film.js` is the drawing kit, `opening.js`, `opening-3.js`, `opening-4.js`, `opening-5.js`, `learning.js`, `network.js`, `backward.js`, `depth.js`, `tokens.js`, `table.js`, `usage.js`, `attention.js`, `masks.js`, `heads.js`, `position.js`, `feed-forward.js`, `residual.js`, `normalisation.js`, `assembled.js`, `experts.js`, `objective.js`, `perplexity.js`, `data.js`, `step.js`, `adamw.js`, `memory.js`, `overfitting.js`, `batch-size.js`, `scaling.js`, `ladder.js`, `compute.js`, `tuning.js`, `precision.js`, `devices.js`, `context.js`, `stretch.js`, `broken-run.js`, `budget.js`, `kinds.js`, `count.js`, `newer.js`, `fit.js`, `work.js`, `teaches.js`, `choices.js`, `gaps.js`, `demonstrations.js`, `template.js`, `row.js`, `mask-targets.js`, `sftrun.js`, `gentle.js`, `rank.js`, `lora.js`, `adapters.js`, `merge.js`, `real.js`, `family.js`, `soft.js`, `student.js`, `loop.js`, `preference.js`, `reward.js`, `wall.js`, `push.js`, `costs.js`, `clip.js` and `bottlenecks.js` draw the stories. `opening-3.js` also holds the strip of four stages, as `PLAY.film.strip`, and the drawings that later scenes use again, as `PLAY.film.things`. A line starting with `~` in a scene script plays a picture's action at a chosen word.
- `widgets/kitchen.js` the chapter 7 formulas, and the dials to play with at the end of the cook and the porter.
- `voice/` the recordings, in one folder for each scene, and `<scene>.js` with the start time of each word. `index.html` loads that file, so a new scene needs a line there
- `tools/voice.py` records new or changed lines (see "Recording the voice"), and `tools/voice_test.py` tests how it judges a take; `tools/lines.js` lists the spoken lines
- `tools/play.js` a robot viewer that opens each story, clicks nothing, and checks that it plays to its end (`npm i --no-save puppeteer-core@24`, then `node tools/play.js`)
- `tools/faithful.js` compares a scene script with the chapters it is taken from (see "Checking a script against the chapters"); `tools/faithful.test.js` tests it
- `tools/check.js` checks without a browser that every script parses, every topic with math has a spoken line that points to it, every spoken line is recorded and every file is there, and runs the tests of `tools/faithful.js` and `tools/voice.py`

## Recording the voice

Once, get the two models (about 560 MB to download) and the packages. This works in a cloud workspace and on a Mac. On the maintainer's Mac, ask before downloading anything.

    # Mac only:  brew install ffmpeg node
    mkdir -p ~/voice-models && cd ~/voice-models
    curl -fLO https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx
    curl -fLO https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin
    curl -fL https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-whisper-base.en.tar.bz2 | tar xj
    python3 -m venv env && env/bin/pip install kokoro-onnx==0.7.0 sherpa-onnx==2.0.4 soundfile==0.14.0

Then, in this folder, after changing or adding spoken lines:

    ~/voice-models/env/bin/python tools/voice.py ~/voice-models <scene>

The scene is the name of its script without `.js`; without a name, every scene is brought up to date. Only new or changed lines are recorded, and recordings that no script uses are listed. A new scene also needs `<script src="voice/<scene>.js"></script>` in `index.html`.

A second model writes down what it hears in each take, and that is compared with the line as sounds and as numbers. A take that does not match is recorded again. After three takes the line is left out and the command fails: reword the line, or add the word that the voice gets wrong to the table `SAY` in `tools/voice.py`. The table also covers terms that later stories need, such as RoPE and pass^k. To listen to them all:

    ~/voice-models/env/bin/python tools/voice.py ~/voice-models --terms /tmp/terms

## Checking a script against the chapters

    LAB=~/Documents/llm-fundamentals-lab node tools/faithful.js scripts/<name>.js

Run it on every new or changed script, before anything is recorded. Without a name it checks every script. The chapters are not part of this repository, so it needs the lab's folder, and it does not run on GitHub.

- **Numbers.** Each number the viewer hears or reads, doors included, is printed with the chapter line it matches in the sections that `source:` names. Units are converted, so 287 megabytes matches 0.287 GB. A number without a match fails.
- **Computed numbers.** Declare the formula in a comment at the top of the script's file, such as `// computed: 0.60 = 1 - 0.40`. The sum is done again, and its inputs must be in the source sections.
- **Terms.** A term from chapter 12's lookup list, or an abbreviation, fails when it is in neither the glossary nor the source sections. A term also fails when a later story introduces it, which means that the later story's card or a topic names it. The order is the opening, then the machine under every stage, then the four stages.
- **For you to judge.** These are printed and do not fail: a number whose matching line is about something else, whole numbers given to a picture (they can be durations or positions), and words that the source sections do not have.

It does not see numbers that `pictures/` and `widgets/` draw or compute on their own, and it does not judge whether a sentence retells the chapter fairly.

## Putting it online

The folder is already a complete static site: `index.html` is at the top, every path is relative, and `.nojekyll` tells GitHub Pages to serve the files as they are.
To publish it, open the repository's Settings, then Pages, and choose "Deploy from a branch", `main`, `/ (root)`. The address will be `https://<account>.github.io/the-next-token/`.
A published page can be read by anyone, even when the repository is private.

## The plan, and how far it is

The work is planned and tracked as GitHub issues with [amplifactory](https://github.com/rahmansunny071/amplifactory).
A **lane** is one place on the map or one part of the app: a parent issue whose sub-issues are done in order. GitHub shows a progress bar on each.

- [All lanes](https://github.com/rahmansunny071/the-next-token/issues?q=is%3Aissue+label%3Alane), with their progress
- [Waiting for you](https://github.com/rahmansunny071/the-next-token/issues?q=is%3Aopen+label%3Afactory%3Aneeds-maintainer), such as a script to mark up
- `python3 .claude/skills/factory/scripts/queue.py` prints what is current in each lane and what can start

In Claude Code or GitHub Copilot, say "run the factory" to take the next issue, "resume the factory" after you have answered on a pull request, or "brainstorm X into issues" to plan something new.
A story stops twice for you: once with its script, before anything is drawn or recorded, and once to watch it before it is merged.
`CLAUDE.md` holds the rules every agent follows here. `.github/workflows/ci.yml` checks each pull request.

The plan these lanes come from: https://claude.ai/artifact/2z2Jsf9sJbFKUuV255i71V
