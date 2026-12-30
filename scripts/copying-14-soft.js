// Post-training by copying, the fourteenth story: a teacher's whole distribution as the target, and the temperature that brings out its smaller numbers.
// Every number is from chapter 4, section 4, "The problem it solves" and "Soft labels".
PLAY.add('copying-14-soft', `
# Soft labels: every token the teacher considered | card: Soft labels
source: ch04_post_training.md, section 4 "Distillation and synthetic data"

topic: A student and a teacher
> picture | soft-problem
~ sizes | @large
Guide: A large model gives better answers, and costs more on every token. A small model is cheap, and worse.
~ distil | @Distillation
Guide: Distillation trains a small model, the student, to behave like a large one, the teacher, so that the student can be served in its place.
~ three | @student
Guide: The student can copy the teacher's text, its probabilities for the next token, or its hidden vectors. This story is about the probabilities.
door: derivation | cost
math: To compare the two sizes, press Show the math.
topic: A hard label and a soft label
> picture | soft-label
~ hard | @true
Guide: The true next token is cat. Ordinary training puts all of the target on cat. That is a hard label.
~ soft | @teacher
Guide: A teacher gives cat 0.82, kitten 0.11, and dog 0.07. That is a soft label.
~ says | @Kitten
Guide: Kitten is a reasonable second, and dog is a little less likely. The hard label never said that.
~ rank | @vocabulary
Guide: A real vocabulary has tens of thousands of entries. So one position ranks tens of thousands of tokens.
door: derivation | label
math: To see where 0.82 comes from, press Show the math.
topic: How far is the student?
> picture | soft-far
~ student | @student
Guide: This student cannot yet tell cat from kitten. It gives both 0.47.
~ gap | @loss
Guide: The loss compares the two distributions, token by token. It is zero when they are identical, and grows as they move apart.
~ same | @same
Guide: This is the same loss as before, with a different target: the teacher's distribution, in place of a single correct token.
door: derivation | far
math: To work it out for cat, kitten and dog, press Show the math.
topic: The temperature
> picture | soft-temp
~ sure | @teacher
= A confident teacher gives cat 0.997. How much does its soft label add? | A lot | Almost nothing
~ hidden | @almost
Guide: That soft label is almost a hard label. What it says about the alternatives is in the third decimal place.
~ divide | @divide
Guide: So divide the scores of both models by a number, the temperature, before they become probabilities.
~ flat | @distribution
Guide: The distribution becomes flatter. At temperature 4, cat has 0.47, kitten 0.28, and dog 0.25.
~ order | @order
Guide: The order never changes. But more of the target is on the alternatives.
door: derivation | temp
math: To see the scores being divided, press Show the math.
topic: What the temperature does to the loss
> picture | soft-scale
~ shrink | @distributions
Guide: Flatter distributions are also more alike. So the loss shrinks, and with it the pull toward the teacher.
~ back | @factor
Guide: One factor on the loss puts it back. Without it, changing the temperature would quietly change how strongly the student is pulled.
~ recap | @soft
say aloud: What does a soft label say that a hard label does not? || Which other tokens are nearly right, and how nearly.
~ open
leaves open: How is one step done, and what if the teacher shows only its text?
door: derivation | scale
math: To see the factor, and the reason for it, press Show the math.
topic: Turn the temperature yourself
> picture | soft-yourself
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    cost: `<table><tr><th></th><th>GPT-2 small</th><th>Qwen3-4B</th><th>Ratio</th></tr><tr><td>Memory to run it, at 16 bits</td><td>0.25 GB</td><td>8.0 GB</td><td>32 times</td></tr><tr><td>Arithmetic for one token</td><td>247 million FLOPs</td><td>8.0 billion FLOPs</td><td>32 times</td></tr></table>
      <p class="mute">Chapter 4, section 4, "The problem it solves".</p>`,
    label: `<p>The teacher's scores for the three tokens are (3, 1, 0.5). The softmax turns them into probabilities:</p>
      <table><tr><th>Token</th><th>Hard label</th><th>Soft label</th></tr><tr><td><i>cat</i></td><td>1</td><td>0.82</td></tr><tr><td><i>kitten</i></td><td>0</td><td>0.11</td></tr><tr><td><i>dog</i></td><td>0</td><td>0.07</td></tr></table>
      <p class="mute">Chapter 4, section 4, "What a soft label is".</p>`,
    far: `<p>The measure is the KL divergence, a sum over the tokens:</p>
      <div class="math"><i>D</i><sub>KL</sub> = Σ <i>p</i><sup>T</sup> log <span class="frac"><span><i>p</i><sup>T</sup></span><span><i>p</i><sup>S</sup></span></span></div>
      <table><tr><th>Token</th><th>Teacher, <i>p</i><sup>T</sup></th><th>Student, <i>p</i><sup>S</sup></th><th>What it adds</th></tr><tr><td><i>cat</i></td><td>0.82</td><td>0.47</td><td>+0.46</td></tr><tr><td><i>kitten</i></td><td>0.11</td><td>0.47</td><td>−0.16</td></tr><tr><td><i>dog</i></td><td>0.07</td><td>0.06</td><td>+0.00</td></tr><tr><td>KL divergence</td><td></td><td></td><td>0.31</td></tr></table>
      <p>The student's scores are (2, 2, 0). The KL divergence is the cross-entropy between the two distributions, minus a term that depends on the teacher alone. The teacher does not change, so that term is a constant.</p>
      <p class="mute">Chapter 4, section 4, "Measuring how far the student is from the teacher".</p>`,
    temp: `<table><tr><th>Temperature <i>T</i></th><th>Scores after dividing</th><th>Teacher's distribution</th></tr><tr><td>1</td><td>(3, 1, 0.5)</td><td>(0.82, 0.11, 0.07)</td></tr><tr><td>2</td><td>(1.5, 0.5, 0.25)</td><td>(0.60, 0.22, 0.17)</td></tr><tr><td>4</td><td>(0.75, 0.25, 0.125)</td><td>(0.47, 0.28, 0.25)</td></tr></table>
      <p>The alternatives have 18% of the target at <i>T</i> = 1, and 53% at <i>T</i> = 4. The confident teacher has scores (8, 2, 1), which give (0.997, 0.002, 0.001).</p>
      <p class="mute">Chapter 4, section 4, "The temperature".</p>`,
    scale: `<p>The loss is multiplied by <i>T</i><sup>2</sup>:</p>
      <table><tr><th><i>T</i></th><th>KL divergence</th><th>Largest gradient on a student score</th><th><i>T</i><sup>2</sup> × KL divergence</th><th><i>T</i><sup>2</sup> × that gradient</th></tr><tr><td>1</td><td>0.31</td><td>0.36</td><td>0.31</td><td>0.36</td></tr><tr><td>2</td><td>0.093</td><td>0.10</td><td>0.37</td><td>0.40</td></tr><tr><td>4</td><td>0.024</td><td>0.025</td><td>0.38</td><td>0.40</td></tr></table>
      <p>From <i>T</i> = 1 to <i>T</i> = 4 the gradient falls about 16 times, which is <i>T</i><sup>2</sup>. There is one factor of <i>T</i> because the scores were divided by <i>T</i>, and one because the two flattened distributions differ by about 1/<i>T</i> as much.</p>
      <p class="mute">Chapter 4, section 4, "The temperature".</p>`,
  },
});
