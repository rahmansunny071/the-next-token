// Post-training by judging, the seventh story: the probability ratio that re-counts an old batch, and the clip that limits it.
// Every number is from chapter 5, section 3.4.
PLAY.add('judging-7-clip', `
# Using a batch again: the ratio and the clip | card: Using a batch again
source: ch05_rl_alignment.md, section 3.4 "Addition 1: reusing a batch, with the ratio and the clip"

topic: What we would like
> picture | clip-reuse
~ plain | @plain
Guide: The plain loop writes 64 answers, takes one gradient step, and throws the 64 away.
~ like | @several
Guide: We would like several gradient steps on the same 64.
~ stale | @first
Guide: But after the first step the policy has changed. The 64 answers were written by the old one, so they are stale.
topic: Count the old batch again
> picture | clip-count
~ under | @old
Guide: The old policy gave mutex 0.20. The current policy gives it 0.40. A new batch would have it twice as often.
~ twice | @count
Guide: So count each mutex in the old batch twice.
~ ask | @probability
= If its probability fell from 0.50 to 0.25, how is each one counted? | At half | Twice
~ half | @half
Guide: At half. A new batch would have it half as often.
~ name | @factor
Guide: This correction factor is the probability ratio: the current probability, divided by the old one.
door: formula | ratio
math: To see the ratio written out, press Show the math.
topic: What the ratio does not say
> picture | clip-says
~ good | @say
Guide: The ratio does not say that a token is good. That is still the job of the advantage.
~ both | @token
Guide: Each token contributes its ratio times its advantage. With an advantage of 1.7 and a ratio of 2, that is 3.4.
~ steps | @step
Guide: At the first step every ratio is 1, because the policy that wrote the batch is the one being updated.
~ away | @step
Guide: After one step it may be 1.1, and after two steps 1.15. The batch grows stale, and the ratio corrects for it.
topic: The clip
> picture | clip-clip
~ run | @old
Guide: A token that the old policy gave 0.01 and the current one gives 0.30 would be counted 30 times.
~ hold | @clips
Guide: So PPO clips the ratio. It is held between 0.8 and 1.2.
~ flat | @good
Guide: Once a good token is 20 percent more likely, there is nothing more to gain from this batch.
~ back | @wrong
Guide: But a move in the wrong direction is never clipped. The full penalty stays.
~ recap | @clip
say aloud: What does the clip take away, and what does it never take away? || The reason to keep moving in a direction that already looks good. Never the penalty for moving in a bad one.
~ open
leaves open: The ratio is settled. But what is the usual score, when one prompt is easy and another is hard?
door: formula | clip
door: calculator | cases
math: To see the clip written out, press Show the math.
topic: Take the steps yourself
> picture | clip-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    ratio: `<p>For the token a<sub>t</sub> written at step t, after everything before it, s<sub>t</sub>:</p>
      <p class="f">r<sub>t</sub>(θ) = π<sub>θ</sub>(a<sub>t</sub> | s<sub>t</sub>) / π<sub>θ old</sub>(a<sub>t</sub> | s<sub>t</sub>)</p>
      <p>π<sub>θ</sub> is the current policy and π<sub>θ old</sub> is the policy that wrote the batch. In the first case the ratio is 0.40 / 0.20 = 2, and in the second it is 0.25 / 0.50 = 0.5. With an advantage of +1.7 the token contributes 2 × 1.7 = 3.4 in the first case and 0.5 × 1.7 = 0.85 in the second.</p>
      <p>The ratio is a different thing from the reward, which is also written with an r.</p>
      <p class="mute">Chapter 5, section 3.4, "Idea 1: re-count the old batch with a ratio".</p>`,
    clip: `<p class="f">L<sup>CLIP</sup>(θ) = average over tokens of min( r<sub>t</sub>(θ) Â<sub>t</sub> , clip(r<sub>t</sub>(θ), 1 − ε, 1 + ε) Â<sub>t</sub> )</p>
      <p>Â<sub>t</sub> is the advantage, and ε is the clip range, around 0.2. This is to be made as large as possible.</p>`,
    cases: `<table><tr><th>Advantage</th><th>Ratio</th><th>Unclipped</th><th>Clipped</th><th>The smaller one</th><th>Meaning</th></tr><tr><td>+2</td><td>1.5</td><td>3.0</td><td>2.4</td><td>2.4</td><td>A good token already made 50% more likely. Flat here, so no further gradient</td></tr><tr><td>+2</td><td>0.5</td><td>1.0</td><td>1.6</td><td>1.0</td><td>A good token made less likely. The gradient pulls it back up</td></tr><tr><td>−2</td><td>1.5</td><td>−3.0</td><td>−2.4</td><td>−3.0</td><td>A bad token made more likely. The full penalty applies</td></tr></table>
      <p>Taking the smaller one means always believing the less favourable version.</p>
      <p class="mute">Chapter 5, section 3.4, "Idea 2: do not let the ratio run away, the clip".</p>`,
  },
});
