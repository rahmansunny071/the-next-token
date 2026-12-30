// The sentences of chapter 12 that hold a symbol or a formula, each with the words a card shows in its place. The chapter's own
// sentence is kept behind "Show the math". The words are those of the chapter's glossary and of the stories.
// tools/cards.js stops when a sentence with a symbol is not in this list, and when the list holds one that the chapter no longer has.
const names = {
  "Momentum: Adam's first average, m": "Momentum: Adam's first average",
  "The adaptive scale: Adam's second average, v": "The adaptive scale: Adam's second average",
  "Zero start for LoRA's B": "Zero start for LoRA's second matrix",
  "Adam's β₁ and β₂": "The settings of Adam's two averages",
  'LoRA rank and α': 'LoRA rank and scale',
  'The KL penalty strength β': 'The KL penalty strength',
  'Group size G': 'Group size',
};
const sentences = String.raw`
The matrices are $W^Q$, $W^K$, $W^V$ and $W^O$.
  The matrices are the query, key and value matrices and the attention output matrix.
The table of attention weights has $n \times n$ entries per head, so doubling the sequence length quadruples it.
  The table of attention weights has one entry per head for every pair of positions, so doubling the sequence length quadruples it.
GPT-2 small has $h = 12$ heads, each of size $d_k = 64$, and $12 \times 64 = 768 = d_{\text{model}}$.
  GPT-2 small has 12 heads, each of size 64, and together they make up its width of 768.
Two matrices applied to each position separately, with a non-linear function between them: $W_1$ widens the vector from $d_{\text{model}}$ to $d_{\text{ff}}$ and $W_2$ brings it back.
  Two matrices applied to each position separately, with a non-linear function between them: the first widens the vector from the model's width to the feed-forward width and the second brings it back.
The feed-forward network is where something is computed from it: $W_1$ detects patterns and $W_2$ writes the result.
  The feed-forward network is where something is computed from it: the first matrix detects patterns and the second writes the result.
A table with one row per vocabulary entry, each row a vector of length $d_{\text{model}}$.
  A table with one row per vocabulary entry, each row a vector as long as the model's width.
The first forward pass gives sensible numbers and the first loss is close to $\log V$, which is 10.8 for GPT-2 small.
  The first forward pass gives sensible numbers and the first loss is close to the log of the vocabulary's size, which is 10.8 for GPT-2 small.
Too large and the first loss is far above $\log V$.
  Too large and the first loss is far above the log of the vocabulary's size.
Before the softmax, every attention score is divided by $\sqrt{d_k}$.
  Before the softmax, every attention score is divided by the square root of the key size.
For GPT-2 small that is $\sqrt{64} = 8$.
  For GPT-2 small that is the square root of 64, which is 8.
A dot product of two vectors of length $d_k$ grows with $d_k$.
  A dot product of a query and a key grows with the key size.
For every weight, the optimiser keeps a running average of its recent gradients, written $m$.
  For every weight, the optimiser keeps a running average of its recent gradients.
The update follows $m$, not the latest gradient.
  The update follows this average, not the latest gradient.
The setting $\beta_1$, usually 0.9, says how much of the old average is kept at each step.
  A setting, usually 0.9, says how much of the old average is kept at each step.
$m$ is created once, at zero, and carried from step to step.
  The average is created once, at zero, and carried from step to step.
For every weight, a running average of its recent *squared* gradients, written $v$.
  For every weight, a running average of its recent *squared* gradients.
Each weight's step is divided by $\sqrt{v}$.
  Each weight's step is divided by the square root of this average.
The setting $\beta_2$, usually 0.999, gives it a memory of about 1,000 steps.
  A setting, usually 0.999, gives it a memory of about 1,000 steps.
In the update of every step, alongside $m$.
  In the update of every step, alongside the momentum.
Dividing by $\sqrt{v}$ gives each weight a step suited to its own gradients, so one learning rate serves all of them.
  Dividing by the square root of this average gives each weight a step suited to its own gradients, so one learning rate serves all of them.
A correction applied to $m$ and $v$ in the first steps, which divides each by how much of it has been filled in so far.
  A correction applied to the momentum and the adaptive scale in the first steps, which divides each by how much of it has been filled in so far.
$m$ and $v$ start at zero, so early on they are far smaller than the true averages.
  The momentum and the adaptive scale start at zero, so early on they are far smaller than the true averages.
In the first steps the momentum $m$ and the adaptive scale $v$ have seen too few gradients to be good estimates, so the update is badly aimed.
  In the first steps the momentum and the adaptive scale have seen too few gradients to be good estimates, so the update is badly aimed.
The loss stops rewarding a move once the ratio leaves the range $1 - \epsilon$ to $1 + \epsilon$, with $\epsilon$ about 0.2.
  The loss stops rewarding a move once the ratio leaves the clip range, about 0.8 to 1.2.
In a LoRA adapter, $A$ starts as small random numbers and $B$ starts as all zeros, so their product is zero.
  In a LoRA adapter, the first matrix starts as small random numbers and the second starts as all zeros, so their product is zero.
With the causal mask, one sequence of $n$ tokens then gives $n$ predictions in one forward pass.
  With the causal mask, one sequence then gives as many predictions as it has tokens, in one forward pass.
A batch of $N$ pairs gives every query $N - 1$ wrong answers to tell apart, with no labelling of negatives.
  A batch of pairs gives every query a wrong answer from each of the other pairs to tell apart, with no labelling of negatives.
Their token vectors are stacked, and each weight matrix, such as $W^Q$, is multiplied against all of them at once.
  Their token vectors are stacked, and each weight matrix, such as the query matrix, is multiplied against all of them at once.
Without it, producing each new token would re-run the whole sequence, and a reply of $n$ tokens would cost on the order of $n^2$ token-passes.
  Without it, producing each new token would re-run the whole sequence, and the token-passes for a reply would grow with the square of its length.
A second $V \times d_{\text{model}}$ matrix.
  A second matrix of the size of the embedding table.
Beside each chosen matrix $W_0$, two small matrices are trained: $A$ of shape $d_{\text{in}} \times r$ and $B$ of shape $r \times d_{\text{out}}$.
  Beside each chosen matrix, two small matrices are trained: the first goes from the size of the input to the rank, and the second from the rank to the size of the output.
Their product is added to what $W_0$ computes.
  Their product is added to what the chosen matrix computes.
A frozen weight needs no gradient, no $m$ and no $v$, and can be held in 16 bits: 2 bytes in place of 16.
  A frozen weight needs no gradient, no momentum and no adaptive scale, and can be held in 16 bits: 2 bytes in place of 16.
The change to each matrix is limited to rank $r$, which can be too little for a task far from what the model knows.
  The change to each matrix is limited to the adapter's rank, which can be too little for a task far from what the model knows.
Pretraining $10^{-4}$ to $3 \times 10^{-4}$.
  Pretraining 0.0001 to 0.0003.
LoRA about $10^{-4}$.
  LoRA about 0.0001.
Reinforcement learning about $10^{-6}$.
  Reinforcement learning about 0.000001.
How long the optimiser's two averages remember: $\beta_1$ for the momentum $m$ and $\beta_2$ for the adaptive scale $v$.
  How long the optimiser's two averages remember: one setting for the momentum and one for the adaptive scale.
$\beta_1 = 0.9$ and $\beta_2 = 0.999$.
  0.9 for the momentum and 0.999 for the adaptive scale.
The rank $r$ is the width of the adapter's two matrices, and so how much change it can hold.
  The rank is the width of the adapter's two matrices, and so how much change it can hold.
$\alpha$ sets the scale $\alpha / r$ that the adapter's output is multiplied by.
  The scale is what the adapter's output is multiplied by.
A higher $\alpha$ makes the adapter push harder, like a higher learning rate.
  A higher scale makes the adapter push harder, like a higher learning rate.
Rank 8 to 64, with $\alpha$ between $r$ and $2r$.
  Rank 8 to 64, with a scale between 1 and 2.
Before a token is drawn, the unlikely tail is removed: top-k keeps the $k$ most probable tokens, and top-p keeps the smallest set whose probabilities add up to $p$.
  Before a token is drawn, the unlikely tail is removed: top-k keeps a set number of the most probable tokens, and top-p keeps the smallest set whose probabilities add up to a set share.
Top-p adapts to how sure the model is, which a fixed $k$ cannot.
  Top-p adapts to how sure the model is, which a fixed number of tokens cannot.
An untrained GPT-2 small scores $\log 50{,}257 = 10.8$.
  An untrained GPT-2 small scores the log of 50,257, which is 10.8.
Numbers that can be predicted before a run starts: the first pretraining loss is $\log V$, and the first DPO loss is $\log 2 = 0.693$.
  Numbers that can be predicted before a run starts: the first pretraining loss is the log of the vocabulary's size, and the first DPO loss is the log of 2, which is 0.693.
`;
const lines = sentences.trim().split('\n').map(l => l.trim());
module.exports = { names, sentences: Object.fromEntries(lines.flatMap((l, i) => (i % 2 ? [] : [[l, lines[i + 1]]]))) };
