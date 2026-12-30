// RL environments, the fifth story: the six rules for a reward. Chapter 5b, section 2.7.
PLAY.add('envs-5-reward', `
# The reward: the policy learns what is paid for | card: The reward
source: ch05b_rl_environments.md, section 2 "Designing one"

topic: Look at what happened
> picture | rwd-look
~ claim | @Grade
Guide: Grade the outcome, not the claim. Open the note store. Run the tests. Read the database.
~ learn | @A
Guide: A policy that is trained on its own reports learns to report success.
~ who | @Use
Guide: Use code where code can check, a judge model where it cannot, and people to check the judge.
~ path | @And
Guide: And do not grade the path. A policy may find a better route.
topic: A reward is made of terms
> picture | rwd-terms
~ main | @The
Guide: The objective term says whether the task was done. Here it is the share of questions answered correctly, between 0 and 1.
~ minus | @A
Guide: A penalty is for something that must not happen, such as a forgotten fact that appears again.
~ small | @A
Guide: A small bonus pays for the right reason. A small budget charges for too many notes.
~ veto | @And
Guide: And a veto removes all the credit, when a cheat was detected.
door: formula | terms
math: To see the terms written out, press Show the math.
topic: The largest number moves first
> picture | rwd-largest
~ two | @One
= One term is worth 1.0, and another 0.05. Which behaviour changes first? | The one worth 1.0 | Both at the same time
~ first | @The
Guide: The one worth 1.0. It can put two episodes of a group a whole point apart. So it moves the weights about twenty times as hard.
~ say | @The
Guide: The sizes are a statement of priorities. A penalty of 1.0 for a leak says: no amount of good recall buys back one leak.
door: derivation | twenty
math: To see why, press Show the math.
topic: Paying for steps on the way
> picture | rwd-shaping
~ shape | @Shaping
Guide: Shaping means paying for steps on the way. It gives signal early, when the policy rarely finishes the task.
~ calls | @But
Guide: But pay 0.1 for each successful tool call, and the policy learns to call tools.
~ cap | @So
Guide: So keep every shaping term small beside the objective, and cap it.
topic: Weigh it like the score you report
> picture | rwd-weigh
~ report | @Say
Guide: Say you report the average of five categories, and the reward is the share of all questions answered.
~ few | @Then
Guide: Then a category with few questions counts for little in training, and for a fifth in the report. Decide which one you mean, and make them the same.
~ recap | @What
say aloud: What does the policy learn from a reward? || Exactly what is paid for. And the term with the largest size changes first.
~ open
leaves open: What if the reward can be collected without doing the task?
topic: Set the terms yourself
> picture | rwd-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    terms: `<p class="f">reward = objective term + bonus − penalty − budget, and nothing after a veto</p>
      <table><tr><th>Kind of term</th><th>Example</th><th>Size</th></tr><tr><td>Objective term</td><td>The share of questions answered correctly</td><td>The main term, between 0 and 1</td></tr><tr><td>Penalty</td><td>A forgotten fact appears again</td><td>Large. Larger than anything good behaviour can earn back</td></tr><tr><td>Bonus</td><td>Gave the right reason for not answering</td><td>Small</td></tr><tr><td>Budget</td><td>Too many notes, too long a profile</td><td>Small, and zero inside the budget</td></tr><tr><td>Veto</td><td>A cheat was detected</td><td>Removes all the credit of the episode</td></tr></table>
      <p class="mute">Chapter 5b, section 2.7, "Decision 6: the reward".</p>`,
    twenty: `<p>With GRPO, the advantage of an episode is its reward minus the mean of its group. The update is the advantage times the SFT gradient.</p>
      <p class="f">1.0 / 0.05 = 20</p>
      <p>A term worth 1.0 can put two episodes of one group a whole point apart. A term worth 0.05 can put them 0.05 apart. So the first difference moves the weights about twenty times as hard as the second.</p>
      <p class="mute">Chapter 5b, section 2.7, rule 4.</p>`,
  },
});
