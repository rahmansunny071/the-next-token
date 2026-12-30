// Post-training by judging, the tenth story: one iteration of PPO, followed through the token "lock", then the four models and the cost.
// Every number is from chapter 5, sections 3.7 to 3.10.
PLAY.add('judging-10-iteration', `
# One iteration of PPO, followed through one token | card: One iteration of PPO
source: ch05_rl_alignment.md, section 3 "RLHF with PPO"

topic: Write and score
> picture | iter-write
~ prompt | @prompt
Guide: The prompt is: explain what a mutex is. The policy writes a sentence, and one of its tokens is lock.
~ store | @gave
Guide: It gave lock a probability of 0.20. That number is stored.
~ score | @reads
Guide: The reward model reads the whole answer and gives 1.2. Its scores are centred on zero, so this is a good answer.
topic: From the reward to the advantage
> picture | iter-advantage
~ start | @penalty
Guide: First the KL penalty comes off. The policy has already moved away from the reference, so 0.2 is taken, and 1.0 is left.
~ predict | @Before
Guide: Before the token lock, the value model expected 0.4.
~ adv | @advantage
Guide: So the advantage of lock is 0.6. Things went better than usual, and lock should become more likely.
door: derivation | trace
math: To see each number worked out, press Show the math.
topic: Train on it several times
> picture | iter-train
~ one | @first
Guide: In the first pass lock is at 0.20. The ratio is 1, and the update raises it.
~ two | @second
Guide: In the second pass it is at 0.23. The ratio is 1.15, still inside the clip.
~ three | @third
= In the third pass it is at 0.25, and the ratio is 1.25. What happens? | It is raised again | Nothing more
~ stop | @more
Guide: Nothing more. The clip counts the ratio as 1.2, so raising it further earns nothing.
~ throw | @value
Guide: The value model also learns: next time it expects more here. Then the answer is thrown away, and the updated policy writes new ones.
topic: The four models
> picture | iter-four
~ policy | @policy
Guide: The policy writes the answers. It is trained.
~ reward | @reward
Guide: The reward model gives the reward, and the reference gives the penalty. Both are frozen.
~ value | @predicts
Guide: The value model predicts the reward before each token. It is trained.
~ loss | @losses
Guide: So there are two losses. Each one goes back through its own model only.
door: formula | losses
math: To see the two losses, press Show the math.
topic: What it costs
> picture | iter-cost
~ stack | @memory
Guide: That is four models in memory at once. For GPT-2 small it is 4.5 gigabytes, against 2.0 for copying.
~ write | @writing
Guide: And the writing is paid for again in every iteration. It is the most expensive method so far.
~ rice | @rice
Guide: Here is how it fails. Asked if it is safe to eat rice left out overnight, a hacked policy writes five paragraphs, three warnings and a compliment.
~ want | @wanted
Guide: The person wanted one sentence. The penalty limits this. It does not remove it.
~ recap | @models
say aloud: Which of the four models are trained, and which are frozen? || The policy and the value model are trained. The reward model and the reference are frozen.
~ open
leaves open: Can the same goal be reached with none of this machinery?
door: calculator | memory
math: To see how the 4.5 gigabytes add up, press Show the math.
topic: Switch parts off yourself
> picture | iter-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    trace: `<table><tr><th>Step</th><th>Number</th></tr><tr><td>The reward</td><td>+1.2</td></tr><tr><td>The KL penalty: over the whole answer the policy's log-probabilities are 2.0 higher in total than the reference's</td><td>0.1 × 2.0 = 0.2</td></tr><tr><td>What is left of the reward</td><td>1.2 − 0.2 = 1.0</td></tr><tr><td>What the value model predicted before "lock"</td><td>0.4</td></tr><tr><td>The advantage of "lock"</td><td>1.0 − 0.4 = +0.6</td></tr></table>
      <p>The settings are a clip range of 0.2, a KL penalty strength of 0.1, γ = 1 and λ = 1.</p>
      <p class="mute">Chapter 5, section 3.8, "One iteration, traced with numbers".</p>`,
    losses: `<p>The policy's loss is minus the clipped objective, minus a small bonus for the entropy H, which is how spread out its probabilities are:</p>
      <p class="f">L<sub>policy</sub> = −L<sup>CLIP</sup>(θ) − c<sub>e</sub> H[π<sub>θ</sub>]</p>
      <p>c<sub>e</sub> is around 0.01. The bonus keeps the policy trying other tokens. The value model's loss is its squared error, where R̂<sub>t</sub> is the reward that really followed token t:</p>
      <p class="f">L<sub>value</sub> = (V(s<sub>t</sub>) − R̂<sub>t</sub>)²</p>
      <p>A batch of 64 answers is cut into 4 small batches of 16, and 4 passes are made. That is 16 gradient steps from one round of writing.</p>
      <p class="mute">Chapter 5, section 3.7, "One iteration, step by step".</p>`,
    memory: `<table><tr><th>Model</th><th>GPT-2 small</th><th>Qwen3-4B</th></tr><tr><td>Policy, trained</td><td>2.0 GB</td><td>64 GB</td></tr><tr><td>Value model, trained</td><td>2.0 GB</td><td>64 GB</td></tr><tr><td>Reference, frozen, in 16 bits</td><td>0.25 GB</td><td>8 GB</td></tr><tr><td>Reward model, frozen, in 16 bits</td><td>0.25 GB</td><td>8 GB</td></tr><tr><td>Together, before any activations</td><td>4.5 GB</td><td>144 GB</td></tr></table>
      <p class="mute">Chapter 5, section 3.10, "What it costs, and how it fails".</p>`,
  },
});
