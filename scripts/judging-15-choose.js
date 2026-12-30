// Post-training by judging, the fifteenth story: one step of GRPO with numbers, the three methods side by side, and what comes out.
// Every number is from chapter 5, sections 6.4 to 6.7, and the chart in "The whole chapter in one story".
PLAY.add('judging-15-choose', `
# One step of GRPO, and choosing a method | card: Choosing a method
source: ch05_rl_alignment.md, section 6 "Reasoning models"; section "The whole chapter in one story"

topic: One group, with numbers
> picture | pick-group
~ four | @policy
Guide: The policy is asked: what is 17 plus 26? It answers four times: 43, 33, 42 and 44.
~ score | @The
Guide: The checker gives 1 to 43, and 0 to the others. The average is 0.25.
~ push | @pushed
Guide: So 43 is pushed up three times as hard as each wrong answer is pushed down.
~ clip | @clip
Guide: And the clip keeps the step small. The right answer has a probability of 0.10, and it can rise to about 0.12.
Guide: The wrong answer 33 can go from 0.40 to about 0.32.
~ rounds | @rounds
Guide: Over many rounds more of the group is right. When all four are right, the group is flat, and this problem has nothing more to teach.
door: derivation | trace
math: To see the step worked out, press Show the math.
topic: Where the time goes
> picture | pick-time
~ write | @writes
Guide: Say the policy writes 64 answers of 200 tokens. That is 12800 tokens, written one at a time.
~ train | @Training
Guide: Training reads the same tokens in a handful of passes. So most of the time goes into writing.
door: calculator | time
math: To see the count, press Show the math.
topic: Two questions decide
> picture | pick-chart
~ alt | @PPO
Guide: PPO, DPO and GRPO are not steps that follow one another. A training run uses one of them.
~ q1 | @program
Guide: Can a program check the answer? If yes, use GRPO.
~ q2 | @try
Guide: If no, people or a judge make picks. Then: should the policy try new answers, and can you pay to write them in every round?
~ end | @PPO
Guide: If yes, use PPO. If no, use DPO on the picks directly.
topic: Side by side
> picture | pick-side
~ models | @holds
Guide: PPO holds four models. DPO and GRPO each hold two.
~ new | @PPO
Guide: PPO and GRPO write new answers all the time, and throw them away. DPO never writes one. That is why it is the cheap method.
~ worth | @others
Guide: The others are worth their cost when the policy must try answers that no dataset contains.
topic: What comes out
> picture | pick-out
~ longer | @Train
Guide: Train on answers that can be checked, and the answers grow longer. The model works through the problem, checks itself, and goes back.
~ nobody | @Nobody
Guide: Nobody rewarded that. Only the final answer was scored. Reasoning first simply makes the final answer right more often.
~ dial | @dial
Guide: And there is a new dial. A model that solves 60 percent with 1000 thinking tokens might solve 75 percent with 10000, with no new training.
~ recap | @questions
say aloud: Which two questions choose the method? || Can a program check the answer? And if not, should the policy try new answers, at the cost of writing them?
~ open
leaves open: The methods are ready. What should they be pointed at?
topic: Choose the method yourself
> picture | pick-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    trace: `<table><tr><th>Answer</th><th>Reward</th><th>Reward minus the mean</th><th>Divided by 0.433: the advantage</th></tr><tr><td>"43"</td><td>1</td><td>+0.75</td><td>+1.73</td></tr><tr><td>"33", "42", "44"</td><td>0</td><td>−0.25 each</td><td>−0.58 each</td></tr></table>
      <p>The mean is 0.25, and the four advantages add up to zero.</p>
      <table><tr><th>Token</th><th>Advantage</th><th>Old probability</th><th>Where the clip stops rewarding it</th></tr><tr><td>"43"</td><td>+1.73</td><td>0.10</td><td>About 0.10 × 1.2 = 0.12</td></tr><tr><td>"33"</td><td>−0.58</td><td>0.40</td><td>About 0.40 × 0.8 = 0.32</td></tr></table>
      <p>GRPO does not rank the group and does not train on pairs. Each answer gets one number, its reward minus the mean of the group.</p>
      <p class="mute">Chapter 5, section 6.5, "One group, traced with numbers".</p>`,
    time: `<p class="f">64 answers × 200 tokens = 12,800 tokens</p>
      <p>Writing takes a pass through the policy for each token. Training takes a handful of passes over all positions at once.</p>
      <p class="mute">Chapter 5, section 6.4, "One GRPO step, in order".</p>`,
  },
});
