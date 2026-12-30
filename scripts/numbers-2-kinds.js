// Architecture to numbers, the second story: an encoder, an encoder with a decoder, and a decoder, and what each learns to predict.
// Every number is from chapter 6, section 2, "Five models, component by component", and section 5 for the graded positions.
PLAY.add('numbers-2-kinds', `
# Three kinds of model | card: Three kinds of model
source: ch06_architecture_to_numbers.md, sections 2 "Five models, component by component" and 5 "The compute"

topic: An encoder alone: BERT
> picture | bert-alone
~ look | @BERT
Guide: BERT is an encoder: one stack of blocks, and no causal mask. Every token attends to every other token, to its left and to its right.
~ out | @output
Guide: The output is one vector per input token. A small layer on top classifies the sentence, tags each word, or scores a pair of sentences. BERT does not generate text.
topic: An encoder and a decoder: T5
> picture | t5-two-stacks
~ stacks | @T5
Guide: T5 has two stacks. The encoder reads the input, with attention in both directions. The decoder writes the output one token at a time, under a causal mask.
~ cross | @second
Guide: Each decoder block has a second attention part, called cross-attention. Its queries come from the decoder. Its keys and values come from the encoder's output.
~ text | @task
Guide: Every task is written as text in and text out.
topic: A decoder alone: GPT-2 small
> picture | gpt-one-stack
~ stack | @GPT-2
Guide: GPT-2 small is a decoder alone: one stack, with a causal mask. Llama 3.2 1B and Qwen3-4B are decoders too.
~ sequence | @prompt
Guide: The prompt and the answer are one sequence, and the model predicts each next token.
topic: What each one learns to predict
> picture | pretraining-tasks
~ masked | @BERT
Guide: BERT learns by masked language modelling. 15% of the input tokens are hidden, and it predicts them from both sides.
~ spans | @T5
Guide: T5 learns by span corruption. About 15% of the input is cut out in short spans, each replaced by a marker. The decoder writes the missing spans.
~ next | @GPT-2
Guide: GPT-2 small learns by next-token prediction, as you have seen.
topic: Which positions are graded
> picture | graded-positions
~ rows | @three
= Which of the three is graded at every position? | BERT | T5 | GPT-2 small
~ all | @GPT-2
Guide: GPT-2 small. Every position predicts a next token, so every position is graded.
~ some | @BERT
Guide: BERT is graded only on the hidden tokens. T5 is graded on every token its decoder writes, and on none that its encoder reads.
door: calculator | graded-count
math: To see how many positions that is, press Show the math.
topic: Inside, nearly the same block
> picture | same-dimensions
~ same | @three
Guide: Inside, three of the models are alike. BERT-base, T5-base and GPT-2 small are 768 wide, with 12 heads of 64, and a feed-forward width of 3,072.
~ table | @table
Guide: All five models reuse the embedding table as the output layer. T5 uses one table three times: for the encoder's input, the decoder's input and the output.
~ extras | @newer
Guide: And the newer the model, the fewer small extras it has. Biases, shifts in the norm and tables of positions are gone from Llama and Qwen.
door: calculator | five-configurations
math: To see the five models side by side, press Show the math.
~ recap | @answer
say aloud: In cross-attention, what comes from the encoder? || The keys and the values. The queries come from the decoder.
~ open
leaves open: T5-base has nearly the same blocks as BERT-base. Why does it have twice the parameters?
topic: Ask who sees whom
> picture | who-sees-whom
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    'graded-count': `<p>The graded positions in one training sequence of each model:</p>
      <table><tr><th></th><th>Graded</th><th>Share</th></tr><tr><td>BERT: 512 tokens, 15% hidden</td><td>77 of 512</td><td>15%</td></tr><tr><td>T5: 512 tokens in, 128 out</td><td>128 of 640</td><td>20%</td></tr><tr><td>GPT-2 small, Llama 3.2 1B and Qwen3-4B</td><td>All of them</td><td>100%</td></tr></table>
      <p>BERT has a second small task in pretraining: do these two sentences follow each other?</p>
      <p class="mute">Chapter 6, section 2, "What each is trained to predict", and section 5, "What a training token teaches".</p>`,
    'five-configurations': `<table><tr><th></th><th>BERT-base</th><th>T5-base</th><th>GPT-2 small</th><th>Llama 3.2 1B</th><th>Qwen3-4B</th></tr><tr><td>Stacks</td><td>1 encoder</td><td>1 encoder, 1 decoder</td><td>1 decoder</td><td>1 decoder</td><td>1 decoder</td></tr><tr><td>Blocks</td><td>12</td><td>12 and 12</td><td>12</td><td>16</td><td>36</td></tr><tr><td>Width</td><td>768</td><td>768</td><td>768</td><td>2,048</td><td>2,560</td></tr><tr><td>Heads</td><td>12 of 64</td><td>12 of 64</td><td>12 of 64</td><td>32 of 64</td><td>32 of 128</td></tr><tr><td>Feed-forward width</td><td>3,072</td><td>3,072</td><td>3,072</td><td>8,192</td><td>9,728</td></tr><tr><td>Position</td><td>512 learned vectors</td><td>A learned bias on the attention scores</td><td>1,024 learned vectors</td><td>RoPE</td><td>RoPE</td></tr><tr><td>Bias terms</td><td>Yes</td><td>No</td><td>Yes</td><td>No</td><td>No</td></tr><tr><td>Vocabulary</td><td>30,522</td><td>32,128</td><td>50,257</td><td>128,256</td><td>151,936</td></tr></table>
      <p>In Llama 3.2 1B and Qwen3-4B the 32 query heads share 8 key and value heads.</p>
      <p class="mute">Chapter 6, section 2, "The components, side by side".</p>`,
  },
});
