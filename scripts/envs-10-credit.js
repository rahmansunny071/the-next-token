// RL environments, the tenth story: how one reward at the end reaches a turn at the start. Chapter 5b, section 4.3.
PLAY.add('envs-10-credit', `
# One reward at the end, and a turn at the start | card: One reward, many turns
source: ch05b_rl_environments.md, section 4 "Using one in training"

topic: An episode as one row
> picture | crd-row
~ row | @An
Guide: An episode is one long sequence: the instructions, then the policy's turns and the observations in alternation.
~ mask | @Only
Guide: Only the tokens the policy wrote are trained. A mask marks them, like the one used in copying.
~ adv | @The
Guide: The episode has one reward, so it has one advantage. That number is copied to every marked token.
door: formula | row
math: To see the loss of the row, press Show the math.
topic: Why the save gets credit
> picture | crd-save
~ save | @In
Guide: In conversation 1 the user mentions a peanut allergy, and the policy saves a note. Nothing rewards that at the time.
~ later | @Four
Guide: Four conversations later the grader asks about pad thai. The reply is right only because the note exists.
~ all | @So
Guide: So the reward is high, and every token the policy wrote in that episode becomes more likely. That includes the save.
~ rule | @Nobody
Guide: Nobody wrote the rule: save allergies. The attempts that saved it answered more questions correctly.
topic: The useless turns
> picture | crd-useless
~ ask | @In
= In conversation 3 there was also a pointless search. Does it get credit? | No | Yes
~ same | @Yes
Guide: Yes. One episode cannot tell the helpful turns from the rest.
~ many | @Many
Guide: Many episodes can. The pointless search appears in good and bad episodes alike, so its pushes up and down cancel. The save appears mostly in good ones.
~ why | @That
Guide: That is why training needs groups, many tasks and small steps.
~ recap | @How
say aloud: How does a save become more likely, when nothing rewarded it? || It gets the advantage of its whole episode. And it appears mostly in the good ones.
~ open
leaves open: This takes many episodes, and long ones. What does that cost?
topic: Add up the episodes yourself
> picture | crd-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    row: `<p>One row is one episode. The mask is 1 on the tokens the policy wrote, and 0 everywhere else.</p>
      <p class="f">loss = advantage × the SFT loss over the masked tokens</p>
      <table><tr><th>Part of the row</th><th>Mask</th><th>Advantage</th></tr><tr><td>Instructions and user messages</td><td>0</td><td>None</td></tr><tr><td>A turn of the policy</td><td>1</td><td>The advantage of the episode</td></tr><tr><td>A tool result</td><td>0</td><td>None</td></tr></table>
      <p>The advantage is the episode's reward minus the mean of its group.</p>
      <p class="mute">Chapter 5b, section 4.3, "How one reward at the end reaches a turn at the start".</p>`,
  },
});
