// Pretraining, the sixteenth story: why the RoPE formula can be stretched to a longer context, and how.
// Every number is from chapter 3, section 10, "RoPE's part: why a formula can be stretched and a table cannot".
PLAY.add('pretraining-16-stretch', `
# How is RoPE stretched to a longer context? | card: Stretching RoPE
source: ch03_pretraining.md, section 10 "Context length", parts "RoPE's part: why a formula can be stretched and a table cannot" and "The two models"

topic: A row of clocks, fast to slow
> picture | clock-row
~ turn | @turns
Guide: RoPE turns each pair of numbers in a query or a key, by an angle that grows with the token's position. So each pair is a clock, with its own speed.
~ speeds | @fastest
Guide: In a head with 64 pairs, the fastest goes once round in 6 positions. The slowest needs 54,410.
~ read | @fine
Guide: The fast ones give fine detail nearby. The slow ones give the rough distance far away. The model reads all of them together.
door: formula | wavelengths
math: To see the speed of each clock, press Show the math.
topic: Angles the model has never seen
> picture | unseen-angles
~ train | @trained
Guide: Say this head was trained on sequences of up to 4,096 tokens. The fast clocks went all the way round, many times. The model has seen every angle they can show.
= At a distance of 32,768, which clocks show something new? | The fast ones | The slow ones
~ far | @slow
Guide: The slow ones. In training, the slowest turned only 27 degrees. At a distance of 32,768, it has turned 217.
~ wrong | @never
Guide: The weights never learned to read that angle. The score can come out very large, and pull attention to the wrong tokens.
door: calculator | first-turn
math: To see how many clocks have this problem, press Show the math.
topic: GPT-2 small has nothing to stretch
> picture | rows-or-formula
~ rows | @table
Guide: In GPT-2 small, position is a table of 1,024 rows, each learned separately. No formula connects the last row to a next one, so there is no speed to change.
~ formula | @RoPE
Guide: With RoPE, a position the model has never seen still gets an angle, from the same formula. The only question is whether that angle can be brought into the range the model has learned.
topic: Slow every clock
> picture | slow-every-clock
~ shrink | @multiplies
Guide: Position Interpolation multiplies every position by the trained length over the new length. From 4,096 tokens to 16,384, that is one quarter.
~ gain | @slowest
Guide: The slowest clock would have turned 108 degrees. Now it turns 27, and all of that was seen in training.
~ price | @price
Guide: The price is on the fast clocks. They were slowed too, so neighbouring tokens are four times harder to tell apart. The model needs a short extra training at the new length, a fine-tune.
door: calculator | interpolation
math: To see both clocks worked out, press Show the math.
topic: Slow only the slow ones
> picture | slow-only-some
~ only | @slow
Guide: Only the slow clocks had a problem, so only they should be slowed. That is what the later methods do.
~ ntk | @base
Guide: NTK-aware scaling raises the base, the one constant in the formula. The first clock keeps its speed, and each later one is slowed a little more than the one before.
~ yarn | @YaRN
Guide: YaRN goes pair by pair. It leaves the fast clocks alone, interpolates the slow ones, and gives those between a blend.
door: formula | methods
math: To see what each method changes, press Show the math.
topic: What stretching does not do
> picture | what-stretching-leaves
~ base | @base
Guide: A larger base can also be chosen before pretraining, for example 1 million in place of 10,000. That is not an extension, but a design choice.
~ use | @range
Guide: Either way, the angles are now in a range the model can read. That does not teach it to use a token 100,000 positions back. For that, it still has to train on long documents.
~ recap | @answer
say aloud: Past the trained length, which clocks fail? || The slow ones. They move on to angles the model never saw in training.
door: calculator | large-base
math: To see what a larger base does to the slowest clock, press Show the math.
~ next
leaves open: You now know every part of a run. What do you check first when a run breaks?
topic: Stretch it yourself
> picture | stretch-yourself
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    wavelengths: `<p>Pair <i>i</i> turns by θ<sub><i>i</i></sub> radians for every position. The speeds come from one formula with one constant in it, the base:</p>
      <div class="math">θ<sub><i>i</i></sub> = base<sup>−2<i>i</i>/<i>d<sub>k</sub></i></sup></div>
      <p>The wavelength is how many positions it takes to go once round, 2π / θ<sub><i>i</i></sub>. For a head of <i>d<sub>k</sub></i> = 128, which has 64 pairs, with base 10,000:</p>
      <table><tr><th>Pair</th><th>One full turn takes</th><th>What it can tell apart</th></tr><tr><td>0, the fastest</td><td>6 positions</td><td>A token from its neighbour</td></tr><tr><td>16</td><td>63 positions</td><td>Positions within a sentence or two</td></tr><tr><td>32</td><td>628 positions</td><td>Positions within a page</td></tr><tr><td>48</td><td>6,283 positions</td><td>Positions within a long document</td></tr><tr><td>63, the slowest</td><td>54,410 positions</td><td>Whether something is near or very far</td></tr></table>
      <p>The first pair turns one radian per position whatever the base is. The base sets how slow the slowest clock is.</p>
      <p class="mute">Chapter 3, section 10, "A row of clocks, from fast to slow".</p>`,
    'first-turn': `<p>The largest distance between two tokens in training is 4,096. Sort the 64 pairs by their wavelength:</p>
      <table><tr><th>Wavelength</th><th>Pairs</th><th>At a longer distance</th></tr><tr><td>Shorter than 4,096</td><td>46 of 64</td><td>They show angles the model already knows</td></tr><tr><td>Longer than 4,096</td><td>18 of 64</td><td>They move on to angles the model has never seen</td></tr></table>
      <p>The slowest pair goes once round in 54,410 positions:</p>
      <div class="math"><span class="frac"><span>4,096</span><span>54,410</span></span> of a turn = 27° &nbsp;&nbsp; <span class="frac"><span>32,768</span><span>54,410</span></span> of a turn = 217°</div>
      <p class="mute">Chapter 3, section 10, "Why a model fails past the length it was trained at".</p>`,
    interpolation: `<p>Trained at 4,096 tokens, and to run at 16,384. Multiply every position by</p>
      <div class="math"><span class="frac"><span>4,096</span><span>16,384</span></span> = ¼</div>
      <table><tr><th></th><th>Before</th><th>After</th></tr><tr><td>The position of the last token</td><td>16,383</td><td>About 4,096</td></tr><tr><td>The slowest pair, across the whole sequence</td><td>Turns 108°, only the first 27° seen in training</td><td>Turns 27°, all seen</td></tr><tr><td>The fastest pair, between two neighbouring tokens</td><td>Turns 1 radian</td><td>Turns ¼ radian</td></tr></table>
      <p class="mute">Chapter 3, section 10, "The ways to stretch it".</p>`,
    methods: `<p>All of them slow the clocks, so that a long distance produces angles that a shorter distance produced in training. They differ in which clocks they slow.</p>
      <table><tr><th>Method</th><th>What it changes</th><th>The fast pairs</th><th>The slow pairs</th><th>Training needed</th></tr><tr><td>Position Interpolation</td><td>Every position, times trained length ÷ new length</td><td>Slowed by the same factor as the rest</td><td>Brought back into the trained range</td><td>A short fine-tune at the new length</td></tr><tr><td>NTK-aware scaling</td><td>The base is raised</td><td>Almost unchanged</td><td>Stretched about as much as interpolation would</td><td>None, for a modest extension</td></tr><tr><td>YaRN</td><td>Each pair by its wavelength. The attention scores are also rescaled by a constant</td><td>Left alone</td><td>Interpolated</td><td>A short fine-tune, on far less data than interpolation needs. None for a modest extension</td></tr></table>
      <p class="mute">Chapter 3, section 10, "The ways to stretch it".</p>`,
    'large-base': `<p>Qwen3-4B takes up to 262,144 positions, and its base is 5,000,000. Its heads have <i>d<sub>k</sub></i> = 128, so 64 pairs.</p>
      <table><tr><th>The slowest pair</th><th>Base 10,000</th><th>Base 5,000,000</th></tr><tr><td>One full turn takes</td><td>54,410 positions</td><td>24.7 million positions</td></tr><tr><td>Turned, across 262,144 positions</td><td>4.8 full turns</td><td>4°</td></tr><tr><td>Pairs still inside their first turn at 262,144</td><td>0 of 64</td><td>19 of 64</td></tr></table>
      <p>With the original base, none is left to tell "far" from "very far". GPT-2 small has no base: its position is a table of 1,024 learned rows.</p>
      <p class="mute">Chapter 3, section 10, "The two models".</p>`,
  },
});
