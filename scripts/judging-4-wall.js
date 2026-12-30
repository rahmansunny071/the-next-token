// Post-training by judging, the fourth story: picking a token is a jump, so no gradient gets from the reward to the policy, and how to go round it.
// Every number is from chapter 5, sections 2.1 to 2.3.
PLAY.add('judging-4-wall', `
# Why a score cannot be pushed back, and the way round | card: The way round
source: ch05_rl_alignment.md, section 2 "Learning from a score: the policy gradient"

topic: The obvious plan
> picture | wall-plan
~ plan | @obvious
Guide: The obvious plan is to train the policy as before, with the reward as the loss. Two things stop it.
~ target | @first
Guide: The first is that there is no correct answer. A reward of 7 does not say which token should have been different, or what it should have been.
~ block | @second
Guide: The second is that the reward cannot be backpropagated into the policy.
topic: What backpropagation needs
> picture | wall-smooth
~ smooth | @calculation
Guide: At each calculation, backpropagation asks: if the input moves by a tiny amount, by how much does the output move?
~ yes | @multiply
Guide: Multiply 3 by 2.00, and then by 2.01. The output moves from 6.00 to 6.03, a little. A calculation like that is smooth.
~ chain | @inside
Guide: Everything inside a transformer is smooth. That is why copying works.
topic: Picking a token is a jump
> picture | wall-jump
~ lay | @Lay
Guide: Lay the probabilities end to end on a line. Mutex takes 0.20, lock takes 0.50, and thread takes 0.30.
~ draw | @random
Guide: Draw one random number, say 0.15. It falls in the stretch of mutex, so mutex is picked.
~ shrink | @probability
= The probability of mutex shrinks from 0.20 to 0.16. What happens to the pick? | It changes a little | Nothing changes | It becomes lock
~ still | @edge
Guide: Nothing. The edge is still above 0.15.
~ jump | @edge
Guide: At 0.12, the edge has crossed it. The pick is lock: a different answer, and a different reward.
~ flat | @Flat
Guide: Flat, and then a sudden switch. The gradient cannot get through that.
topic: The way round
> picture | wall-round
~ fixed | @stop
Guide: So stop trying. Take the answer as a fixed piece of text, as if it were a row of training data.
~ ask | @likely
Guide: And ask a question that is smooth: how likely was the policy to write exactly this text?
topic: Read the probabilities off
> picture | wall-read
~ write | @question
Guide: The question is: what stops two threads writing at once? The policy wrote: use a mutex. The reward model scored it.
~ again | @policy
Guide: Now the policy reads the finished text in one forward pass, with gradients kept. Nothing is picked in this pass.
~ three | @word
Guide: For each word of the answer, look up the probability it gave to that word: 0.40 for use, 0.90 for a, and 0.20 for mutex.
~ open3 | @chain
Guide: From these numbers back to the weights there is an unbroken chain of smooth calculations.
~ recap | @gradient
say aloud: Why can no gradient go back through the picking of a token? || The pick stays the same, and then it switches all at once. There is no slope to follow.
~ open
leaves open: The three probabilities can now be pushed up or down. Which way, and how hard?
door: derivation | read
math: To see the three lookups, press Show the math.
topic: Move the edge yourself
> picture | wall-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    read: `<p>The prompt and the answer are joined into one sequence. At each position the policy gives a list of 50,257 probabilities in GPT-2 small, one for every vocabulary entry. From the list at each position before a token of the answer, one number is taken:</p>
      <table><tr><th>The policy has read up to</th><th>The token that was written next</th><th>Its probability</th></tr><tr><td>The end of the prompt</td><td>"Use"</td><td>0.40</td></tr><tr><td>"Use"</td><td>"a"</td><td>0.90</td></tr><tr><td>"Use a"</td><td>"mutex"</td><td>0.20</td></tr></table>
      <p>The policy had the same probabilities while it was writing, but then no gradient was kept. So they are computed again.</p>
      <p class="mute">Chapter 5, section 2.3, "The way round: score the text that was written".</p>`,
  },
});
