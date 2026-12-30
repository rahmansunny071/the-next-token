// RL environments, the thirteenth story: what the run bought, the reward that weighed things differently, and why the score stopped rising. Chapter 5b, sections 5.5 to 5.8.
PLAY.add('envs-13-bought', `
# What the run bought, and why it stopped | card: What the run bought
source: ch05b_rl_environments.md, section 5 "A real environment, from design to result"

topic: The score
> picture | bot-score
~ start | @The
Guide: The headline score is the average of the five categories, on 300 tasks that were set aside. The model started at 52.9.
~ rise | @After
Guide: After 50 steps it had 54.5. After 150 steps, 56.4. After 300 steps, 57.7.
~ where | @Up
= Up to step 150, which category gained more? | Recall | Forgetting
~ forget | @Forgetting
Guide: Forgetting. It rose 18 points. A leak was priced at 1.0, the largest number in the reward. Recall did not move.
topic: Paid one way, reported another
> picture | bot-weigh
~ all | @The
Guide: The reward counted the share of all questions. Forgetting was 15% of them, and volunteering 11%.
~ fifth | @In
Guide: In the headline score, each of the five categories is 20%.
~ both | @So
Guide: So both versions were run for 50 more steps. One reached 56.7, and the other 57.2.
~ noise | @But
Guide: But two runs that differ only in their random draws can differ by about 1.5 points. So a gap of 0.5 does not show which version is better.
door: calculator | weigh
math: To see both rewards on one episode, press Show the math.
topic: Why the score stopped rising
> picture | bot-stopped
~ half | @From
Guide: From step 200 to step 300 the score rose only half a point.
~ miss | @Searches
Guide: Searches missed a note that had been saved, 26% to 50% of the time. If none of the 8 attempts finds it, the group is flat.
~ careful | @And
Guide: And the policy became too careful. Under this reward, I don't know is safe.
topic: A tool did more
> picture | bot-tool
~ tool | @Search
Guide: Search tools that find more lifted the score from 51.8 to 57.9, on the development tasks, with no training at all.
~ more | @That
Guide: That is more than 300 steps of reinforcement learning bought.
~ look | @So
Guide: So look at the tools before training the model. It is often the cheapest place to fix a failure.
~ recap | @Why
say aloud: Why could more steps not fix the searches? || No attempt found the note, so all 8 scored the same. A flat group teaches nothing.
~ open
leaves open: This was one small run. What changes at a larger scale?
topic: Read the run yourself
> picture | bot-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    weigh: `<p>Two ways to turn the passed questions of an episode into the objective term:</p>
      <p class="f">share of all questions = questions passed / questions asked</p>
      <p class="f">average of the five categories = (recall + updating + forgetting + volunteering + abstaining) / 5</p>
      <table><tr><th>Objective</th><th>Headline score</th><th>Forgetting</th><th>Volunteering</th></tr><tr><td>Share of all questions</td><td>56.7</td><td>80.3</td><td>22.7</td></tr><tr><td>Average of the five categories</td><td>57.2</td><td>81.4</td><td>25.6</td></tr></table>
      <p>Each version was run once, from step 150 to step 200.</p>
      <p class="mute">Chapter 5b, section 5.6, "The reward and the headline score weighed things differently".</p>`,
  },
});
