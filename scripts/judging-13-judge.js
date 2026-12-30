// Post-training by judging, the thirteenth story: a model in place of the raters, a written constitution, and how a judge is checked.
// Every number is from chapter 5, section 5.
PLAY.add('judging-13-judge', `
# A model in place of the raters, and a constitution | card: A model in place of the raters
source: ch05_rl_alignment.md, section 5 "RLAIF and constitutional AI"

topic: A model in place of the raters
> picture | judge-swap
~ slow | @Comparisons
Guide: Comparisons made by people are slow, expensive and inconsistent. So ask a strong model which of two answers is better.
~ same | @changes
Guide: This changes who picks. It does not change how the policy is trained. The picks go to PPO or to DPO, as before.
~ ceiling | @ceiling
Guide: It has a ceiling: the policy cannot become better than the judge can recognise.
~ circle | @risk
Guide: And a risk. If the judge likes answers that sound confident, the policy learns to sound confident.
topic: A written list of principles
> picture | judge-list
~ list | @constitution
Guide: A constitution is a written list of principles. It gives the judge something explicit to go by.
~ first | @asked
Guide: Here the model is asked about a bridge. It answers: the bridge was completed in 1887.
~ critique | @principle
Guide: The principle is: say when you are not sure. The model criticises its own answer. It is not certain of the year.
~ revise | @rewrites
Guide: So it rewrites it: the bridge was completed in the late 1880s, and I am not certain of the exact year.
~ sft | @trained
Guide: The policy is trained on the rewritten answer, by copying. The first answer is thrown away.
topic: Then it compares
> picture | judge-compare
~ two | @Next
Guide: Next, the model writes two answers to each new prompt, and judges which one follows the principles better.
~ people | @person
Guide: No person writes or compares an answer. People write the constitution, and check the result.
~ plain | @plain
Guide: So the values are written down in plain language, where they can be read, argued about and changed.
topic: How the judge is asked
> picture | judge-ask
~ soft | @probability
Guide: Read the probability of A and of B. 0.8 against 0.2 says more than a bare A.
~ ask | @favour
= Judges favour the answer that is shown first. How can that be cancelled? | Ask a second judge | Ask again, swapped
~ swap | @swapped
Guide: Ask again with the two swapped, and take the average. Then drop the pairs that end close to 0.5.
~ check | @trust
Guide: Before you trust a judge, run it on a few hundred pairs that people have labelled. Does it agree with them as often as they agree with each other?
~ recap | @picks
say aloud: When a model makes the picks, what changes, and what stays the same? || Only who makes the picks changes. The training stays the same.
~ open
leaves open: For some tasks nobody has to be asked at all. What if a program can check the answer?
topic: Catch the judge yourself
> picture | judge-yourself
> play
`);
