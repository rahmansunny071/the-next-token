// Post-training by copying, the fifteenth story: one distillation step, where the student comes from, and data that a model writes.
// Every number is from chapter 4, section 4, from "The loss, written out, and one step" to "What goes wrong, and what it looks like".
PLAY.add('copying-15-student', `
# The student, and data that a model writes | card: The student
source: ch04_post_training.md, section 4 "Distillation and synthetic data"

topic: One step
> picture | student-step
~ both | @teacher
Guide: The teacher reads a batch of text, and its scores are kept. The student reads the same text.
~ mix | @loss
Guide: The loss has one part that pulls the student toward the teacher's distribution, and one part that ties it to the true next token. That matters where the teacher is wrong.
~ back | @backward
Guide: The backward pass runs through the student only.
~ vocab | @Both
Guide: Both must have the same vocabulary, because their scores are compared token by token.
door: formula | loss
math: To see the loss written out, press Show the math.
topic: Where the student comes from
> picture | student-origin
~ ways | @student
Guide: A student can be a smaller model that was pretrained on its own. Or it can be the teacher, with blocks removed.
~ guess | @blocks
= One such student is GPT-2 small with 6 of its 12 blocks. How much smaller is it? | By half | By a third
~ third | @third
Guide: A third. The blocks are halved, but the embedding table does not shrink. 124.4 million parameters become 81.9 million.
door: derivation | distil
math: To count both models, press Show the math.
topic: What the teacher costs
> picture | student-cost
~ small | @teacher
Guide: The teacher runs forward only. For GPT-2 small and its student, that is 34 percent of the step.
~ large | @teacher
Guide: With a teacher of 4 billion parameters and a student of GPT-2 small's size, it is 92 percent.
~ store | @teacher
Guide: But the teacher never changes. So it can run once, and its 20 largest probabilities are stored for every position. Little is lost.
door: derivation | cost
math: To see the arithmetic, and the storage, press Show the math.
topic: When the teacher shows only its text
> picture | student-text
~ api | @scores
Guide: Often there are no scores to be had. The teacher returns only text, or it has a different vocabulary.
~ plain | @student
Guide: Then the student is trained on the text the teacher wrote, with ordinary SFT. This is the most common form in practice.
~ more | @position
Guide: Each position now shows one choice, not a ranking. More text makes up for it.
topic: A filter on a model's own attempts
> picture | student-filter
~ self | @data
Guide: The model that writes the data can even be the student itself. The filter is what makes it work.
~ tries | @problems
Guide: Take 1,000 problems whose answers a program can check. Sample 100 attempts for each. Suppose 12 in 100 pass.
~ kept | @leaves
Guide: That leaves 12,000 verified solutions to train on. Nobody showed the model a correct answer. It found them by trying.
door: derivation | rejection
math: To see the count, press Show the math.
topic: From a few prompts to a dataset
> picture | student-pipe
~ seed | @real
Guide: Start from real prompts, say 300. A model writes 20 variations of each. The numbers here are made up, to show the shape.
~ answer | @strong
Guide: A strong model writes 4 replies to each: 24,000 candidates. A check lets 9,000 pass.
~ clean | @cleaning
Guide: Then comes cleaning: remove near-duplicates, and cap how often one phrasing repeats. 7,500 are left.
~ measure | @Train
Guide: Train on them, and measure on real data, never on data that a model wrote.
door: derivation | pipe
math: To see every step with its count, press Show the math.
topic: What goes wrong
> picture | student-wrong
~ copies | @student
Guide: The student repeats the mistakes of the teacher. It was trained to.
~ habits | @generator
Guide: A generator has habits, such as starting with Certainly. The student learns them, and more uniformly than the teacher had them.
~ rare | @models
Guide: If models are trained again and again on the outputs of the last one, each round loses some of the rare cases. So keep real data in the mix.
~ recap | @student
say aloud: Why does a student need a filter on its own attempts? || Without one, it can at best equal the model that wrote the data. With one, it is trained only on that model's best outputs.
~ open
leaves open: A program could score those attempts. What if the score itself trained the model?
topic: Run the pipeline yourself
> picture | student-yourself
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    loss: `<div class="math"><i>L</i> = <i>λ</i> <i>T</i><sup>2</sup> <i>D</i><sub>KL</sub> + (1 − <i>λ</i>) <i>L</i><sub>CE</sub></div>
      <p><i>D</i><sub>KL</sub> says how far the student's distribution is from the teacher's. <i>L</i><sub>CE</sub> is the ordinary cross-entropy against the true next token. <i>λ</i> is the weight on matching the teacher, typically 0.5 to 0.9, and the temperature <i>T</i> is typically 2 to 4.</p>
      <p>At <i>T</i> = 2 and <i>λ</i> = 0.7, with the scores of cat, kitten and dog, the first term is 0.37. The student puts 0.47 on <i>cat</i>, so the second is −log 0.47 = 0.76:</p>
      <div class="math">0.7 × 0.37 + 0.3 × 0.76 = 0.49</div>
      <p>GPT-2 small has 50,257 tokens and Qwen3-4B has 151,936 different ones, so the first cannot be a soft-label student of the second.</p>
      <p class="mute">Chapter 4, section 4, "The loss, written out, and one step".</p>`,
    distil: `<table><tr><th></th><th>GPT-2 small, the teacher</th><th>DistilGPT-2, the student</th></tr><tr><td>Blocks</td><td>12</td><td>6</td></tr><tr><td>Parameters in the blocks</td><td>85.1 million</td><td>42.5 million</td></tr><tr><td>Embedding table and positions</td><td>39.4 million</td><td>39.4 million</td></tr><tr><td>Total</td><td>124.4 million</td><td>81.9 million</td></tr><tr><td>Arithmetic for one token</td><td>247 million FLOPs</td><td>162 million FLOPs</td></tr></table>
      <p class="mute">Chapter 4, section 4, "Where the student comes from, and what a step costs".</p>`,
    cost: `<p>The teacher needs 2 FLOPs per parameter for each token, and the student 6, because it also runs backward.</p>
      <table><tr><th></th><th>Teacher, per token</th><th>Student, per token</th><th>The teacher's share</th></tr><tr><td>GPT-2 small to DistilGPT-2</td><td>247 million</td><td>487 million</td><td>34%</td></tr><tr><td>4 billion parameters to GPT-2 small's size</td><td>8.0 billion</td><td>742 million</td><td>92%</td></tr></table>
      <table><tr><th>Stored at each position</th><th>Size</th><th>For a million positions</th></tr><tr><td>The full distribution, 50,257 numbers at 4 bytes</td><td>0.2 MB</td><td>200 GB</td></tr><tr><td>The 20 largest probabilities and their ids</td><td>160 bytes</td><td>160 MB</td></tr></table>
      <p class="mute">Chapter 4, section 4, "Where the student comes from, and what a step costs".</p>`,
    rejection: `<p>1,000 problems with 100 attempts each are 100,000 attempts. If 12 in 100 pass, 12,000 are kept. This is called rejection-sampling fine-tuning.</p>
      <p class="mute">Chapter 4, section 4, "From distillation to synthetic data".</p>`,
    pipe: `<table><tr><th>Step</th><th>What happens</th><th>Example, made up</th></tr><tr><td>1. Seed</td><td>Start from real prompts</td><td>300</td></tr><tr><td>2. Expand</td><td>A model writes 20 variations of each</td><td>6,000 prompts</td></tr><tr><td>3. Answer</td><td>A strong model writes 4 replies each</td><td>24,000 candidates</td></tr><tr><td>4. Filter</td><td>Keep a reply only if it passes a check</td><td>9,000 pass</td></tr><tr><td>5. Clean</td><td>Remove near-duplicates, cap repeated phrasings, compare the mix with the real data</td><td>7,500 left</td></tr><tr><td>6. Train and measure</td><td>SFT on what is left, measured on real held-out data</td><td></td></tr></table>
      <p class="mute">Chapter 4, section 4, "A synthetic-data pipeline, as steps".</p>`,
  },
});
