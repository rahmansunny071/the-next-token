// Inference, the eleventh story: three weights, fewer bits, and one outlier. Chapter 7, section 7.
PLAY.add('infer-11-round', `
# Three weights and an outlier | card: Quantisation
source: ch07_inference.md, section 7 "Quantisation"

topic: Fewer bits, fewer bytes
> picture | qz-bits
~ bytes | @step
Guide: A decode step takes as long as its bytes take to read. Quantisation makes the bytes fewer.
~ half | @16
Guide: Each weight of GPT-2 small takes 16 bits, a quarter of a gigabyte for all. In 8 bits it is half of that, and in 4 bits a quarter.
~ two | @each
Guide: So each step is shorter, even for a single user. And the freed memory has room for more caches.
door: calculator | sizes
math: To see both models at each size, press Show the math.
topic: Rounding onto a grid
> picture | qz-grid
~ line | @three
Guide: Here are three weights: 0.50, minus 1.27, and 0.02.
~ marks | @whole
Guide: In 8 bits, a weight becomes a whole number from minus 127 to 127.
~ scale | @largest
Guide: One step, the scale, is chosen so that the largest weight lands on the end. Here a step is 0.01.
~ land | @land
Guide: The weights land on 50, minus 127, and 2. Multiplied back, they are exactly what they were.
door: formula | absmax
math: To see the scale and the rounding, press Show the math.
topic: The same weights in 4 bits
> picture | qz-four
~ few | @bits
Guide: In 4 bits, the numbers run only from minus 7 to 7. So the steps are far wider.
~ gone | @What
= What happens to the smallest weight, 0.02? | It becomes the first step | It becomes zero
~ zero | @It
Guide: It becomes zero. The first weight comes back as 0.54, and the largest is kept.
door: calculator | fourbits
math: To see all three in 4 bits, press Show the math.
topic: One outlier
> picture | qz-outlier
~ far | @to
Guide: Back to 8 bits. Now make one weight an outlier: minus 12.7.
~ wide | @largest
Guide: The largest weight sets the step. So the step was 0.01, and now it is 0.1.
~ lost | @small
Guide: The small weight is gone again. One large value decided for all the others.
door: calculator | outlier
math: To see the three weights with the outlier, press Show the math.
topic: A scale for each row
> picture | qz-row
~ shared | @scale
Guide: With one scale for the whole matrix, a few outliers decide the precision of everything.
~ own | @own
Guide: Per-channel quantisation gives each row a scale of its own. An outlier costs precision only in its own row.
~ back | @back
Guide: Put our outlier in another row, and the small weight comes back, as almost what it was.
~ price | @price
Guide: The price is one more number for each row.
~ recap | @Why
say aloud: Why can one large weight ruin the others? || It sets the scale. Every step becomes wider, and small weights round to zero.
~ open
leaves open: In 8 bits, a scale for each row is enough. Is it enough in 4?
door: calculator | rows
math: To see the scale of the second row, press Show the math.
topic: Move the outlier yourself
> picture | qz-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    sizes: `<div class="math">bytes = parameters × bits / 8</div>
      <table><tr><th></th><th>16 bits</th><th>8 bits</th><th>4 bits</th></tr><tr><td>GPT-2 small</td><td>0.25 GB</td><td>0.12 GB</td><td>0.06 GB</td></tr><tr><td>Qwen3-4B</td><td>8.0 GB</td><td>4.0 GB</td><td>2.0 GB</td></tr></table>
      <p>Real 4-bit formats keep some extra information, so about 4.5 bits per weight is a more honest figure.</p>
      <p class="mute">Chapter 7, section 7, "The idea".</p>`,
    absmax: `<p>With <i>b</i> bits the integers run from −<i>q</i><sub>max</sub> to <i>q</i><sub>max</sub> = 2<sup><i>b</i>−1</sup> − 1, which is 127 for 8 bits.</p>
      <div class="math"><i>s</i> = max |<i>w<sub>i</sub></i>| / <i>q</i><sub>max</sub> &nbsp;&nbsp; <i>q<sub>i</sub></i> = round(<i>w<sub>i</sub></i> / <i>s</i>) &nbsp;&nbsp; <i>ŵ<sub>i</sub></i> = <i>s</i> <i>q<sub>i</sub></i></div>
      <p>For the three weights:</p><div class="math"><i>s</i> = 1.27 / 127 = 0.01</div>
      <p>The error on each weight is at most half a step.</p>
      <p class="mute">Chapter 7, section 7, "How a float becomes a small integer".</p>`,
    fourbits: `<div class="math"><i>s</i> = 1.27 / 7 = 0.18</div>
      <table><tr><th>Weight</th><th>Integer</th><th>Comes back as</th></tr><tr><td>0.50</td><td>3</td><td>0.54</td></tr><tr><td>−1.27</td><td>−7</td><td>−1.27</td></tr><tr><td>0.02</td><td>0</td><td>0</td></tr></table>
      <p class="mute">Chapter 7, section 7, "How a float becomes a small integer".</p>`,
    outlier: `<div class="math"><i>s</i> = 12.7 / 127 = 0.1</div>
      <table><tr><th>Weight</th><th>Integer</th><th>Comes back as</th></tr><tr><td>0.50</td><td>5</td><td>0.5</td></tr><tr><td>−12.7</td><td>−127</td><td>−12.7</td></tr><tr><td>0.02</td><td>0</td><td>0</td></tr></table>
      <p class="mute">Chapter 7, section 7, "Outliers, and why per-channel scales matter".</p>`,
    rows: `<p>The outlier is in one row, and (0.50, 0.02) in another. The second row's scale is</p>
      <div class="math">0.50 / 127 = 0.004</div>
      <p>The small weight becomes the integer 5, and comes back as 0.0197.</p>
      <p class="mute">Chapter 7, section 7, "Outliers, and why per-channel scales matter".</p>`,
  },
});
