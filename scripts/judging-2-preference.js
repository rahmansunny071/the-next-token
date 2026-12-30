// Post-training by judging, the second story: how a pick between two answers becomes a probability that a model can be trained on.
// Every number is from chapter 5, sections 1.1 to 1.3.
PLAY.add('judging-2-preference', `
# Preference data: from a pick to a probability | card: Preference data
source: ch05_rl_alignment.md, section 1 "Preference data and reward models"

topic: Comparing is easier than writing
> picture | pref-easier
~ ten | @experts
Guide: Ask ten experts to write the ideal answer to a hard question. You get ten different answers, and a long wait.
~ two | @Show
Guide: Show them two answers, and ask which is better. They answer in seconds, and mostly agree.
topic: One row of preference data
> picture | pref-row
~ prompt | @prompt
Guide: One row holds a prompt, two answers, and which one won. The prompt is: explain what a mutex is.
~ both | @lock
Guide: Answer A calls it a lock that lets only one thread at a time into a section of code. Answer B calls it a kind of variable used in programs.
~ won | @preferred
Guide: A is preferred. A is the winner, and B is the loser.
topic: How the rows are collected
> picture | pref-collect
~ prompts | @prompts
Guide: Choose prompts that look like what users will send.
~ sample | @Sample
Guide: Sample two or more answers for each from the model that learned by copying.
~ raters | @people
Guide: Several people compare the same pair, following written guidelines.
~ soft | @prefer
Guide: If 2 of 3 people prefer A, the target can be 0.67 instead of 1.
~ rank | @person
= One person ranks four answers at once. How many pairs is that? | 2 | 4 | 6
~ pairs | @Six
Guide: Six pairs, for one read of the prompt. They are kept together in one batch, or the model would see the same answers again and again and memorise them.
door: formula | pairs
math: For the count of the pairs, press Show the math.
topic: From a pick to a probability
> picture | pref-rule
~ hidden | @Training
Guide: Training needs a number to push on. So assume that every answer has a hidden score, its reward, and that people prefer the higher one, with some noise.
~ even | @equal
Guide: With equal scores, it is a coin flip.
~ one | @point
Guide: One point higher, and it is preferred about three times in four.
~ more | @difference
Guide: With a difference of 1.5, about 82 of 100 people would pick the first.
door: formula | rule
math: To see the rule, the Bradley-Terry model, press Show the math.
topic: Only the difference matters
> picture | pref-shift
~ low | @Scores
Guide: Scores of 2.0 and 0.5 give 82 of 100.
~ high | @hundred
Guide: Add a hundred to both, and it is still 82.
~ recap | @pick
say aloud: How does a pick become a number to train on? || Each answer gets a hidden score. The difference of the two scores gives the probability of the pick.
~ open
leaves open: But the score is hidden. Which model can learn it?
door: derivation | shift
math: To check that nothing changes, press Show the math.
topic: Move the scores yourself
> picture | pref-yourself
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    pairs: `<div class="math"><i>K</i> (<i>K</i> − 1) / 2</div><p>That is the number of pairs in a ranking of <i>K</i> responses. For 4 responses: 4 × 3 / 2 = 6.</p>
      <p class="mute">Chapter 5, section 1.2.</p>`,
    rule: `<div class="math"><i>P</i>(<i>y<sub>w</sub></i> is preferred to <i>y<sub>l</sub></i>) = <i>σ</i>(<i>r</i>(<i>x</i>, <i>y<sub>w</sub></i>) − <i>r</i>(<i>x</i>, <i>y<sub>l</sub></i>)), &nbsp; <i>σ</i>(<i>u</i>) = 1 / (1 + e<sup>−<i>u</i></sup>)</div>
      <p><i>x</i> is the prompt, <i>y<sub>w</sub></i> the winner, <i>y<sub>l</sub></i> the loser and <i>r</i> the hidden score. The sigmoid <i>σ</i> squeezes any number into the range 0 to 1.</p>
      <table><tr><th>Difference of the scores</th><th>Probability</th></tr><tr><td>0</td><td>0.5</td></tr><tr><td>1</td><td>0.73</td></tr><tr><td>1.5</td><td>0.82</td></tr></table>
      <p>It is the same model that underlies chess ratings.</p>
      <p class="mute">Chapter 5, section 1.3, "The Bradley-Terry model".</p>`,
    shift: `<div class="math"><i>σ</i>(2.0 − 0.5) = <i>σ</i>(102.0 − 100.5) = <i>σ</i>(1.5) = 0.82</div>
      <p class="mute">Chapter 5, section 1.3.</p>`,
  },
});
