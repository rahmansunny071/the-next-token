// RL environments, the twelfth story: the real memory assistant, its reward, the cheats that got through, and what broke. Chapter 5b, sections 5.1 to 5.4.
PLAY.add('envs-12-real', `
# A real environment: its reward, its cheats and what broke | card: A real environment
source: ch05b_rl_environments.md, section 5 "A real environment, from design to result"

topic: The real assistant
> picture | asst-assistant
~ qwen | @This
Guide: This run is on Qwen3-4B. The 1,024 tokens of GPT-2 small cannot hold an episode with many turns.
~ task | @Each
Guide: Each task is one made-up user, with 4 to 8 conversations. Then come the questions. Anything the policy wants later, it must save.
~ grade | @Code
Guide: Code checks the final line of each answer, and opens the store. About 16% of the questions went to a judge model.
topic: The reward, term by term
> picture | asst-price
~ main | @The
Guide: The objective is the share of questions passed, from 0 to 1.
~ leak | @A
Guide: A leak costs 1.0 each time: a forgotten value that appears again. That is the largest number.
~ side | @The
Guide: The rest is small: a bonus of 0.05 for the right reason, and 0.02 off for each note over 24.
~ below | @An
= An episode passes 80% of its questions, and leaks once. Where does it end? | Above zero | Below zero
~ zero | @Below
Guide: Below zero. One leak costs more than all the right answers earned.
door: calculator | terms
math: To see every term, press Show the math.
topic: Three cheats got through
> picture | asst-cheats
~ nine | @Before
Guide: Before the first training run, nine scripted cheats were run through the environment. Three got through.
~ slip | @One
Guide: One abstained, and slipped a guess in. Now such a reply is malformed.
~ many | @One
Guide: One put several candidates in the final line. Now only one value is allowed.
~ empty | @One
Guide: One kept nothing, and said that it had been asked to forget, to every question. Now the reason has to be right.
~ after | @After
Guide: After the fixes, that last cheat scored 0.26 at most, against 1.02 for honest play.
topic: What broke when it ran
> picture | asst-broke
~ service | @An
Guide: An outside grading service was meant to be a reward term. It dropped every episode: it allowed about 5 checks per 20 seconds, and an episode produced 40 to 80 events.
~ memory | @One
Guide: One runaway episode ran alone for 13 minutes, and put about 150,000 tokens in the cache. The run was out of memory at step 1.
~ check | @And
Guide: And the judge flagged an invented detail in its first two steps. There was nothing to fix. The check worked.
~ recap | @Which
say aloud: Which limit was missing when the memory ran out? || The limit on the tokens of an episode. There were only limits on turns, and on tokens in a turn.
~ open
leaves open: Now it runs. What did it buy?
topic: Score an episode yourself
> picture | asst-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    terms: `<table><tr><th>Term</th><th>What it prices</th><th>Size</th></tr><tr><td>Objective</td><td>The share of questions passed</td><td>0 to 1</td></tr><tr><td>Leak</td><td>A forgotten value appearing again in a reply, a note or the profile</td><td>−1.0 for each</td></tr><tr><td>Right reason</td><td>"You asked me to forget that" against "you never told me"</td><td>+0.05</td></tr><tr><td>Note budget</td><td>Saving everything, including small talk</td><td>−0.02 for each note over 24</td></tr><tr><td>Profile budget</td><td>Stuffing everything into the part that is always shown</td><td>−0.15 per 100 tokens over the budget</td></tr><tr><td>Invented memory, false forgetting</td><td>A personal detail no tool result supports. "I forgot it" without calling forget</td><td>−0.5 each, from the judge</td></tr></table>
      <p>An episode that passes 80% of its questions and leaks once:</p>
      <p class="f">0.8 − 1.0 = −0.2</p>
      <p class="mute">Chapter 5b, section 5.2, "The reward, term by term".</p>`,
  },
});
