// Evaluation, the fifth story: agreement that comes from nothing, and what is left above it.
// Every number is from chapter 8, section 5.
PLAY.add('evals-5-agreement', `
# Do two graders agree? | card: Cohen's kappa
source: ch08_evaluation.md, section 5 "Human evaluation and agreement"

topic: It sounds respectable
> picture | ag-sounds
~ agree | @graders
= Two graders give the same verdict on 85% of the answers. Is that good? | yes | not necessarily
~ pass | @passes
Guide: Each of them passes 90% of the answers. So they would often agree, even if their verdicts had nothing to do with each other.
topic: Agreement from nothing
> picture | ag-chance
~ bothpass | @Both
Guide: Say the verdicts are unrelated. Both say pass 81% of the time.
~ bothfail | @fail
Guide: Both say fail 1% of the time.
~ floor | @82%
Guide: That is 82% agreement from nothing.
topic: Above the floor
> picture | ag-kappa
~ scale | @kappa
Guide: Cohen's kappa measures the agreement above that floor. 0 is chance, and 1 is perfect.
~ won | @compares
Guide: It compares how far above chance the two are with how far above chance they could possibly be. The floor is 82%, and they are at 85%.
~ value | @0.17
Guide: That gives a kappa of 0.17. The agreement that sounded respectable is barely better than two graders ignoring each other.
door: formula | kappa
math: To see kappa as a formula, press Show the math.
topic: When people disagree
> picture | ag-reading
~ strong | @0.8
Guide: Above 0.8 is strong. From 0.6 to 0.8 is usable.
~ low | @0.4
Guide: Below 0.4, the rubric is ambiguous.
~ rubric | @rubric
Guide: That is a problem with the rubric, and not with the judge. If two people disagree at that rate, no model can do better.
topic: The human figure next to it
> picture | ag-yardstick
~ judge | @judge
Guide: A judge agrees with people 82% of the time. Alone, that means nothing.
~ people | @people
Guide: Now you also know that people agree with each other 84% of the time. That is the yardstick.
~ recap | @agree
say aloud: Why is it misleading to count how often two graders agree? || Two graders who pass nearly every answer agree most of the time, even if their verdicts are unrelated.
~ next
leaves open: Ask a model the same question twice, and the answer can change. What is its score then?
topic: Set the two graders yourself
> picture | ag-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    kappa: `<div class="math"><i>κ</i> = (<i>p</i><sub>o</sub> − <i>p</i><sub>e</sub>) / (1 − <i>p</i><sub>e</sub>)</div>
      <p><i>p</i><sub>o</sub> is the observed agreement. <i>p</i><sub>e</sub> is the agreement expected by chance: for each label, multiply the two graders' frequencies of using it, and add up over the labels.</p>
      <div class="math"><i>p</i><sub>e</sub> = 0.9 × 0.9 + 0.1 × 0.1 = 0.81 + 0.01 = 0.82</div>
      <div class="math"><i>κ</i> = (0.85 − 0.82) / (1 − 0.82) = 0.17</div>
      <p>Kappa is for two graders. With more than two, Fleiss' kappa applies the same idea to a fixed number of graders per item, and Krippendorff's alpha also handles missing labels and ordered scales.</p>
      <p class="mute">Chapter 8, section 5, "Agreement beyond chance".</p>`,
  },
});
