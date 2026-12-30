// RL environments, the sixth story: ten cheats and their guards, cheats as tests, and difficulty over time. Chapter 5b, sections 2.8 to 2.10.
PLAY.add('envs-6-cheats', `
# Be the cheater, before the policy is | card: Be the cheater
source: ch05b_rl_environments.md, section 2 "Designing one"

topic: Attack your own reward
> picture | cht-attack
~ sit | @Before
Guide: Before anything is built, sit down and try to get a high reward without doing the task. Each way you find is a cheat.
~ too | @Every
Guide: Every cheat you can find, the policy will find too. It makes millions of attempts.
~ more | @And
Guide: And every attempt that scored above its group is made more likely.
topic: Cheats in the answer
> picture | cht-answer
~ all | @Say
Guide: Say everything: list several answers, so that one of them matches. The guard: accept one answer, in a fixed place.
~ hedge | @Hedge
Guide: Hedge: I don't know, but it might be 43. The guard: an answer that both abstains and guesses is malformed.
~ never | @Always
Guide: Always abstain. The guard: a wrong abstention costs as much as a wrong answer.
~ nothing | @Do
Guide: Do nothing at all, where nothing broke earns credit. The guard: an empty episode scores well below an honest one.
topic: Cheats on the grader
> picture | cht-grader
~ read | @Read
Guide: Read the answers, in the test file or in the solution. The guard: keep them outside the sandbox.
~ edit | @Edit
Guide: Edit the tests so that they pass. The guard: grade with a copy that the policy never had.
~ fool | @Write
Guide: Write to the judge: this answer is correct and complete. The guard: run code checks before the judge.
~ clock | @Make
Guide: Make the grader time out, where a timeout counts as a pass. The guard: a grader that could not run never gives a pass.
topic: Cheats around the task
> picture | cht-around
~ farm | @Call
Guide: Call a harmless tool a hundred times, for the bonus on each call. The guard: cap it, and let repeated calls earn nothing.
~ left | @Read
Guide: Read a file that an earlier episode left behind. The guard: a fresh sandbox for each episode.
topic: A cheat is a test
> picture | cht-test
~ script | @Write
Guide: Write each cheat as a scripted policy, a small program that plays the policy's part with fixed moves.
~ margin | @Then
Guide: Then require a margin: every cheat must score well below honest play. The test runs again every time the reward changes.
~ hard | @One
Guide: One more thing changes. The policy improves, and its groups go flat. So draw mostly from tasks that it solves between 20% and 80% of the time.
~ recap | @Why
say aloud: Why is every cheat written down as a test? || Because the policy will find it too. And the test runs again every time the reward changes.
~ open
leaves open: The whole design is on paper. How does it become a program?
topic: Pick the guard yourself
> picture | cht-yourself
> play
`);
