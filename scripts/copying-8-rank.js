// Post-training by copying, the eighth story: what fine-tuning does to one matrix, what rank measures, and what a low-rank change can do.
// Every number is from chapter 4, section 3, "The problem it solves" and steps 1 to 3 of "The idea".
PLAY.add('copying-8-rank', `
# What a low-rank change is | card: Low rank
source: ch04_post_training.md, section 3 "Parameter-efficient tuning: LoRA"

topic: Training every weight costs twice
> picture | rank-costs
~ memory | @weight
Guide: Training holds four numbers for each weight: the weight, its gradient, and the two averages of Adam. That makes 16 bytes.
~ sizes | @GPT-2
Guide: GPT-2 small runs in a quarter of a gigabyte, and needs 2 gigabytes to train. A model of 4 billion weights runs in 8, and needs 64.
~ copies | @fine-tuned
Guide: And every fine-tuned version is a whole model. Ten tasks are ten full files.
~ frozen | @frozen
Guide: So leave the pretrained weights frozen, and train a small number of new parameters beside them.
door: derivation | two-costs
math: To see both costs, press Show the math.
topic: What fine-tuning does to one matrix
> picture | rank-delta
~ before | @matrix
Guide: Take one matrix of GPT-2 small, the query matrix. It has 768 rows of 768 numbers, 589,824 in all.
~ change | @Fine-tuning
Guide: Fine-tuning moves every one of them a little. Write all the movements into a matrix of their own, the change.
~ need | @change
Guide: The change is as large as the matrix itself. Does it really need that many numbers?
door: formula | the-change
math: To see the change as a formula, press Show the math.
topic: What rank measures
> picture | rank-three
~ one | @rows
Guide: Look at the rows. The second is the first times 2, and the third is the first times 3. One row is really there: rank 1.
~ two | @first
= Here the third row is the first plus the second. What is the rank? | 1 | 2 | 3
~ built | @carry
Guide: Two. Two rows carry information, and the third is built from them.
~ three | @built
Guide: Here no row can be built from the others: rank 3, full rank. A matrix whose rank is much smaller than its size is low rank.
door: derivation | three-matrices
math: To see the three matrices, press Show the math.
topic: A low-rank matrix fits in fewer numbers
> picture | rank-store
~ pair | @matrix
Guide: The rank 1 matrix has nine numbers. Six are enough to rebuild it: the one row that is really there, and three multipliers that say how large each row is.
~ two | @rank
Guide: At rank 2, keep the two real rows, and for each row of the matrix two multipliers.
~ large | @saving
Guide: The saving comes when the matrix is large. The matrix of 768 by 768 takes 589,824 numbers. At rank 8, the two smaller matrices take 12,288.
door: derivation | two-smaller
math: To see both matrices rebuilt, and the count, press Show the math.
topic: The one job of a rank 1 change
> picture | rank-job
~ check | @change
Guide: A rank 1 change does exactly one job. It checks the input for one pattern, and adds one fixed vector to the output, in proportion to how strongly the pattern is there.
~ inputs | @Whatever
Guide: Whatever the input is, the output moves in the same direction. Only the size varies.
~ none | @match
Guide: An input that does not match the pattern at all is left unchanged.
door: derivation | one-job
math: To see the formula, and four inputs worked out, press Show the math.
topic: The bet
> picture | rank-bet
~ many | @higher
Guide: A change of a higher rank does several of these jobs, each with its own pattern and its own vector. A full change to this matrix could hold 768.
~ few | @bets
Guide: LoRA bets that a new task needs only a few, perhaps 8 or 16. The model already knows the language and most of what the task needs.
~ weaker | @holds
Guide: The bet usually holds for teaching a format or a habit. It is weaker for a large body of new facts.
~ recap | @change
say aloud: What does a rank 1 change do to an input? || It checks for one pattern, and adds one fixed vector in proportion to the match.
~ open
leaves open: How is such a change stored beside a frozen matrix, and how does it start?
topic: Send an input through yourself
> picture | rank-yourself
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    'two-costs': `<table><tr><th></th><th>Parameters</th><th>To run it, at 16 bits</th><th>To train all of it, at 16 bytes a parameter</th></tr>
      <tr><td>GPT-2 small</td><td>124 million</td><td>0.25 GB</td><td>2.0 GB</td></tr><tr><td>Qwen3-4B</td><td>4.02 billion</td><td>8 GB</td><td>64 GB</td></tr></table>
      <p>The weight, its gradient, and Adam's two running averages take 4 bytes each: 16 bytes.</p>
      <p>Ten fine-tuned versions of Qwen3-4B are ten files of 8 GB, and serving them means holding ten models in memory.</p>
      <p class="mute">Chapter 4, section 3, "The problem it solves".</p>`,
    'the-change': `<p><i>W</i><sub>0</sub> stands for whichever matrix is adapted, as pretraining left it. Fine-tuning adds the change Δ<i>W</i>:</p>
      <div class="math"><i>W</i><sub>0</sub> + Δ<i>W</i></div>
      <p>Both have <i>d</i><sub>in</sub> rows and <i>d</i><sub>out</sub> columns: the lengths of one token's vector just before and just after the matrix.</p>
      <table><tr><th></th><th>GPT-2 small's query matrix</th><th>Qwen3-4B's query matrix</th></tr><tr><td><i>d</i><sub>in</sub></td><td>768</td><td>2,560</td></tr><tr><td><i>d</i><sub>out</sub></td><td>768</td><td>4,096</td></tr><tr><td>Numbers</td><td>589,824</td><td>10,485,760</td></tr></table>
      <p class="mute">Chapter 4, section 3, "Step 1: what fine-tuning does to one matrix".</p>`,
    'three-matrices': `<table><tr><th>Rank 1</th><th>Rank 2</th><th>Rank 3</th></tr>
      <tr><td>4 &nbsp; 5 &nbsp; 6</td><td>1 &nbsp; 0 &nbsp; 2</td><td>1 &nbsp; 0 &nbsp; 0</td></tr><tr><td>8 &nbsp; 10 &nbsp; 12</td><td>0 &nbsp; 1 &nbsp; 3</td><td>0 &nbsp; 1 &nbsp; 0</td></tr><tr><td>12 &nbsp; 15 &nbsp; 18</td><td>1 &nbsp; 1 &nbsp; 5</td><td>0 &nbsp; 0 &nbsp; 1</td></tr>
      <tr><td>Rows 2 and 3 are row 1 times 2 and times 3</td><td>Row 3 is row 1 plus row 2</td><td>No row can be built from the other two</td></tr></table>
      <p class="mute">Chapter 4, section 3, "Step 2: what rank measures".</p>`,
    'two-smaller': `<p>Rank 1: the multipliers (1, 2, 3) as a column, times the real row (4, 5, 6).</p>
      <p>Rank 2: the real rows are (1, 0, 2) and (0, 1, 3), and the multipliers are (1, 0), (0, 1) and (1, 1). The third row:</p>
      <div class="math">1 × (1, 0, 2) + 1 × (0, 1, 3) = (1, 1, 5)</div>
      <p>A matrix with <i>d</i><sub>in</sub> rows and <i>d</i><sub>out</sub> columns, of rank <i>r</i>, is a <i>d</i><sub>in</sub> × <i>r</i> matrix times an <i>r</i> × <i>d</i><sub>out</sub> matrix.</p>
      <table><tr><th>Matrix</th><th>Stored in full</th><th>Stored as the two smaller matrices</th></tr><tr><td>768 × 768, rank 1</td><td>589,824</td><td>768 + 768 = 1,536</td></tr><tr><td>768 × 768, rank 8</td><td>589,824</td><td>768 × 8 + 8 × 768 = 12,288</td></tr></table>
      <p>For a small matrix there is no saving: the rank 2 example uses 12 numbers to store 9.</p>
      <p class="mute">Chapter 4, section 3, "Step 2: what rank measures".</p>`,
    'one-job': `<p>The change is a column <i>u</i> times a row <i>v</i>. Applied to a token's vector <i>x</i>:</p>
      <div class="math"><i>x</i> Δ<i>W</i> = <i>x</i> (<i>u v</i>) = (<i>x</i> · <i>u</i>) <i>v</i></div>
      <p><i>x</i> · <i>u</i> is one number: how strongly the input matches the pattern <i>u</i>. With <i>u</i> = (1, 2, 3) and <i>v</i> = (4, 5, 6):</p>
      <table><tr><th>Input <i>x</i></th><th><i>x</i> · <i>u</i></th><th>Change to the output</th></tr><tr><td>(1, 0, 0)</td><td>1</td><td>(4, 5, 6)</td></tr><tr><td>(0, 0, 1)</td><td>3</td><td>(12, 15, 18)</td></tr><tr><td>(2, 1, 0)</td><td>4</td><td>(16, 20, 24)</td></tr><tr><td>(3, 0, −1)</td><td>0</td><td>(0, 0, 0)</td></tr></table>
      <p class="mute">Chapter 4, section 3, "Step 3: what a low-rank change can and cannot do".</p>`,
  },
});
