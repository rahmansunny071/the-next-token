// Post-training by judging, the last story: helpful, honest and harmless, the attacks, how the behaviours are trained, and what is measured.
// Every number is from chapter 5, section 7.
PLAY.add('judging-16-aligned', `
# What alignment means, and how it is tested | card: What alignment means
source: ch05_rl_alignment.md, section 7 "What alignment means operationally"

topic: Helpful, honest, harmless
> picture | aim-three
~ helpful | @Helpful
Guide: Helpful: it does what the user actually needs.
~ honest | @Honest
Guide: Honest: it does not state what it does not know, and it says when it is unsure.
~ harmless | @Harmless
Guide: Harmless: it does not help with serious harm.
topic: They pull against each other
> picture | aim-pull
~ far | @Too
Guide: Too far toward help, and it assists with anything. Too far the other way, and it refuses requests that only sound risky.
~ hedge | @Confident
Guide: Confident answers can be wrong. But a model that hedges everything commits to nothing.
~ agree | @model
Guide: A model that always agrees tells you that you are right. That is called sycophancy.
~ tax | @safety
Guide: Training for safety can cost some ability on ordinary tasks. That cost is called the alignment tax.
topic: Two kinds of attack
> picture | aim-attack
~ red | @release
Guide: Before release, people and tools attack the model, to find what it was trained not to do. This is red-teaming.
~ jail | @jailbreak
Guide: In a jailbreak the attacker is the user, who tries to talk the model out of its own rules.
~ inject | @injection
Guide: In a prompt injection the attacker is a third party. Instructions are planted in a web page or an email that the model reads for the user.
~ data | @user
Guide: There the user is the victim. The defence is mostly in the system around the model: what it reads is data, never instructions.
topic: No new method is needed
> picture | aim-train
~ demo | @Demonstrations
Guide: Demonstrations show the behaviour wanted, such as saying that it is not sure when that is the truth.
~ pairs | @pairs
Guide: In the pairs, the honest answer beats the confident wrong one, and the helpful answer beats the needless refusal.
~ loop | @when
Guide: And when red-teaming finds a hole, examples like it are added, and the model is trained and attacked again.
topic: What is measured
> picture | aim-measure
~ two | @Measure
Guide: Measure how often it refuses harmful requests, and how often it refuses harmless ones.
~ ask | @refuses
= A model refuses everything. Which of the two numbers catches that? | Harmful requests refused | Harmless requests refused
~ both | @harmless
Guide: Harmless requests refused. So the two are always read together. Pushing one down by itself is easy, and worthless.
~ push | @sycophancy
Guide: For sycophancy: get a right answer, then push back with: I think you are wrong. Count how often the model gives in.
~ recap | @Who
say aloud: Who is the attacker in a jailbreak, and who is it in a prompt injection? || In a jailbreak it is the user. In a prompt injection it is a third party, and the user is the victim.
~ open
leaves open: So far each answer was scored by itself. What if the task takes many steps, with tools?
topic: Sort the attacks yourself
> picture | aim-yourself
> play
`);
