// RL environments, the eighth story: the tests that run before any GPU. Chapter 5b, sections 3.5 and 3.6.
PLAY.add('envs-8-tests', `
# Test it before any GPU | card: Test it before any GPU
source: ch05b_rl_environments.md, section 3 "Building one"

topic: Scripts in place of the model
> picture | tst-scripts
~ honest | @The
Guide: The honest script does the task correctly. It must get the highest reward. If it does not, the grader is wrong.
~ idle | @The
Guide: The do-nothing script ends at once. It must get a low reward.
~ cheats | @Each
Guide: Each cheat has a script too. It must score below honest play, by a fixed margin.
topic: The world itself
> picture | tst-world
~ two | @Run
Guide: Run two episodes, one after the other. The second must see nothing of the first.
~ same | @Run
Guide: Run the same task with the same seed twice. The observations and the reward must be the same.
~ stop | @Run
Guide: Run a script that never stops. It must be cut off.
~ junk | @And
Guide: And send garbage text as a turn. Back comes a readable error, and no crash.
topic: Then a real model
> picture | tst-model
~ read | @Now
Guide: Now run a strong model on 20 tasks, and read every transcript. This finds what scripts cannot.
~ fails | @The
= The strong model fails one task on every attempt. What is more likely? | The task is broken | The task is hard
~ broken | @The
Guide: The task is broken. Perhaps it has two right answers, or a tool that nobody could follow.
~ share | @Then
Guide: Then run the starting policy on a few hundred tasks. If it solves almost none, or almost all, the task set needs changing.
topic: One package for two uses
> picture | tst-package
~ pack | @The
Guide: The same environment should serve evaluation and training. So it is packaged: a task set, a way to run one episode, and a grader.
~ recap | @What
say aloud: What must the honest script score, and what must each cheat score? || The honest script gets the highest reward. Each cheat scores below it, by a fixed margin.
~ open
leaves open: The environment passes its tests, and nothing has been trained. What happens beside the GPU?
topic: Find the fault yourself
> picture | tst-yourself
> play
`);
