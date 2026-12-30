// Post-training by judging, the third story: a language model with one part swapped that gives an answer one score, how it is trained on pairs, and its flaws.
// Every number is from chapter 5, sections 1.4 to 1.6.
PLAY.add('judging-3-reward', `
# The reward model, and what it gets wrong | card: The reward model
source: ch05_rl_alignment.md, section 1 "Preference data and reward models"

topic: A language model with one part swapped
> picture | rew-build
~ copy | @copy
Guide: The reward model starts as a copy of the model that learned by copying. So it already reads language.
~ read | @prompt
Guide: The prompt and the answer go in as one sequence of tokens. Each position gets one hidden vector, 768 numbers in GPT-2 small.
~ swap | @output
Guide: The output layer is taken off. In its place is a small new layer that turns one vector into one number.
~ last | @last
Guide: It reads the last position, because only the last position has seen the whole prompt and the whole answer.
topic: Training on a pair
> picture | rew-pair
~ twice | @winner
Guide: The winner goes through, and then the loser goes through. That is one model, run twice. It gives two scores.
~ right | @higher
Guide: If the winner has the higher score, the loss is small.
~ wrong | @wrong
Guide: If the pair is ranked the wrong way round, the loss is four times larger. Training moves the two scores apart.
door: formula | loss
math: To see the loss on both pairs, press Show the math.
topic: How the update reaches every weight
> picture | rew-back
~ start | @loss
Guide: The loss reads only two numbers, one at the end of each sequence.
~ spread | @position
Guide: But the last position was built by attending to all the positions before it. So the gradient spreads back over the whole sequence, and down through every block.
~ add | @gradients
Guide: The gradients of the two runs are added, and the one set of weights is updated once.
topic: How good can it get?
> picture | rew-good
~ held | @Hold
Guide: Hold out some pairs, and count how often it ranks them as people did. A coin flip gives 50 percent.
~ guess | @raters
= The raters disagree with each other on a quarter of the pairs. What is a good reward model? | 75 percent | 100 percent
~ ceiling | @75
Guide: About 75 percent. That is already as good as a second rater.
topic: What it gets wrong
> picture | rew-flaws
~ long | @comparisons
Guide: In the comparisons, the longer answer usually won. Length is the easiest feature to learn. So longer answers score higher, whatever they say.
~ sure | @Confident
Guide: Confident or flattering text scores high too. It is easier to detect than correctness.
~ far | @unusual
Guide: On unusual answers its scores are wild. It never saw answers like them.
~ recap | @last
say aloud: Why does the reward model read only the last position? || It is the only position that has seen the whole prompt and the whole answer.
~ open
leaves open: Now there is a judge. How can its score change the weights of the policy?
topic: Be the raters yourself
> picture | rew-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    loss: `<div class="math"><i>L</i> = −log <i>σ</i>(<i>r<sub>w</sub></i> − <i>r<sub>l</sub></i>)</div>
      <p><i>r<sub>w</sub></i> is the score of the winner, <i>r<sub>l</sub></i> the score of the loser, and <i>σ</i> the sigmoid, which gives the probability of the pick that people made.</p>
      <table><tr><th>Scores</th><th>Winner minus loser</th><th>Probability of the human choice</th><th>Loss</th></tr><tr><td>Winner 2.0, loser 1.0</td><td>+1</td><td>0.73</td><td>0.31</td></tr><tr><td>Winner 1.0, loser 2.0</td><td>−1</td><td>0.27</td><td>1.31</td></tr></table>
      <p>Before it is used, the scores are shifted so that their average over a reference set of responses is zero. Only differences matter, so its preferences stay the same.</p>
      <p class="mute">Chapter 5, section 1.5, "Training the reward model".</p>`,
  },
});
