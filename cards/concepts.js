// Made by tools/cards.js from chapter 12 of the lab. Do not edit it by hand.
window.CONCEPTS = {
 "themes": [
  {
   "name": "Task effectiveness",
   "question": "What makes the model better at the task?",
   "line": "The model gets better at the task."
  },
  {
   "name": "Training stability",
   "question": "What keeps a run from diverging or stalling?",
   "line": "The run does not diverge or stall."
  },
  {
   "name": "Generalisation",
   "question": "What makes it work on text it has not seen?",
   "line": "The model works on text it has not seen."
  },
  {
   "name": "Data efficiency",
   "question": "How do you learn more from each example and each label?",
   "line": "More learning from each example and each label."
  },
  {
   "name": "Compute efficiency",
   "question": "How do you do the same work with less arithmetic or in less time?",
   "line": "Less arithmetic, or less time, for the same result."
  },
  {
   "name": "Memory efficiency",
   "question": "How do you make a step, or a request, fit?",
   "line": "The same work in fewer bytes."
  },
  {
   "name": "Hyperparameters and tuning",
   "question": "Which dials are there, and what does each do when turned?",
   "line": "The settings you choose, and how to choose them."
  },
  {
   "name": "Control and safety",
   "question": "What keeps the model where you want it?",
   "line": "The model stays where you want it."
  },
  {
   "name": "Measurement: metrics and trust",
   "question": "Which numbers are there, and when can you believe one?",
   "line": "You can believe a number."
  },
  {
   "name": "Serving quality",
   "question": "What decides latency, throughput and cost for many users?",
   "line": "Latency, throughput and cost for many users."
  }
 ],
 "cards": [
  {
   "name": "Self-attention",
   "theme": "Task effectiveness",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In every block of the model, in every forward pass: pretraining, post-training and inference."
    },
    {
     "q": "What does it enable?",
     "a": "Any token can read any earlier token in one step, however far back it is. A recurrent network had to carry that information through every step in between, and lost it."
    },
    {
     "q": "What does it cost?",
     "a": "It is the expensive part. The table of attention weights has one entry per head for every pair of positions, so doubling the sequence length quadruples it. For GPT-2 small at 1,024 tokens that table is about 302 MB over the 12 blocks.",
     "math": [
      "The table of attention weights has <i>n</i> × <i>n</i> entries per head, so doubling the sequence length quadruples it."
     ]
    }
   ],
   "what": "A layer in which every position looks at the other positions and takes in a weighted mix of their vectors. Each position makes a query, every position offers a key and a value, and the match between a query and a key decides how much of that value is taken. The matrices are the query, key and value matrices and the attention output matrix.",
   "math": [
    "The matrices are <i>W</i><sup>Q</sup>, <i>W</i><sup>K</sup>, <i>W</i><sup>V</sup> and <i>W</i><sup>O</sup>."
   ],
   "also": "Compute efficiency: unlike a recurrent network, all positions are computed in parallel.",
   "more": [
    "chapter 2, section 3",
    "chapter 3, the attention term"
   ]
  },
  {
   "name": "Multi-head attention",
   "theme": "Task effectiveness",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "Inside every attention layer."
    },
    {
     "q": "What does it enable?",
     "a": "One head produces one pattern of weights, so it can follow one kind of relationship at a time. Several heads let a token attend to its subject, the previous word and a matching bracket in the same layer."
    },
    {
     "q": "What does it cost?",
     "a": "Nothing in parameters: twelve heads of 64 hold the same number of weights as one head of 768. Each head is narrower, so each can express less."
    }
   ],
   "what": "Attention done several times side by side in one layer, each time with its own small query, key and value projections. GPT-2 small has 12 heads, each of size 64, and together they make up its width of 768.",
   "math": [
    "GPT-2 small has <i>h</i> = 12 heads, each of size <i>d</i><sub>k</sub> = 64, and 12 × 64 = 768 = <i>d</i><sub>model</sub>."
   ],
   "more": [
    "chapter 2, section 4"
   ]
  },
  {
   "name": "Feed-forward network",
   "theme": "Task effectiveness",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In every block, after attention."
    },
    {
     "q": "What does it enable?",
     "a": "Attention only moves information between positions. The feed-forward network is where something is computed from it: the first matrix detects patterns and the second writes the result.",
     "math": [
      "The feed-forward network is where something is computed from it: <i>W</i><sub>1</sub> detects patterns and <i>W</i><sub>2</sub> writes the result."
     ]
    },
    {
     "q": "What does it cost?",
     "a": "It holds about two thirds of a block's weights: 4.7 million of GPT-2 small's 7.1 million per block."
    }
   ],
   "what": "Two matrices applied to each position separately, with a non-linear function between them: the first widens the vector from the model's width to the feed-forward width and the second brings it back. In GPT-2 small that is 768 to 3,072 and back.",
   "math": [
    "Two matrices applied to each position separately, with a non-linear function between them: <i>W</i><sub>1</sub> widens the vector from <i>d</i><sub>model</sub> to <i>d</i><sub>ff</sub> and <i>W</i><sub>2</sub> brings it back."
   ],
   "more": [
    "chapter 2, section 6"
   ]
  },
  {
   "name": "SwiGLU",
   "theme": "Task effectiveness",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In the blocks of current models such as Llama and Qwen. GPT-2 small does not have it."
    },
    {
     "q": "What does it enable?",
     "a": "In a ReLU network one number has to say both whether a feature is present and how strongly. The gate separates the two, which gives better results for the same size."
    },
    {
     "q": "What does it cost?",
     "a": "A third matrix. The hidden width is reduced to keep the parameter count about the same."
    }
   ],
   "what": "A feed-forward network with three matrices in place of two. One path produces a gate between 0 and 1 and the other produces the content, and they are multiplied before the result is written back.",
   "more": [
    "chapter 2, section 13"
   ]
  },
  {
   "name": "Position information: learned table and RoPE",
   "theme": "Task effectiveness",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "The learned table: once, at the input. RoPE: inside every attention layer, on the queries and keys."
    },
    {
     "q": "What does it enable?",
     "a": "Without it, \"dog bites man\" and \"man bites dog\" are the same input."
    },
    {
     "q": "What does it cost?",
     "a": "A learned table fixes the longest input: GPT-2 small cannot read position 1,025. RoPE has no weights and can be stretched to longer inputs, with care."
    }
   ],
   "what": "Attention treats its input as a set, so position has to be supplied. The classical way adds a learned vector for each position to the input: GPT-2 small has a table of 1,024 × 768. RoPE instead rotates each query and key by an angle that depends on its position, so the score between two tokens depends on how far apart they are.",
   "also": "Memory efficiency: RoPE has no parameters, where the table has 786,432.",
   "more": [
    "chapter 2, section 5",
    "chapter 2, section 12",
    "chapter 3, RoPE and context"
   ]
  },
  {
   "name": "Embedding table",
   "theme": "Task effectiveness",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "At the input of every forward pass. The same table is reused at the output."
    },
    {
     "q": "What does it enable?",
     "a": "A token id is a name, not a quantity. The table turns it into a vector that training can shape, so that words used alike end up with similar vectors."
    },
    {
     "q": "What does it cost?",
     "a": "It grows with the vocabulary. In GPT-2 small it is almost a third of the model."
    }
   ],
   "what": "A table with one row per vocabulary entry, each row a vector as long as the model's width. A token id selects its row. GPT-2 small's table is 50,257 × 768, which is 38.6 million numbers.",
   "math": [
    "A table with one row per vocabulary entry, each row a vector of length <i>d</i><sub>model</sub>."
   ],
   "more": [
    "chapter 1, section 7"
   ]
  },
  {
   "name": "Subword tokenization (BPE)",
   "theme": "Task effectiveness",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "Before everything: the tokenizer is trained once, before pretraining, and then used on every input for the life of the model."
    },
    {
     "q": "What does it enable?",
     "a": "Any text can be encoded, because bytes are always available, and common words still cost one token."
    },
    {
     "q": "What does it cost?",
     "a": "Rare words and other languages are cut into many pieces, which costs tokens and context. The vocabulary size sets the size of the embedding table."
    }
   ],
   "what": "Text is cut into pieces that are smaller than words and larger than bytes. The pieces are found by starting from single bytes and repeatedly merging the most frequent adjacent pair.",
   "also": "Compute efficiency: fewer tokens per word means fewer positions to compute.",
   "more": [
    "chapter 1, section 3",
    "pseudocode A1"
   ]
  },
  {
   "name": "The next-token objective",
   "theme": "Task effectiveness",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "Pretraining, and unchanged in SFT."
    },
    {
     "q": "What does it enable?",
     "a": "It turns raw text into a training signal with no labels. To predict the next token well the model has to learn grammar, facts and reasoning."
    },
    {
     "q": "What does it cost?",
     "a": "It teaches the model to continue text, not to answer. That gap is what post-training closes."
    }
   ],
   "what": "The model is trained to give high probability to the token that actually comes next, at every position of every sequence. The loss is the cross-entropy between its prediction and that token.",
   "also": "Data efficiency: every token of raw text is a labelled example.",
   "more": [
    "chapter 3, section 1"
   ]
  },
  {
   "name": "Supervised fine-tuning (SFT)",
   "theme": "Task effectiveness",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "The first stage of post-training."
    },
    {
     "q": "What does it enable?",
     "a": "The model learns the form of an answer: to reply, in the chat format, and to stop."
    },
    {
     "q": "What does it cost?",
     "a": "It can be no better than its demonstrations, and nothing tells it that one answer is better than another."
    }
   ],
   "what": "Training a pretrained model further on demonstrations: conversations in which the assistant's replies are the ones you want. The loss is the same cross-entropy, counted only on the assistant's tokens.",
   "more": [
    "chapter 4, section 2",
    "pseudocode B2"
   ]
  },
  {
   "name": "The chat template",
   "theme": "Task effectiveness",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In SFT when rows are built, and identically at inference when a prompt is built."
    },
    {
     "q": "What does it enable?",
     "a": "The model can tell who is speaking and where a turn ends."
    },
    {
     "q": "What does it cost?",
     "a": "It must match exactly between training and serving. One different marker or space gives a model that trained well and answers strangely."
    }
   ],
   "what": "A fixed way of writing a conversation as one string: a marker before each role, and an end-of-turn token after each turn.",
   "more": [
    "chapter 4, the chat template",
    "pseudocode B1"
   ]
  },
  {
   "name": "Distillation",
   "theme": "Task effectiveness",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "Post-training, when a cheaper model is wanted."
    },
    {
     "q": "What does it enable?",
     "a": "The teacher's full distribution says which wrong answers are nearly right, which is far more information per example than one correct token."
    },
    {
     "q": "What does it cost?",
     "a": "A teacher forward pass for every batch, and the student inherits the teacher's errors."
    }
   ],
   "what": "Training a small model, the student, to match the output probabilities of a large one, the teacher, and not only the correct token.",
   "also": "Compute efficiency: the result is a smaller model that is cheaper to run. Data efficiency: one example carries a whole distribution.",
   "more": [
    "chapter 4, section 4",
    "pseudocode B4"
   ]
  },
  {
   "name": "The policy gradient",
   "theme": "Task effectiveness",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "Reinforcement learning in post-training. PPO and GRPO are both built on it."
    },
    {
     "q": "What does it enable?",
     "a": "The model can learn from any score a person or a program can give, including for answers better than any demonstration."
    },
    {
     "q": "What does it cost?",
     "a": "Each estimate is noisy, and responses have to be generated during training, which is the slow part."
    }
   ],
   "what": "A way to learn from a score when there is no correct answer to copy. The model writes a response, the response is scored, and the probability of that response is raised if the score was above average and lowered if below.",
   "more": [
    "chapter 5, section 2"
   ]
  },
  {
   "name": "DPO",
   "theme": "Task effectiveness",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "Post-training, after SFT."
    },
    {
     "q": "What does it enable?",
     "a": "The model learns a preference for better answers with no reward model, no value model and no generation during training."
    },
    {
     "q": "What does it cost?",
     "a": "It learns only from the fixed set of pairs and never sees its own outputs."
    }
   ],
   "what": "Direct preference optimisation. A loss that takes pairs of responses, one preferred and one rejected, and raises the first relative to the second, measured against a frozen reference model.",
   "also": "Compute efficiency: four forward passes per row and nothing generated.",
   "more": [
    "chapter 5, section 4",
    "pseudocode B8"
   ]
  },
  {
   "name": "GRPO",
   "theme": "Task effectiveness",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "Post-training of reasoning models, on problems whose answers a program can check."
    },
    {
     "q": "What does it enable?",
     "a": "Learning from an exact reward with no value model."
    },
    {
     "q": "What does it cost?",
     "a": "A group in which every response gets the same score teaches nothing, and generation dominates the run's time."
    }
   ],
   "what": "Group relative policy optimisation. For each prompt the model writes a group of responses, a checker scores them, and each response is pushed up or down by how its score compares with the group's average.",
   "also": "Memory efficiency: one network fewer than PPO.",
   "more": [
    "chapter 5, GRPO",
    "pseudocode B9"
   ]
  },
  {
   "name": "Reasoning tokens and test-time compute",
   "theme": "Task effectiveness",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "It emerges in reinforcement learning. It is used at inference."
    },
    {
     "q": "What does it enable?",
     "a": "Quality can be bought per request, by letting the model think longer, with no retraining."
    },
    {
     "q": "What does it cost?",
     "a": "Every thinking token is generated and paid for like any other."
    }
   ],
   "what": "A model trained on checkable problems learns to write out its working before its answer. The length of that working can then be set at inference.",
   "also": "Serving quality: longer replies raise latency and cost per request.",
   "more": [
    "chapter 5, what comes out"
   ]
  },
  {
   "name": "Mixture of experts",
   "theme": "Task effectiveness",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In the blocks of some large models. GPT-2 small and Qwen3-4B do not use it."
    },
    {
     "q": "What does it enable?",
     "a": "More parameters, and so more capacity, without more arithmetic per token."
    },
    {
     "q": "What does it cost?",
     "a": "All the experts must be held in memory, and the router is hard to train evenly."
    }
   ],
   "what": "The feed-forward network of a block is replaced by several, the experts, and a small router sends each token to a few of them.",
   "also": "Compute efficiency: only the chosen experts are computed for a token.",
   "more": [
    "chapter 2, section 16"
   ]
  },
  {
   "name": "Initialisation",
   "theme": "Training stability",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "Once, when the model is built, before the first step of pretraining."
    },
    {
     "q": "What does it fix?",
     "a": "The first forward pass gives sensible numbers and the first loss is close to the log of the vocabulary's size, which is 10.8 for GPT-2 small.",
     "math": [
      "The first forward pass gives sensible numbers and the first loss is close to log <i>V</i>, which is 10.8 for GPT-2 small."
     ]
    },
    {
     "q": "What does it cost?",
     "a": "Nothing at run time. Too large and the first loss is far above the log of the vocabulary's size. Too small and the gradient vanishes.",
     "math": [
      "Too large and the first loss is far above log <i>V</i>."
     ]
    }
   ],
   "what": "The random values given to every weight before the first step. They are drawn small, with a spread chosen so that a vector keeps about the same size as it passes through a layer.",
   "more": [
    "chapter 3, before the first step",
    "pseudocode A4"
   ]
  },
  {
   "name": "Residual connections",
   "theme": "Training stability",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "Around the attention part and around the feed-forward part of every block."
    },
    {
     "q": "What does it fix?",
     "a": "The gradient has a direct path from the loss back to every layer, so it does not shrink to nothing on the way. Without it, deep networks trained worse than shallow ones."
    },
    {
     "q": "What does it cost?",
     "a": "Nothing in parameters. The input and output of every part must have the same width."
    }
   ],
   "what": "Each part of a block adds its output to its input, in place of replacing it. The vector that runs through the model and collects these additions is the residual stream.",
   "also": "Task effectiveness: it is what makes a model of many layers possible at all.",
   "more": [
    "chapter 2, section 7",
    "chapter 0, section 6"
   ]
  },
  {
   "name": "Normalisation: LayerNorm and RMSNorm",
   "theme": "Training stability",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "Before the attention part and before the feed-forward part of every block in current models, and once more before the output. GPT-2 small uses LayerNorm, Llama and Qwen use RMSNorm."
    },
    {
     "q": "What does it fix?",
     "a": "A layer's weights are tuned to inputs of a certain size. Without this the size drifts from layer to layer and the run becomes unstable."
    },
    {
     "q": "What does it cost?",
     "a": "A small amount of arithmetic per layer, and a few weights: 2 × 768 per LayerNorm in GPT-2 small."
    }
   ],
   "what": "A step that rescales each token's vector to a standard size before a layer reads it. LayerNorm subtracts the mean and divides by the spread. RMSNorm only divides by the size, which is cheaper and works as well.",
   "more": [
    "chapter 2, section 8",
    "chapter 2, section 11"
   ]
  },
  {
   "name": "Pre-norm",
   "theme": "Training stability",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "The layout of every block in GPT-2 and later models."
    },
    {
     "q": "What does it fix?",
     "a": "The residual stream stays an unbroken sum from input to output, so the gradient highway is clean. Deep models train without a long, delicate warm-up."
    },
    {
     "q": "What does it cost?",
     "a": "One extra normalisation is needed at the very end."
    }
   ],
   "what": "Placing the normalisation at the input of each part of a block, off the residual stream, where the 2017 design placed it on the stream after each addition.",
   "more": [
    "chapter 2, pre-norm"
   ]
  },
  {
   "name": "Dividing attention scores by the square root of the key size",
   "theme": "Training stability",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "Inside every attention head, between the dot product and the softmax."
    },
    {
     "q": "What does it fix?",
     "a": "A dot product of a query and a key grows with the key size. Large scores push the softmax to put everything on one token, where its gradient is nearly zero.",
     "math": [
      "A dot product of two vectors of length <i>d</i><sub>k</sub> grows with <i>d</i><sub>k</sub>."
     ]
    },
    {
     "q": "What does it cost?",
     "a": "Nothing."
    }
   ],
   "what": "Before the softmax, every attention score is divided by the square root of the key size. For GPT-2 small that is the square root of 64, which is 8.",
   "math": [
    "Before the softmax, every attention score is divided by √<i>d</i><sub>k</sub>.",
    "For GPT-2 small that is √64 = 8."
   ],
   "more": [
    "chapter 2, why divide"
   ]
  },
  {
   "name": "Computing the loss without overflow (log-sum-exp)",
   "theme": "Training stability",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In the loss, at the end of every forward pass in training."
    },
    {
     "q": "What does it fix?",
     "a": "A logit of 100 has an exponential too large to store. Subtracting the largest logit first means no number in the calculation exceeds 1."
    },
    {
     "q": "What does it cost?",
     "a": "Nothing."
    }
   ],
   "what": "The cross-entropy is computed straight from the logits, by subtracting the largest logit before taking exponentials, and never by forming the probabilities first.",
   "more": [
    "chapter 3, computing it without overflowing"
   ]
  },
  {
   "name": "Gradient clipping",
   "theme": "Training stability",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "Between the backward pass and the update, in pretraining, SFT and reinforcement learning."
    },
    {
     "q": "What does it fix?",
     "a": "Exploding gradients. Now and then a batch gives a gradient hundreds of times larger than usual, and one such step can undo thousands of good ones."
    },
    {
     "q": "What does it cost?",
     "a": "A limit set too low clips every step, and the run learns slowly."
    }
   ],
   "what": "After the backward pass, the length of the whole gradient is measured. If it exceeds a limit, the gradient is scaled down to that limit. Its direction is unchanged.",
   "more": [
    "chapter 3, gradient clipping",
    "pseudocode A3"
   ]
  },
  {
   "name": "Momentum: Adam's first average, m",
   "title": "Momentum: Adam's first average",
   "theme": "Training stability",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In the update of every step. The average is created once, at zero, and carried from step to step.",
     "math": [
      "<i>m</i> is created once, at zero, and carried from step to step."
     ]
    },
    {
     "q": "What does it fix?",
     "a": "One batch's gradient is noisy and points a little differently each time. The average cancels the noise and keeps the direction the batches agree on."
    },
    {
     "q": "What does it cost?",
     "a": "One extra number per weight: 0.5 GB for GPT-2 small at 4 bytes each."
    }
   ],
   "what": "For every weight, the optimiser keeps a running average of its recent gradients. The update follows this average, not the latest gradient. A setting, usually 0.9, says how much of the old average is kept at each step.",
   "math": [
    "For every weight, the optimiser keeps a running average of its recent gradients, written <i>m</i>.",
    "The update follows <i>m</i>, not the latest gradient.",
    "The setting β<sub>1</sub>, usually 0.9, says how much of the old average is kept at each step."
   ],
   "also": "Memory efficiency: it is 4 of the 16 bytes per parameter of training state.",
   "more": [
    "chapter 3, the update"
   ]
  },
  {
   "name": "The adaptive scale: Adam's second average, v",
   "title": "The adaptive scale: Adam's second average",
   "theme": "Training stability",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In the update of every step, alongside the momentum.",
     "math": [
      "In the update of every step, alongside <i>m</i>."
     ]
    },
    {
     "q": "What does it fix?",
     "a": "Weights in different parts of the model have gradients of very different sizes. Dividing by the square root of this average gives each weight a step suited to its own gradients, so one learning rate serves all of them.",
     "math": [
      "Dividing by √<i>v</i> gives each weight a step suited to its own gradients, so one learning rate serves all of them."
     ]
    },
    {
     "q": "What does it cost?",
     "a": "Another number per weight: another 0.5 GB for GPT-2 small."
    }
   ],
   "what": "For every weight, a running average of its recent <em>squared</em> gradients. Each weight's step is divided by the square root of this average. A setting, usually 0.999, gives it a memory of about 1,000 steps.",
   "math": [
    "For every weight, a running average of its recent <em>squared</em> gradients, written <i>v</i>.",
    "Each weight's step is divided by √<i>v</i>.",
    "The setting β<sub>2</sub>, usually 0.999, gives it a memory of about 1,000 steps."
   ],
   "also": "Memory efficiency: it is 4 more of the 16 bytes per parameter.",
   "more": [
    "chapter 3, the update"
   ]
  },
  {
   "name": "Bias correction",
   "theme": "Training stability",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In the update. It matters only in the first hundreds of steps."
    },
    {
     "q": "What does it fix?",
     "a": "The momentum and the adaptive scale start at zero, so early on they are far smaller than the true averages. Uncorrected, the first steps would be the wrong size.",
     "math": [
      "<i>m</i> and <i>v</i> start at zero, so early on they are far smaller than the true averages."
     ]
    },
    {
     "q": "What does it cost?",
     "a": "Nothing."
    }
   ],
   "what": "A correction applied to the momentum and the adaptive scale in the first steps, which divides each by how much of it has been filled in so far.",
   "math": [
    "A correction applied to <i>m</i> and <i>v</i> in the first steps, which divides each by how much of it has been filled in so far."
   ],
   "more": [
    "chapter 3, the update"
   ]
  },
  {
   "name": "Warm-up",
   "theme": "Training stability",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In the update, when the schedule sets the learning rate for the step. Pretraining uses thousands of steps. SFT and reinforcement learning use a few percent of a short run."
    },
    {
     "q": "What does it fix?",
     "a": "In the first steps the momentum and the adaptive scale have seen too few gradients to be good estimates, so the update is badly aimed. Small steps while they settle keep the run from diverging at the start.",
     "math": [
      "In the first steps the momentum <i>m</i> and the adaptive scale <i>v</i> have seen too few gradients to be good estimates, so the update is badly aimed."
     ]
    },
    {
     "q": "What does it cost?",
     "a": "A few early steps that learn slowly. Too short and the run can diverge. Too long and steps are wasted."
    }
   ],
   "what": "The learning rate is raised from near zero to its full value over the first steps of a run.",
   "also": "Hyperparameters and tuning: its length is a setting.",
   "more": [
    "chapter 3, the learning rate schedule",
    "pseudocode A3, step 9"
   ]
  },
  {
   "name": "The learning rate schedule",
   "theme": "Training stability",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In the update of every step."
    },
    {
     "q": "What does it fix?",
     "a": "Large steps are right early, when the weights are far from good. Late in the run they make the weights bounce around a good point without settling on it."
    },
    {
     "q": "What does it cost?",
     "a": "The total number of steps must be known in advance, so that the curve ends in the right place."
    }
   ],
   "what": "A rule that changes the learning rate over the run: up during warm-up, then down along a curve, usually a cosine, to a small value at the end.",
   "also": "Hyperparameters and tuning: its shape and end value are settings.",
   "more": [
    "chapter 3, the learning rate schedule"
   ]
  },
  {
   "name": "The baseline and the advantage",
   "theme": "Training stability",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In every policy-gradient step, between scoring the responses and forming the loss."
    },
    {
     "q": "What does it fix?",
     "a": "Without it, every response with a positive reward is pushed up, and the useful signal is a small difference inside a large common push. The estimate is right on average and extremely noisy."
    },
    {
     "q": "What does it cost?",
     "a": "The average has to be estimated: by a value model in PPO, or by the group's mean in GRPO."
    }
   ],
   "what": "In reinforcement learning, the average reward the model usually gets on a prompt is subtracted from each response's reward. What is left is the advantage: how much better or worse than usual this response was.",
   "more": [
    "chapter 5, the baseline"
   ]
  },
  {
   "name": "PPO's clipped ratio",
   "theme": "Training stability",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In the training passes of every PPO and GRPO iteration."
    },
    {
     "q": "What does it fix?",
     "a": "A batch of samples can be used for several gradient steps without one noisy advantage multiplying a token's probability many times over."
    },
    {
     "q": "What does it cost?",
     "a": "Progress per iteration is capped."
    }
   ],
   "what": "For each token, the ratio of its probability under the current policy to its probability when the batch was sampled. The loss stops rewarding a move once the ratio leaves the clip range, about 0.8 to 1.2.",
   "math": [
    "The loss stops rewarding a move once the ratio leaves the range 1 − ε to 1 + ε, with ε about 0.2."
   ],
   "also": "Control and safety: it limits how far one iteration can move the policy. Compute efficiency: it lets expensive samples be reused.",
   "more": [
    "chapter 5, why PPO",
    "pseudocode B7"
   ]
  },
  {
   "name": "Zero start for LoRA's B",
   "title": "Zero start for LoRA's second matrix",
   "theme": "Training stability",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "When the adapter is created, before the first fine-tuning step."
    },
    {
     "q": "What does it fix?",
     "a": "The adapted model starts out computing exactly what the pretrained model computes. Training moves away from a model that works, a little at a time."
    },
    {
     "q": "What does it cost?",
     "a": "Nothing. If both were zero neither could ever learn. If both were random, noise would be added to every layer from the first step."
    }
   ],
   "what": "In a LoRA adapter, the first matrix starts as small random numbers and the second starts as all zeros, so their product is zero.",
   "math": [
    "In a LoRA adapter, <i>A</i> starts as small random numbers and <i>B</i> starts as all zeros, so their product is zero."
   ],
   "more": [
    "chapter 4, section 3",
    "pseudocode B3"
   ]
  },
  {
   "name": "Weight decay",
   "theme": "Generalisation",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In the update of every step. Light in pretraining, raised in fine-tuning if the model memorises."
    },
    {
     "q": "What does it fix?",
     "a": "Memorising tends to need large weights. A steady pull toward small ones makes the model prefer simpler fits."
    },
    {
     "q": "What does it cost?",
     "a": "Too much and the model cannot fit the training data either."
    }
   ],
   "what": "At every update, each weight is also pulled a small fraction of the way toward zero. In AdamW this pull is applied separately from the gradient step, and only to the weight matrices.",
   "also": "Hyperparameters and tuning: its strength is a setting.",
   "more": [
    "chapter 3, regularisers"
   ]
  },
  {
   "name": "Dropout",
   "theme": "Generalisation",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In the forward pass, in training only. Large pretraining runs set it to 0. GPT-2 small used 0.1. It comes back in fine-tuning on small datasets."
    },
    {
     "q": "What does it fix?",
     "a": "No single unit can be relied on, so the model cannot store one training example in one narrow path."
    },
    {
     "q": "What does it cost?",
     "a": "It adds noise, so training is slower, and it is wasted where there is nothing to overfit."
    }
   ],
   "what": "During training, a random share of the numbers in a layer's output is set to zero, a different share each time. At inference nothing is dropped.",
   "more": [
    "chapter 3, the forward pass"
   ]
  },
  {
   "name": "Label smoothing",
   "theme": "Generalisation",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In the loss, in training. Common in the 2017 translation models, rarely used for language models today."
    },
    {
     "q": "What does it fix?",
     "a": "The model is not pushed to be fully certain, which would need its logits to grow without limit."
    },
    {
     "q": "What does it cost?",
     "a": "The loss can no longer reach zero, and the model's stated confidence is distorted."
    }
   ],
   "what": "The target is changed from all of the probability on the correct token to slightly less than all, with the rest spread over the other tokens.",
   "more": [
    "chapter 3, the forward pass"
   ]
  },
  {
   "name": "Early stopping, and few passes",
   "theme": "Generalisation",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "Across a fine-tuning run. Pretraining instead runs a planned number of steps, because each token is seen about once."
    },
    {
     "q": "What does it fix?",
     "a": "After a few passes the training loss keeps falling while the held-out loss turns up. That is the model memorising rows."
    },
    {
     "q": "What does it cost?",
     "a": "Some data has to be held out, and it is not trained on."
    }
   ],
   "what": "The loss on held-out data is measured during the run, and the checkpoint where it was lowest is the one kept. In SFT that usually means two to five passes over the data.",
   "more": [
    "chapter 3, when to stop",
    "chapter 4, the SFT settings"
   ]
  },
  {
   "name": "Deduplication",
   "theme": "Generalisation",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In the data pipeline, before pretraining."
    },
    {
     "q": "What does it fix?",
     "a": "A document seen hundreds of times is memorised word for word, and copies of test questions leak into training."
    },
    {
     "q": "What does it cost?",
     "a": "Compute, since comparing every pair of documents is impossible at scale and a hashing trick is needed."
    }
   ],
   "what": "Exact and near copies of documents are removed from the training data.",
   "also": "Compute efficiency: no compute is spent on repeats. Measurement: metrics and trust: it removes leaked test items.",
   "more": [
    "chapter 3, deduplication",
    "pseudocode A2"
   ]
  },
  {
   "name": "A low learning rate in fine-tuning",
   "theme": "Generalisation",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In every fine-tuning update."
    },
    {
     "q": "What does it fix?",
     "a": "Catastrophic forgetting: large steps overwrite what pretraining stored, and the model loses abilities it had while gaining the new one."
    },
    {
     "q": "What does it cost?",
     "a": "The run needs more steps to learn the new behaviour."
    }
   ],
   "what": "SFT uses a learning rate about ten times lower than pretraining when all weights are trained.",
   "also": "Hyperparameters and tuning: it is the first setting to tune.",
   "more": [
    "chapter 4, the SFT settings"
   ]
  },
  {
   "name": "Pretraining on raw text",
   "theme": "Data efficiency",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "It is the first phase, and everything after starts from its weights."
    },
    {
     "q": "What does it enable?",
     "a": "A few thousand demonstrations are enough to teach a pretrained model a task. The same rows would teach a randomly initialised model almost nothing."
    },
    {
     "q": "What does it cost?",
     "a": "The pretraining run itself, which is by far the largest cost in the model's life."
    }
   ],
   "what": "The model is first trained on a very large amount of unlabelled text, and only afterwards on a small amount of labelled data.",
   "more": [
    "chapter 3, section 1",
    "chapter 4, section 1"
   ]
  },
  {
   "name": "Teacher forcing",
   "theme": "Data efficiency",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In every forward pass of pretraining and SFT."
    },
    {
     "q": "What does it enable?",
     "a": "Every position is a training example. A sequence of 1,024 tokens gives GPT-2 small 1,024 predictions to learn from, for the price of one pass."
    },
    {
     "q": "What does it cost?",
     "a": "In training the model never sees its own mistakes, so at inference one early mistake can lead it somewhere it was never trained on."
    }
   ],
   "what": "In training, the model is given the true earlier tokens at every position, not its own earlier predictions. With the causal mask, one sequence then gives as many predictions as it has tokens, in one forward pass.",
   "math": [
    "With the causal mask, one sequence of <i>n</i> tokens then gives <i>n</i> predictions in one forward pass."
   ],
   "also": "Compute efficiency: all positions are computed in parallel.",
   "more": [
    "chapter 3, teacher forcing"
   ]
  },
  {
   "name": "Preference pairs",
   "theme": "Data efficiency",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "Collected after SFT. Used to train a reward model, or directly by DPO."
    },
    {
     "q": "What does it enable?",
     "a": "Judging which of two answers is better takes seconds and raters mostly agree. Writing the ideal answer takes far longer and no two experts write the same one."
    },
    {
     "q": "What does it cost?",
     "a": "A comparison says less than a written answer, so many are needed, and raters disagree on a share of them."
    }
   ],
   "what": "A training example made of a prompt and two responses, with a mark for which one people preferred. The Bradley-Terry model turns such marks into a loss.",
   "more": [
    "chapter 5, section 1"
   ]
  },
  {
   "name": "The reward model",
   "theme": "Data efficiency",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "Trained after SFT, then used to score responses during PPO."
    },
    {
     "q": "What does it enable?",
     "a": "A fixed number of human comparisons becomes a scorer that can be asked about any response, any number of times, with no person involved."
    },
    {
     "q": "What does it cost?",
     "a": "It is wrong somewhere, and a policy trained against it will find where."
    }
   ],
   "what": "A copy of the language model whose output layer is replaced by one that gives a single number. It is trained on preference pairs to give the preferred response the higher score.",
   "also": "Control and safety: its mistakes are what reward hacking exploits.",
   "more": [
    "chapter 5, training a reward model",
    "pseudocode B6"
   ]
  },
  {
   "name": "A model as the judge (RLAIF)",
   "theme": "Data efficiency",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In post-training, to produce preference data, and in evaluation, to grade answers."
    },
    {
     "q": "What does it enable?",
     "a": "Labels become nearly free and available at any scale."
    },
    {
     "q": "What does it cost?",
     "a": "The judge's own biases: it favours the first response shown, longer ones, and text like its own. If it shares the trained model's blind spots it cannot correct them."
    }
   ],
   "what": "The human rater is replaced by a strong model, which is shown two responses and asked which is better, often against a written list of principles.",
   "also": "Measurement: metrics and trust: the same judge is used as a grader in evaluation.",
   "more": [
    "chapter 5, section 5",
    "chapter 8, section 4"
   ]
  },
  {
   "name": "Verifiable rewards",
   "theme": "Data efficiency",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In reinforcement learning for reasoning models, and to filter synthetic data."
    },
    {
     "q": "What does it enable?",
     "a": "No labels at all are needed, and the reward is exact."
    },
    {
     "q": "What does it cost?",
     "a": "It exists only for tasks a program can check, and a careless checker pays for answers that do not solve the task."
    }
   ],
   "what": "A reward computed by a program: the answer matches the key, the code passes its tests, the proof checks.",
   "also": "Control and safety: an exact reward leaves less to exploit.",
   "more": [
    "chapter 5, rewards a program can check"
   ]
  },
  {
   "name": "Synthetic data and rejection sampling",
   "theme": "Data efficiency",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "Post-training, to build or extend a fine-tuning set."
    },
    {
     "q": "What does it enable?",
     "a": "Training data at a scale no team of writers could produce, and every kept example is known to be correct."
    },
    {
     "q": "What does it cost?",
     "a": "The data inherits the habits of the model that wrote it, and easy problems dominate unless the number kept per problem is capped."
    }
   ],
   "what": "A model writes many attempts at each problem, a checker or a filter keeps the good ones, and those become SFT data.",
   "more": [
    "chapter 4, synthetic data",
    "pseudocode B5"
   ]
  },
  {
   "name": "In-batch negatives",
   "theme": "Data efficiency",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In every step of contrastive training."
    },
    {
     "q": "What does it enable?",
     "a": "A batch of pairs gives every query a wrong answer from each of the other pairs to tell apart, with no labelling of negatives.",
     "math": [
      "A batch of <i>N</i> pairs gives every query <i>N</i> − 1 wrong answers to tell apart, with no labelling of negatives."
     ]
    },
    {
     "q": "What does it cost?",
     "a": "Another document in the batch sometimes does answer the query, and the model is punished for saying so."
    }
   ],
   "what": "In contrastive training of an embedding model, each query is paired with its own document, and the documents of the other queries in the batch serve as the wrong answers.",
   "more": [
    "chapter 5, section 8",
    "pseudocode B10"
   ]
  },
  {
   "name": "Batching",
   "theme": "Compute efficiency",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "Pretraining and fine-tuning: when the data is cut into batches, before the forward pass. Reinforcement learning: when groups of responses are sampled. Inference: at every decode step, in the serving loop."
    },
    {
     "q": "What does it enable?",
     "a": "Each weight matrix is read from memory once and used for every sequence. In serving, GPT-2 small on the lab's reference accelerator produces about 10,500 tokens per second at a batch of 1 and about 65,900 at a batch of 32."
    },
    {
     "q": "What does it cost?",
     "a": "Memory for activations and logits grows with the batch: for GPT-2 small in training, about 0.4 GB at a batch of 1 and about 12 GB at a batch of 32. In serving, each user's tokens arrive more slowly: 0.096 ms per token becomes 0.49 ms."
    }
   ],
   "what": "Several sequences are run through the model in one forward pass, in place of one at a time. Their token vectors are stacked, and each weight matrix, such as the query matrix, is multiplied against all of them at once.",
   "math": [
    "Their token vectors are stacked, and each weight matrix, such as <i>W</i><sup>Q</sup>, is multiplied against all of them at once."
   ],
   "also": "Training stability: a larger batch gives a less noisy gradient. Serving quality: continuous batching is how a server forms its batches.",
   "more": [
    "chapter 3, batch size",
    "chapter 7, section 5"
   ]
  },
  {
   "name": "The KV cache",
   "theme": "Compute efficiency",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "At inference, in decode: filled during prefill and extended by one token per step."
    },
    {
     "q": "What does it enable?",
     "a": "Without it, producing each new token would re-run the whole sequence, and the token-passes for a reply would grow with the square of its length. With it, each new token costs one.",
     "math": [
      "Without it, producing each new token would re-run the whole sequence, and a reply of <i>n</i> tokens would cost on the order of <i>n</i><sup>2</sup> token-passes."
     ]
    },
    {
     "q": "What does it cost?",
     "a": "Memory that grows with every token for every user: 36 KiB per token for GPT-2 small, so about 36 MB for one full sequence of 1,024 tokens."
    }
   ],
   "what": "During generation, each layer stores the key and value vectors of every token already processed, so that a new token computes only its own and reads the rest.",
   "also": "Serving quality: its size decides how many users fit on a device.",
   "more": [
    "chapter 7, section 3",
    "pseudocode C1"
   ]
  },
  {
   "name": "Mixed precision",
   "theme": "Compute efficiency",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In every training step."
    },
    {
     "q": "What does it enable?",
     "a": "About half the memory for activations and about twice the speed, on hardware built for it."
    },
    {
     "q": "What does it cost?",
     "a": "Care in one place: an update much smaller than the weight would round away in 16 bits, which is why the weights being updated stay in 32."
    }
   ],
   "what": "The forward and backward passes are computed in 16-bit numbers, while the weights that are updated, and the loss, are kept in 32 bits.",
   "also": "Memory efficiency: activations take half the bytes.",
   "more": [
    "chapter 3, section 8"
   ]
  },
  {
   "name": "Packing",
   "theme": "Compute efficiency",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In the data pipeline, before pretraining."
    },
    {
     "q": "What does it enable?",
     "a": "With padding, short documents leave much of each batch empty, and the empty positions are still computed."
    },
    {
     "q": "What does it cost?",
     "a": "A sequence can begin in the middle of one document and end in the middle of another."
    }
   ],
   "what": "Documents are joined end to end into one stream and cut into sequences of the full length, so every position holds a real token.",
   "more": [
    "chapter 3, packing"
   ]
  },
  {
   "name": "Scaling laws",
   "theme": "Compute efficiency",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "Before a pretraining run, when its size is planned."
    },
    {
     "q": "What does it enable?",
     "a": "A fixed budget is spent in the proportion that gives the lowest loss, in place of a model too large for its data or the reverse."
    },
    {
     "q": "What does it cost?",
     "a": "The rules are fitted on small runs and trusted on large ones, and they predict loss, not usefulness."
    }
   ],
   "what": "Measured rules for how the loss falls as the model, the data and the compute grow, and for how to divide a compute budget between a larger model and more data.",
   "also": "Hyperparameters and tuning: model size and data size are the largest settings of all.",
   "more": [
    "chapter 3, section 5"
   ]
  },
  {
   "name": "Distributed training",
   "theme": "Compute efficiency",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "Pretraining of any large model. GPT-2 small does not need it: its 2.0 GB of training state fits on one device."
    },
    {
     "q": "What does it enable?",
     "a": "A run that would take years on one device finishes in weeks, and a model whose state exceeds one device can be trained at all."
    },
    {
     "q": "What does it cost?",
     "a": "Time spent sending gradients and activations between devices, and much more that can fail."
    }
   ],
   "what": "The work of one training step is split over many devices: each takes a share of the batch, or a share of the model, or a share of the training state.",
   "also": "Memory efficiency: sharding spreads the training state over devices.",
   "more": [
    "chapter 3, section 9"
   ]
  },
  {
   "name": "Speculative decoding",
   "theme": "Compute efficiency",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "At inference, in decode."
    },
    {
     "q": "What does it enable?",
     "a": "Several tokens per pass of the large model, with exactly the output the large model would have produced alone."
    },
    {
     "q": "What does it cost?",
     "a": "A second model in memory, and wasted work whenever proposals are rejected."
    }
   ],
   "what": "A small model proposes several tokens, and the large model checks all of them in one forward pass, keeping the ones it agrees with.",
   "also": "Serving quality: it lowers the time per output token.",
   "more": [
    "chapter 7, section 9",
    "pseudocode C6"
   ]
  },
  {
   "name": "Storing the teacher's or the reference's outputs",
   "theme": "Compute efficiency",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In distillation, for the teacher. In DPO, for the reference's log-probabilities."
    },
    {
     "q": "What does it enable?",
     "a": "One model's forward passes disappear from every training step, and the model itself need not be in memory."
    },
    {
     "q": "What does it cost?",
     "a": "Disk space, and the data can no longer be changed or augmented during training."
    }
   ],
   "what": "A frozen model's outputs never change, so they are computed once before training and saved, in place of being recomputed on every step.",
   "also": "Memory efficiency: the frozen model leaves memory.",
   "more": [
    "chapter 4, what a distillation step costs",
    "chapter 5, DPO's step"
   ]
  },
  {
   "name": "Gradient accumulation",
   "theme": "Memory efficiency",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In the training step: the backward pass is run several times before the gradients are zeroed."
    },
    {
     "q": "What does it fix?",
     "a": "A batch that does not fit in memory. GPT-2 small at a batch of 32 needs about 14 GB. Four batches of 8 give the same update with about a quarter of the activations held at once."
    },
    {
     "q": "What does it cost?",
     "a": "Time: the small batches run one after another. The result is unchanged."
    }
   ],
   "what": "Several small batches are run one after another, and their gradients are added up before a single update. The result is the gradient of one large batch.",
   "more": [
    "chapter 3, gradient accumulation",
    "pseudocode A3"
   ]
  },
  {
   "name": "Activation checkpointing",
   "theme": "Memory efficiency",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In training, around each block."
    },
    {
     "q": "What does it fix?",
     "a": "Activations are what fill memory in training, and they must be held until the backward pass has used them. This keeps one block's worth at a time."
    },
    {
     "q": "What does it cost?",
     "a": "Roughly one extra forward pass per step."
    }
   ],
   "what": "During the forward pass only the input to each block is kept. When the backward pass reaches a block, the block's forward pass is run again to rebuild what was thrown away.",
   "more": [
    "chapter 3, what the step costs in memory"
   ]
  },
  {
   "name": "Weight tying",
   "theme": "Memory efficiency",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In the model's design. All five models in the lab do it."
    },
    {
     "q": "What does it fix?",
     "a": "A second matrix of the size of the embedding table. For GPT-2 small that would be another 38.6 million weights, on top of 124 million.",
     "math": [
      "A second <i>V</i> × <i>d</i><sub>model</sub> matrix."
     ]
    },
    {
     "q": "What does it cost?",
     "a": "The input and output meanings of a token are forced to share one vector."
    }
   ],
   "what": "The output layer, which turns the final vector into one score per vocabulary entry, reuses the embedding table in place of having a matrix of its own.",
   "more": [
    "chapter 1, the same table at the other end"
   ]
  },
  {
   "name": "LoRA",
   "theme": "Memory efficiency",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In post-training: SFT, DPO and reinforcement learning on large models."
    },
    {
     "q": "What does it enable?",
     "a": "A frozen weight needs no gradient, no momentum and no adaptive scale, and can be held in 16 bits: 2 bytes in place of 16. For GPT-2 small at rank 16 on every matrix, 2.65 million numbers are trained in place of 124 million.",
     "math": [
      "A frozen weight needs no gradient, no <i>m</i> and no <i>v</i>, and can be held in 16 bits: 2 bytes in place of 16."
     ]
    },
    {
     "q": "What does it cost?",
     "a": "The change to each matrix is limited to the adapter's rank, which can be too little for a task far from what the model knows.",
     "math": [
      "The change to each matrix is limited to rank <i>r</i>, which can be too little for a task far from what the model knows."
     ]
    }
   ],
   "what": "The pretrained weights are frozen. Beside each chosen matrix, two small matrices are trained: the first goes from the size of the input to the rank, and the second from the rank to the size of the output. Their product is added to what the chosen matrix computes.",
   "math": [
    "Beside each chosen matrix <i>W</i><sub>0</sub>, two small matrices are trained: <i>A</i> of shape <i>d</i><sub>in</sub> × <i>r</i> and <i>B</i> of shape <i>r</i> × <i>d</i><sub>out</sub>.",
    "Their product is added to what <i>W</i><sub>0</sub> computes."
   ],
   "also": "Generalisation: the low rank limits how much can be memorised. Serving quality: one base model can serve many adapters.",
   "more": [
    "chapter 4, section 3",
    "pseudocode B3"
   ]
  },
  {
   "name": "Quantisation",
   "theme": "Memory efficiency",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "After all training is finished and any adapter is merged, before serving. The exception is QLoRA, which quantises the frozen base during fine-tuning."
    },
    {
     "q": "What does it enable?",
     "a": "The model fits on a smaller device. Decode is also faster, because the time to produce a token is set by how many bytes of weights are read: for GPT-2 small, 0.25 GB per token becomes about 0.07 GB."
    },
    {
     "q": "What does it cost?",
     "a": "Quality, and unevenly. Average scores hold while arithmetic and code can get worse."
    }
   ],
   "what": "Each weight is stored in fewer bits, for example 4 in place of 16, by rounding it to one of a small set of values.",
   "also": "Compute efficiency: fewer bytes are read per token. Serving quality: lower cost per token.",
   "more": [
    "chapter 7, section 7",
    "pseudocode C5"
   ]
  },
  {
   "name": "Grouped-query attention (GQA)",
   "theme": "Memory efficiency",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In the attention layers of current models. GPT-2 small does not use it: its 12 heads each have their own keys and values."
    },
    {
     "q": "What does it enable?",
     "a": "The KV cache stores keys and values, so fewer key and value heads means a smaller cache: four times smaller for Qwen3-4B."
    },
    {
     "q": "What does it cost?",
     "a": "A little less freedom for each head, which in practice costs almost no quality."
    }
   ],
   "what": "Several query heads share one key head and one value head. Qwen3-4B has 32 query heads and 8 key and value heads.",
   "also": "Serving quality: more users fit in the same memory.",
   "more": [
    "chapter 7, sharing keys and values"
   ]
  },
  {
   "name": "Attention that stores no n × n table",
   "theme": "Memory efficiency",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In the attention layers, in training and inference at long sequence lengths."
    },
    {
     "q": "What does it fix?",
     "a": "The attention weights are the one tensor that quadruples when the length doubles."
    },
    {
     "q": "What does it cost?",
     "a": "Nothing in the result. The implementation is more involved."
    }
   ],
   "what": "The attention result is computed in small tiles, so that the full table of weights is never held in memory at once.",
   "more": [
    "chapter 3, when a long sequence does not fit"
   ]
  },
  {
   "name": "Paged cache",
   "theme": "Memory efficiency",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In the serving engine, at inference."
    },
    {
     "q": "What does it fix?",
     "a": "Reserving room for the longest possible reply wastes most of it, and freed stretches of odd sizes cannot be reused."
    },
    {
     "q": "What does it cost?",
     "a": "A table that records which blocks belong to which sequence."
    }
   ],
   "what": "The KV cache is allocated in small fixed-size blocks handed out as a sequence grows, in place of one long reserved stretch per request.",
   "also": "Serving quality: more sequences fit, so throughput rises.",
   "more": [
    "chapter 7, section 6"
   ]
  },
  {
   "name": "Learning rate",
   "theme": "Hyperparameters and tuning",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In the update of every training step, in every phase."
    },
    {
     "q": "What happens when you raise it?",
     "a": "Learning is faster, until the loss jumps or becomes \"not a number\". In fine-tuning, the model forgets what pretraining taught it."
    },
    {
     "q": "What happens when you lower it?",
     "a": "The run is stable and slow, and may not finish learning within its budget."
    },
    {
     "q": "What is a typical value?",
     "a": "Pretraining 0.0001 to 0.0003. SFT about ten times lower. LoRA about 0.0001. Reinforcement learning about 0.000001.",
     "math": [
      "Pretraining 10<sup>−4</sup> to 3 × 10<sup>−4</sup>.",
      "LoRA about 10<sup>−4</sup>.",
      "Reinforcement learning about 10<sup>−6</sup>."
     ]
    }
   ],
   "what": "The size of each update: how far the weights move along the direction the optimiser chose.",
   "more": [
    "chapter 3, section 4",
    "chapter 3, the range test"
   ]
  },
  {
   "name": "Batch size",
   "theme": "Hyperparameters and tuning",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "Set before training. It also fixes how much memory a step needs."
    },
    {
     "q": "What happens when you raise it?",
     "a": "The gradient is less noisy and more hardware is used at once. Past the critical batch size the extra tokens no longer help and compute is wasted. The learning rate should rise with it."
    },
    {
     "q": "What happens when you lower it?",
     "a": "Less memory per step, a noisier gradient, and more steps for the same amount of data."
    },
    {
     "q": "What is a typical value?",
     "a": "For GPT-2 small in the lab, 32 sequences of 1,024 tokens."
    }
   ],
   "what": "How many tokens contribute to one update. It is counted in tokens, the number of sequences times their length.",
   "also": "Memory efficiency: it sets the memory for activations and logits.",
   "more": [
    "chapter 3, batch size",
    "chapter 3, the linear scaling rule"
   ]
  },
  {
   "name": "Adam's β₁ and β₂",
   "title": "The settings of Adam's two averages",
   "theme": "Hyperparameters and tuning",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In the update of every step."
    },
    {
     "q": "What happens when you raise it?",
     "a": "A longer memory: smoother, and slower to react when the gradients change."
    },
    {
     "q": "What happens when you lower it?",
     "a": "A shorter memory: quicker to react, and noisier."
    },
    {
     "q": "What is a typical value?",
     "a": "0.9 for the momentum and 0.999 for the adaptive scale. They are rarely worth searching.",
     "math": [
      "β<sub>1</sub> = 0.9 and β<sub>2</sub> = 0.999."
     ]
    }
   ],
   "what": "How long the optimiser's two averages remember: one setting for the momentum and one for the adaptive scale.",
   "math": [
    "How long the optimiser's two averages remember: β<sub>1</sub> for the momentum <i>m</i> and β<sub>2</sub> for the adaptive scale <i>v</i>."
   ],
   "more": [
    "chapter 3, the update"
   ]
  },
  {
   "name": "Weight decay strength",
   "theme": "Hyperparameters and tuning",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In the update of every step."
    },
    {
     "q": "What happens when you raise it?",
     "a": "A stronger pull toward small weights: less memorising, and eventually a model that cannot fit its training data."
    },
    {
     "q": "What happens when you lower it?",
     "a": "The model is freer to fit, and to memorise."
    },
    {
     "q": "What is a typical value?",
     "a": "0.01 to 0.1 in pretraining. 0 to 0.1 in SFT, and often 0 with LoRA."
    }
   ],
   "what": "How strongly each update pulls the weight matrices toward zero.",
   "more": [
    "chapter 3, regularisers"
   ]
  },
  {
   "name": "Clipping limit",
   "theme": "Hyperparameters and tuning",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "Between the backward pass and the update."
    },
    {
     "q": "What happens when you raise it?",
     "a": "Fewer steps are clipped, and a rare huge gradient does more damage."
    },
    {
     "q": "What happens when you lower it?",
     "a": "More steps are clipped. Set very low, every step becomes the same size and learning slows."
    },
    {
     "q": "What is a typical value?",
     "a": "1.0."
    }
   ],
   "what": "The largest length the gradient is allowed to have before an update.",
   "more": [
    "chapter 3, gradient clipping"
   ]
  },
  {
   "name": "Context length",
   "theme": "Hyperparameters and tuning",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "Chosen before pretraining. It can be extended in a later, shorter stage."
    },
    {
     "q": "What happens when you raise it?",
     "a": "The model can use text from further back. The attention weights grow with the square of the length, and the batch must shrink to keep memory level."
    },
    {
     "q": "What happens when you lower it?",
     "a": "Cheaper per step, and the model cannot learn dependencies longer than what it sees."
    },
    {
     "q": "What is a typical value?",
     "a": "1,024 for GPT-2 small, fixed by its position table."
    }
   ],
   "what": "The number of tokens in a training sequence, and the longest input the model accepts.",
   "also": "Memory efficiency: memory for activations grows with it.",
   "more": [
    "chapter 3, section 10",
    "pseudocode A6"
   ]
  },
  {
   "name": "LoRA rank and α",
   "title": "LoRA rank and scale",
   "theme": "Hyperparameters and tuning",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "Chosen when the adapter is created."
    },
    {
     "q": "What happens when you raise it?",
     "a": "A higher rank gives more capacity and more numbers to train. A higher scale makes the adapter push harder, like a higher learning rate.",
     "math": [
      "A higher α makes the adapter push harder, like a higher learning rate."
     ]
    },
    {
     "q": "What happens when you lower it?",
     "a": "A lower rank may be too little for the task, and the loss stops falling early."
    },
    {
     "q": "What is a typical value?",
     "a": "Rank 8 to 64, with a scale between 1 and 2.",
     "math": [
      "Rank 8 to 64, with α between <i>r</i> and 2<i>r</i>."
     ]
    }
   ],
   "what": "The rank is the width of the adapter's two matrices, and so how much change it can hold. The scale is what the adapter's output is multiplied by.",
   "math": [
    "The rank <i>r</i> is the width of the adapter's two matrices, and so how much change it can hold.",
    "α sets the scale α / <i>r</i> that the adapter's output is multiplied by."
   ],
   "more": [
    "chapter 4, LoRA's settings"
   ]
  },
  {
   "name": "Temperature (in the softmax)",
   "theme": "Hyperparameters and tuning",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "At inference when a token is chosen. In distillation and contrastive training, inside the loss."
    },
    {
     "q": "What happens when you raise it?",
     "a": "The distribution is flatter. In sampling, the text is more varied and then incoherent. In distillation, the teacher's view of the wrong answers becomes visible."
    },
    {
     "q": "What happens when you lower it?",
     "a": "The distribution is sharper. At 0, sampling always takes the most probable token."
    },
    {
     "q": "What is a typical value?",
     "a": "0 for evaluation, about 0.7 for conversation, about 1 when sampling for reinforcement learning. 2 to 4 in distillation. About 0.05 to 0.1 in contrastive losses."
    }
   ],
   "what": "A number that the logits are divided by before the softmax. It appears in three places: sampling at inference, the soft labels of distillation, and contrastive losses.",
   "also": "Control and safety: it sets how predictable the output is.",
   "more": [
    "chapter 7, temperature",
    "chapter 4, soft labels"
   ]
  },
  {
   "name": "The KL penalty strength β",
   "title": "The KL penalty strength",
   "theme": "Hyperparameters and tuning",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In the reward of PPO, and inside the loss of DPO and GRPO."
    },
    {
     "q": "What happens when you raise it?",
     "a": "The model stays closer to the reference and gains less from the reward."
    },
    {
     "q": "What happens when you lower it?",
     "a": "The model is freer to follow the reward, including the reward model's mistakes."
    },
    {
     "q": "What is a typical value?",
     "a": "0.01 to 0.1 in PPO, 0.1 to 0.5 in DPO, small or 0 in GRPO."
    }
   ],
   "what": "In reinforcement learning and DPO, the weight on the penalty for moving away from the frozen reference model.",
   "also": "Control and safety: it is the dial on the KL penalty.",
   "more": [
    "chapter 5, the KL penalty"
   ],
   "math": [
    "The KL penalty strength β"
   ]
  },
  {
   "name": "Group size G",
   "title": "Group size",
   "theme": "Hyperparameters and tuning",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In the sampling stage of every GRPO step."
    },
    {
     "q": "What happens when you raise it?",
     "a": "The group's mean is a steadier baseline and fewer groups are flat, at proportional cost in generation."
    },
    {
     "q": "What happens when you lower it?",
     "a": "Cheaper, with a noisier baseline and more groups that teach nothing."
    },
    {
     "q": "What is a typical value?",
     "a": "8 to 16."
    }
   ],
   "what": "In GRPO, how many responses are sampled for each prompt.",
   "more": [
    "chapter 5, one GRPO step"
   ],
   "math": [
    "Group size G"
   ]
  },
  {
   "name": "Random search with early stopping",
   "theme": "Hyperparameters and tuning",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "Before the real run, on small versions of it."
    },
    {
     "q": "What does it enable?",
     "a": "A good learning rate, and its companions, for a fixed search budget. Random draws try a new value of every setting each time, where a grid repeats the same few."
    },
    {
     "q": "What does it cost?",
     "a": "The search itself, and the risk of dropping a setting that starts slowly and would have won."
    }
   ],
   "what": "Settings are drawn at random from chosen ranges, each is given a small budget, and only the best are trained further.",
   "more": [
    "chapter 3, how to search",
    "pseudocode A5"
   ]
  },
  {
   "name": "The learning rate range test",
   "theme": "Hyperparameters and tuning",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "Before a run, to find where to start the search."
    },
    {
     "q": "What does it enable?",
     "a": "The range worth searching is read off in minutes: from where the loss starts to fall, to just before it blows up."
    },
    {
     "q": "What does it cost?",
     "a": "It finds a range, not the best value."
    }
   ],
   "what": "One short run in which the learning rate is raised steadily from very small to very large, while the loss is recorded.",
   "more": [
    "chapter 3, the range test"
   ]
  },
  {
   "name": "The causal mask",
   "theme": "Control and safety",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In every attention layer of a decoder, in training and inference."
    },
    {
     "q": "What does it fix?",
     "a": "In training, a position must predict its next token without seeing it. The mask is what makes one forward pass a fair test at every position."
    },
    {
     "q": "What does it cost?",
     "a": "Nothing. Without it the loss collapses to nearly zero and the model has learned to copy."
    }
   ],
   "what": "In attention, each position is prevented from looking at any later position.",
   "more": [
    "chapter 2, masks",
    "chapter 3, the causal mask"
   ]
  },
  {
   "name": "The response mask",
   "theme": "Control and safety",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "When an SFT row is built, and in the loss of every step."
    },
    {
     "q": "What does it fix?",
     "a": "The model would otherwise also be trained to write the user's messages and the system prompt, and could continue a conversation as the user."
    },
    {
     "q": "What does it cost?",
     "a": "Nothing, if it is aligned. Off by one position, the first reply token goes ungraded."
    }
   ],
   "what": "In SFT, the loss is counted only on the tokens the assistant wrote. Every other position's target is set to an ignore value.",
   "more": [
    "chapter 4, building a row",
    "pseudocode B1"
   ]
  },
  {
   "name": "The end-of-turn token",
   "theme": "Control and safety",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In the chat template during SFT. At inference, generation stops when it appears."
    },
    {
     "q": "What does it fix?",
     "a": "The model knows how to stop. Without it in the graded positions, a reply runs to the length limit."
    },
    {
     "q": "What does it cost?",
     "a": "One reserved token."
    }
   ],
   "what": "A special token placed after each turn, which the model is trained to produce when its reply is complete.",
   "more": [
    "chapter 4, the chat template"
   ]
  },
  {
   "name": "The KL penalty and the reference model",
   "theme": "Control and safety",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In PPO and GRPO, as a term in the reward or the loss. In DPO, built into the loss."
    },
    {
     "q": "What does it fix?",
     "a": "Reward hacking. A reward model is accurate only on responses like those it was trained on, and an unrestrained optimiser moves to where it is wrong."
    },
    {
     "q": "What does it cost?",
     "a": "The model cannot move far, even toward real improvements."
    }
   ],
   "what": "A frozen copy of the model from before reinforcement learning is kept, the reference. The objective includes a penalty for how far the model's probabilities have moved from it.",
   "also": "Generalisation: it is a penalty for leaving a known-good model, the same shape as weight decay.",
   "more": [
    "chapter 5, the KL penalty"
   ]
  },
  {
   "name": "Tests for the checker",
   "theme": "Control and safety",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "Before reinforcement learning with a verifiable reward."
    },
    {
     "q": "What does it fix?",
     "a": "A checker that looks for the right number anywhere in the output pays a model that lists every number."
    },
    {
     "q": "What does it cost?",
     "a": "Work up front, and partial credit needs the same tests."
    }
   ],
   "what": "Before training on a program's reward, every way of scoring without solving the task is written down as a test the reward function must pass.",
   "more": [
    "chapter 5, rewards a program can check"
   ]
  },
  {
   "name": "The entropy bonus",
   "theme": "Control and safety",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In PPO's loss."
    },
    {
     "q": "What does it fix?",
     "a": "A policy that settles on one response too early stops trying others and cannot find better ones."
    },
    {
     "q": "What does it cost?",
     "a": "It works against the reward a little."
    }
   ],
   "what": "A small reward for keeping the next-token distribution spread out.",
   "more": [
    "chapter 5, one PPO iteration"
   ]
  },
  {
   "name": "Top-k and top-p",
   "theme": "Control and safety",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "At inference, each time a token is chosen, after the temperature is applied."
    },
    {
     "q": "What does it fix?",
     "a": "Over a long reply, a single draw from the tail can derail everything after it."
    },
    {
     "q": "What does it cost?",
     "a": "Some variety. Top-p adapts to how sure the model is, which a fixed number of tokens cannot.",
     "math": [
      "Top-p adapts to how sure the model is, which a fixed <i>k</i> cannot."
     ]
    }
   ],
   "what": "Before a token is drawn, the unlikely tail is removed: top-k keeps a set number of the most probable tokens, and top-p keeps the smallest set whose probabilities add up to a set share.",
   "math": [
    "Before a token is drawn, the unlikely tail is removed: top-k keeps the <i>k</i> most probable tokens, and top-p keeps the smallest set whose probabilities add up to <i>p</i>."
   ],
   "more": [
    "chapter 7, top-k and top-p",
    "pseudocode C2"
   ]
  },
  {
   "name": "Constrained decoding",
   "theme": "Control and safety",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "At inference, before sampling, when the output must parse."
    },
    {
     "q": "What does it fix?",
     "a": "A model that follows a format almost always still fails sometimes. This makes failure impossible."
    },
    {
     "q": "What does it cost?",
     "a": "Work at every step to find which tokens are allowed, and the model can be forced into an answer it would not have chosen."
    }
   ],
   "what": "At each step, the tokens that would break a required format are given a logit of minus infinity, so they cannot be chosen.",
   "more": [
    "chapter 7, constrained decoding"
   ]
  },
  {
   "name": "A written constitution",
   "theme": "Control and safety",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In post-training: first to produce SFT data, then to produce preference data."
    },
    {
     "q": "What does it enable?",
     "a": "The values being trained in can be read, argued about and changed, where with human raters they are implicit in thousands of separate choices."
    },
    {
     "q": "What does it cost?",
     "a": "The result is only as good as the judging model's reading of the principles."
    }
   ],
   "what": "A list of principles in plain language, used by a model to critique and rewrite its own answers and to judge between pairs of answers.",
   "also": "Data efficiency: no human writes or compares a response.",
   "more": [
    "chapter 5, section 5"
   ]
  },
  {
   "name": "Red-teaming",
   "theme": "Control and safety",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "After post-training and before release, in a repeated loop."
    },
    {
     "q": "What does it enable?",
     "a": "Failures are found by the developer and not by the public."
    },
    {
     "q": "What does it cost?",
     "a": "Each round closes the holes found and can open others, so every measurement is rerun."
    }
   ],
   "what": "People and tools attack the model before release, looking for inputs that produce behaviour it was trained not to show. What they find is added to the training data.",
   "also": "Measurement: metrics and trust: attack success rate is one of the numbers tracked.",
   "more": [
    "chapter 5, section 7"
   ]
  },
  {
   "name": "Loss and cross-entropy",
   "theme": "Measurement: metrics and trust",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "Computed at the end of every forward pass in training, and on held-out text to follow progress."
    },
    {
     "q": "What does it tell you?",
     "a": "How surprised the model is by the text, on average. An untrained GPT-2 small scores the log of 50,257, which is 10.8.",
     "math": [
      "An untrained GPT-2 small scores log 50,257 = 10.8."
     ]
    },
    {
     "q": "What does it hide?",
     "a": "It does not say whether answers are useful, and losses from different tokenizers cannot be compared."
    }
   ],
   "what": "The loss is the one number training lowers. For a language model it is the cross-entropy: minus the log of the probability the model gave to the correct next token, averaged over positions.",
   "more": [
    "chapter 3, the loss",
    "chapter 0, section 3"
   ]
  },
  {
   "name": "Perplexity",
   "theme": "Measurement: metrics and trust",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "Reported on held-out text, for pretraining."
    },
    {
     "q": "What does it tell you?",
     "a": "The same thing as the loss, in a unit that is easier to picture."
    },
    {
     "q": "What does it hide?",
     "a": "The same things as the loss. It depends on the tokenizer."
    }
   ],
   "what": "The exponential of the loss. A perplexity of 20 means the model is as uncertain as if it were choosing evenly among 20 tokens at each step.",
   "more": [
    "chapter 3, perplexity and bits per byte"
   ]
  },
  {
   "name": "Bits per byte",
   "theme": "Measurement: metrics and trust",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "Reported on held-out text, when models with different tokenizers are compared."
    },
    {
     "q": "What does it tell you?",
     "a": "How well the model compresses the text. Bytes are the same for every model, so the comparison is fair."
    },
    {
     "q": "What does it hide?",
     "a": "Still only how well text is predicted."
    }
   ],
   "what": "The total loss over a text, converted to bits, divided by the number of bytes in the text, not the number of tokens.",
   "more": [
    "chapter 3, perplexity and bits per byte"
   ]
  },
  {
   "name": "The gradient, and its length",
   "theme": "Measurement: metrics and trust",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "Produced by the backward pass. The length is read during training as a health signal."
    },
    {
     "q": "What does it tell you?",
     "a": "A length that climbs warns of divergence before the loss shows it. A length near zero means the model has stopped learning."
    },
    {
     "q": "What does it hide?",
     "a": "It is a signal about the run, not a measure of quality."
    }
   ],
   "what": "The gradient is the list of slopes, one per weight, that says how the loss would change if that weight moved. Its length, one number, is logged at every step.",
   "also": "Training stability: it is what gradient clipping acts on.",
   "more": [
    "chapter 0, section 4",
    "chapter 3, five numbers to log"
   ]
  },
  {
   "name": "KL divergence",
   "theme": "Measurement: metrics and trust",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In distillation, as the loss between teacher and student. In reinforcement learning, as the distance from the reference, watched through the run."
    },
    {
     "q": "What does it tell you?",
     "a": "How much the model has changed, in the one unit that matters: what it would say."
    },
    {
     "q": "What does it hide?",
     "a": "It is not symmetric, so the order of the two distributions matters."
    }
   ],
   "what": "A measure of how far one probability distribution is from another. It is zero when they are equal and positive otherwise.",
   "more": [
    "chapter 4, soft labels",
    "chapter 5, the KL penalty"
   ]
  },
  {
   "name": "The Bradley-Terry model",
   "theme": "Measurement: metrics and trust",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In training a reward model, in the derivation of DPO, and in rating systems that rank models from head-to-head votes."
    },
    {
     "q": "What does it tell you?",
     "a": "A score for every item, from nothing but which of two was preferred. A difference of 1 means preferred about 73% of the time."
    },
    {
     "q": "What does it hide?",
     "a": "Scores are defined only up to a constant, so only differences mean anything."
    }
   ],
   "what": "Not a metric but a model that turns comparisons into scores. It assumes each response has a hidden score, and that the chance one is preferred is the sigmoid of the difference of the two scores.",
   "also": "Data efficiency: it is what makes comparisons usable as training data.",
   "more": [
    "chapter 5, the Bradley-Terry model"
   ]
  },
  {
   "name": "Known first values",
   "theme": "Measurement: metrics and trust",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "At the first step of a run, before any compute is spent."
    },
    {
     "q": "What does it tell you?",
     "a": "Whether the data, the masks and the initialisation are what you think they are."
    },
    {
     "q": "What does it hide?",
     "a": "Nothing. A different first value means a bug."
    }
   ],
   "what": "Numbers that can be predicted before a run starts: the first pretraining loss is the log of the vocabulary's size, and the first DPO loss is the log of 2, which is 0.693.",
   "math": [
    "Numbers that can be predicted before a run starts: the first pretraining loss is log <i>V</i>, and the first DPO loss is log 2 = 0.693."
   ],
   "more": [
    "chapter 3, the first loss",
    "chapter 5, DPO's loss"
   ]
  },
  {
   "name": "Held-out data",
   "theme": "Measurement: metrics and trust",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "Split off before any training, in every phase."
    },
    {
     "q": "What does it tell you?",
     "a": "Whether the model has learned something general or memorised its training text."
    },
    {
     "q": "What does it hide?",
     "a": "If it is used to choose settings many times, it is no longer untouched, and a third set is needed for the final number."
    }
   ],
   "what": "A part of the data set aside before training and never trained on, used only to measure.",
   "also": "Generalisation: it is how overfitting is seen.",
   "more": [
    "chapter 3, keeping the result honest",
    "chapter 8, held-out sets"
   ]
  },
  {
   "name": "Decontamination",
   "theme": "Measurement: metrics and trust",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In the data pipeline, before pretraining."
    },
    {
     "q": "What does it enable?",
     "a": "It makes a benchmark score a measure of ability and not of memory."
    },
    {
     "q": "What does it hide?",
     "a": "It cannot catch paraphrases, or text that appears after the filter was built."
    }
   ],
   "what": "Documents that overlap with evaluation benchmarks are removed from the training data.",
   "more": [
    "chapter 3, decontamination",
    "chapter 8, section 3"
   ]
  },
  {
   "name": "Standard error and the bootstrap",
   "theme": "Measurement: metrics and trust",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "After an evaluation, before any claim that one model is better."
    },
    {
     "q": "What does it tell you?",
     "a": "Whether a difference of three points is real or noise."
    },
    {
     "q": "What does it hide?",
     "a": "It covers only the luck of which questions were drawn, not a benchmark that measures the wrong thing."
    }
   ],
   "what": "A score is computed on a sample of questions, so it would differ on another sample. The standard error says by how much. The bootstrap estimates it by resampling the questions many times and recomputing the score.",
   "more": [
    "chapter 8, section 8",
    "chapter 8, section 9"
   ]
  },
  {
   "name": "Paired comparison",
   "theme": "Measurement: metrics and trust",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "When two systems are compared on one benchmark."
    },
    {
     "q": "What does it tell you?",
     "a": "A much sharper answer than comparing two separate averages, because the difficulty of each question cancels."
    },
    {
     "q": "What does it hide?",
     "a": "It needs both models run on exactly the same items."
    }
   ],
   "what": "Two models are compared question by question on the same questions, and the evidence is the questions where they differ.",
   "more": [
    "chapter 8, section 10"
   ]
  },
  {
   "name": "Calibration",
   "theme": "Measurement: metrics and trust",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In evaluation, and wherever a confidence is used to make a decision."
    },
    {
     "q": "What does it tell you?",
     "a": "Whether the model knows when it does not know."
    },
    {
     "q": "What does it hide?",
     "a": "A model can be well calibrated and often wrong, as long as it says so."
    }
   ],
   "what": "Whether the model's stated confidence matches how often it is right: of the answers given with 80% confidence, about 80% should be correct.",
   "more": [
    "chapter 8, section 11",
    "chapter 8, section 13"
   ]
  },
  {
   "name": "Flat-group share",
   "theme": "Measurement: metrics and trust",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "Logged at every GRPO step."
    },
    {
     "q": "What does it tell you?",
     "a": "How much of the batch carries any signal. A flat group contributes no gradient."
    },
    {
     "q": "What does it hide?",
     "a": "It does not say whether the reward itself can be trusted."
    }
   ],
   "what": "In GRPO, the fraction of groups in which every response got the same reward.",
   "more": [
    "chapter 5, GRPO"
   ]
  },
  {
   "name": "Prefill and decode",
   "theme": "Serving quality",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "Every request at inference."
    },
    {
     "q": "What does it enable?",
     "a": "Knowing which phase a delay is in tells you what will fix it. Prefill is limited by arithmetic: 1,000 tokens take GPT-2 small about 1.2 ms on the lab's reference accelerator. Decode is limited by how fast the weights can be read from memory."
    },
    {
     "q": "What does it cost?",
     "a": "Nothing. It is a way of looking at the work."
    }
   ],
   "what": "The two phases of answering a request. Prefill reads the whole prompt in one forward pass. Decode then produces the reply one token per pass.",
   "more": [
    "chapter 7, section 1",
    "chapter 7, section 2"
   ]
  },
  {
   "name": "Latency metrics: TTFT and TPOT",
   "theme": "Serving quality",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "Measured on every request, and reported as percentiles such as p50 and p99."
    },
    {
     "q": "What does it enable?",
     "a": "A way to say what a user experiences. The first is queueing plus prefill. The second is decode."
    },
    {
     "q": "What does it cost?",
     "a": "An average hides the slow requests, which is why the 99th percentile is reported."
    }
   ],
   "what": "Time to first token is the wait from sending a request to seeing the first token. Time per output token is the gap between tokens after that.",
   "also": "Measurement: metrics and trust: they are the metrics of serving.",
   "more": [
    "chapter 7, section 4"
   ]
  },
  {
   "name": "Continuous batching",
   "theme": "Serving quality",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In the serving loop, at every step."
    },
    {
     "q": "What does it enable?",
     "a": "With fixed batches, a short reply waits for the longest one in its batch, and a new request waits for the whole batch to finish."
    },
    {
     "q": "What does it cost?",
     "a": "A scheduler that runs every step, and each user's tokens slow down as the batch fills."
    }
   ],
   "what": "The batch is re-formed at every decode step: finished sequences leave and waiting requests join at once.",
   "also": "Compute efficiency: the hardware is kept full.",
   "more": [
    "chapter 7, three ways to form a batch",
    "pseudocode C4"
   ]
  },
  {
   "name": "Chunked prefill",
   "theme": "Serving quality",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In the serving loop, when a new request is admitted."
    },
    {
     "q": "What does it enable?",
     "a": "Users in the middle of a reply keep receiving tokens while someone else's long prompt is read."
    },
    {
     "q": "What does it cost?",
     "a": "The new request's first token arrives a little later."
    }
   ],
   "what": "A long prompt is read a piece at a time over several steps, in between decode steps for the users already running.",
   "more": [
    "chapter 7, prefill gets in the way"
   ]
  },
  {
   "name": "Prefix caching",
   "theme": "Serving quality",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In the serving engine, at prefill."
    },
    {
     "q": "What does it enable?",
     "a": "The shared opening is read once and not once per request, which shortens the wait for the first token."
    },
    {
     "q": "What does it cost?",
     "a": "Memory for the stored prefixes, and it helps only when the opening tokens match exactly."
    }
   ],
   "what": "When many requests begin with the same tokens, such as a system prompt, the KV cache for that opening is computed once and reused.",
   "also": "Compute efficiency: repeated prefill arithmetic is removed.",
   "more": [
    "chapter 7, prefix caching"
   ]
  },
  {
   "name": "Admission control",
   "theme": "Serving quality",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "In the serving loop, when deciding whether to admit a request."
    },
    {
     "q": "What does it enable?",
     "a": "A request refused in milliseconds can be retried elsewhere. Admitting too many makes requests fail in the middle of an answer when memory runs out."
    },
    {
     "q": "What does it cost?",
     "a": "Some requests are turned away."
    }
   ],
   "what": "A limit on how many sequences, and how many cached tokens, may be running, and a limit on how many requests may wait. Beyond the second, new requests are refused at once.",
   "more": [
    "chapter 7, what the scheduler decides"
   ]
  },
  {
   "name": "Merging a LoRA adapter",
   "theme": "Serving quality",
   "asks": [
    {
     "q": "Where is it used?",
     "a": "After fine-tuning, before serving."
    },
    {
     "q": "What does it enable?",
     "a": "No extra arithmetic at inference. Left separate, every adapted layer does two extra small multiplications per token."
    },
    {
     "q": "What does it cost?",
     "a": "A merged model serves one task. Kept separate, one base serves many adapters."
    }
   ],
   "what": "The adapter's product, scaled, is added into the frozen matrix once, and the adapter is thrown away. The model is again a plain model.",
   "also": "Memory efficiency: separate adapters are megabytes beside a base of gigabytes.",
   "more": [
    "chapter 4, merging"
   ]
  }
 ]
};
