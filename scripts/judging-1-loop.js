// Post-training by judging, the first story: the policy, the reward model, and the loop that the rest of the chapter improves.
// Every number is from chapter 5, "The question" and "The whole chapter in one story".
PLAY.add('judging-1-loop', `
# The loop: write, score, compare, update | card: The loop
source: ch05_rl_alignment.md, section "The question"
source: ch05_rl_alignment.md, section "The whole chapter in one story"

topic: No answer key
> picture | loop-nokey
~ twice | @copying
Guide: After copying, the model answers in the right format. But one time the answer may be careful, and the next time careless.
~ nobody | @Nobody
Guide: Nobody can write the one correct reply to: explain what a mutex is.
~ pick | @person
Guide: But a person can say which of two answers is better in a few seconds. And a program can check whether a sum is right.
~ turn | @judgement
Guide: So how does a judgement become an update to the weights?
topic: Two models
> picture | loop-models
~ policy | @policy
Guide: The policy is the model that writes the answers. It is the model being improved. It starts as the model that learned by copying.
~ reward | @reward
Guide: The reward model is a second model. It reads a prompt and a finished answer, and gives one number: the reward.
~ product | @policy
Guide: Only the policy is the product. The reward model exists to help train it.
topic: Write, score, compare
> picture | loop-score
~ write | @policy
Guide: The policy writes three answers to the same prompt.
~ score | @reward
Guide: The reward model scores them: 4, 7 and 5.
~ usual | @usual
Guide: What is usual for this prompt? The average, about 5.3. That number is the baseline.
~ compare | @Compare
Guide: Compare each answer with the usual. The result is its advantage.
door: derivation | advantage
math: To see the three advantages, press Show the math.
topic: The update
> picture | loop-update
~ sft | @loss
Guide: The loss of copying makes a text more likely. Take that same loss for each answer, and multiply it by the answer's advantage.
~ up | @above
Guide: The answer above the usual becomes more likely.
~ down | @below
Guide: The answer below the usual gets the same update with its sign flipped. It becomes less likely.
~ still | @near
Guide: The answer near the usual is left almost alone.
~ who | @policy
Guide: Only the policy changes. The reward model does not.
door: derivation | update
math: To see the strength of each update, press Show the math.
topic: What goes wrong with this loop
> picture | loop-wrong
~ thrown | @Writing
Guide: Writing answers is the slow part. And after one update they are thrown away, because an older policy wrote them.
~ guess | @longer
= The reward model likes longer answers a little too much. What happens after thousands of rounds? | Nothing, it is a small flaw | The answers grow long
~ hack | @policy
Guide: The policy learns to please the reward model, and not people. Answers grow long, flattering and padded, and their scores keep rising. This is reward hacking.
~ rough | @usual
Guide: And the usual is a rough guess, from three answers.
~ recap | @judgement
say aloud: How does a judgement train the policy? || Write, score, compare with the usual, and make the better answers more likely.
~ open
leaves open: Where does the reward model get its idea of better?
topic: Be the reward model yourself
> picture | loop-yourself
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    advantage: `<p>The average of 4, 7 and 5 is about 5.3. Each reward minus the average:</p>
      <table><tr><th>Answer</th><th>Reward</th><th>Advantage</th></tr><tr><td>First</td><td>4</td><td>−1.3</td></tr><tr><td>Second</td><td>7</td><td>+1.7</td></tr><tr><td>Third</td><td>5</td><td>−0.3</td></tr></table>
      <p class="mute">Chapter 5, "The whole chapter in one story".</p>`,
    update: `<table><tr><th>Advantage</th><th>Its loss</th><th>What happens</th></tr><tr><td>+1.7</td><td>The SFT loss, at 1.7 times its normal strength</td><td>More likely</td></tr><tr><td>−1.3</td><td>The SFT loss with its sign flipped</td><td>Less likely</td></tr><tr><td>−0.3</td><td>Almost nothing</td><td>Left almost alone</td></tr></table>
      <p>The score never travels through the policy's network. It sets the direction and the strength of an ordinary SFT update.</p>
      <p class="mute">Chapter 5, "The whole chapter in one story".</p>`,
  },
});
