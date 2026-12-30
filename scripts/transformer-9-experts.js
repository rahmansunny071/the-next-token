// The transformer, the ninth story: many feed-forward networks, and a router that picks a few of them per token.
// Every number is from chapter 2, section 16; GPT-2 small is in section 15.
PLAY.add('transformer-9-experts', `
# Mixture of experts | card: More parameters than you pay for
source: ch02_transformer.md, sections 15 "Parameters and activations: what a model's size counts" and 16 "Mixture of experts: more parameters than you pay for"

topic: Every parameter, for every token
> picture | dense
~ all | @dense
Guide: GPT-2 small is a dense model. Every one of its parameters is used for every token. So capacity and compute rise together.
~ two | @code
Guide: But a token inside a piece of code and a token inside a recipe plausibly call for different computation. Most tokens do not need all of the model's knowledge.
topic: Experts and a router
> picture | experts
~ copies | @many
Guide: So keep many feed-forward networks in a layer, and use only a few of them for each token. Each one is called an expert.
~ router | @router
~ scores | @score
Guide: A small router reads the token's vector and gives every expert a score.
~ choose | @highest
Guide: Only the experts with the highest scores run. Here that is 2 of 8.
~ blend | @softmax
Guide: A softmax turns their scores into weights, and what they return is added together with those weights.
door: formula | moe
math: To see the router and the sum, press Show the math.
topic: A choice for every token
> picture | routes
~ route | @separately
Guide: The choice is made separately for every token, at every layer.
~ compete | @detector
Guide: A detector looks only at its own score. The experts compete: one can score high, and still lose.
~ idle | @unchosen
Guide: And the unchosen experts never run. That is the only reason this saves compute.
door: formula | compete
math: To see how the losers get a weight of zero, press Show the math.
topic: Two sizes
> picture | two-sizes
~ store | @stored
Guide: Any token may be sent to any expert, so all of them have to be stored. Everything stored is the total size.
~ active | @2
Guide: One token passes through only 2 experts. What it passes through is the active size.
= 2 of 8 experts run. How much of the layer does one token use? | 25% | 29% | all of it
~ share | @29%
Guide: 29%, and not a quarter. Attention is there only once, and every token uses all of it.
~ against | @dense
Guide: Next to a dense layer, this one holds 5.7 times as many parameters, and costs 1.7 times as much per token.
door: derivation | two-counts
math: To see both sizes, one part at a time, press Show the math.
topic: What each size decides
> picture | decides
~ memory | @total
Guide: The total decides how much memory the weights need, and roughly how much the model can know.
~ compute | @active
Guide: The active size decides, roughly, what one token costs.
~ mixtral | @mixtral
Guide: The model Mixtral has 46.7 billion parameters in total. 12.9 billion of them are active for each token.
door: derivation | mixtral
math: To see the active share of Mixtral, press Show the math.
topic: A router can collapse
> picture | collapse
~ rich | @often
Guide: An expert that is chosen a little more often early in training gets more gradient, improves, and is chosen more often still.
~ even | @training
Guide: Left alone, the router collapses onto a few experts, and the rest are wasted. So training adds a loss term that penalises uneven routing.
~ again | @answer
say aloud: What does a mixture of experts buy, and what does it cost? || It holds many more parameters, and each token pays for only a few of them. But all of them have to be kept in memory.
~ next
leaves open: The model is now complete. But where do the values of its parameters come from?
topic: You are the router
> picture | router-yourself
math: All the math of this story is under Show the math.
> play
`, {
  doors: {
    mixtral: `<p>The active share is the active size divided by the total. For Mixtral:</p>
      <div class="math">12.9 billion / 46.7 billion ≈ 28%</div>
      <p>It is more than a quarter, although 2 of 8 experts run, because attention and the embeddings are used in full.</p>
      <p class="mute">Chapter 2, section 16, "At scale" and "Why active is not simply total divided by 4".</p>`,
    compete: `<p>The scores that are not among the <i>k</i> largest are set to −∞, so the softmax gives them a weight of zero:</p>
      <div class="math"><i>G</i> = softmax( topk(<i>x</i> <i>W<sub>g</sub></i>) )</div>
      <p>An expert's score is compared with the others. A detector's score is compared only with its own bias.</p>
      <p class="mute">Chapter 2, section 16, "The mechanism" and "The router next to a detector".</p>`,
    moe: `<p>The router is one matrix <i>W<sub>g</sub></i>. It gives the token's vector <i>x</i> a score for every expert:</p>
      <div class="math">scores = <i>x</i> <i>W<sub>g</sub></i></div>
      <p>Only the <i>k</i> highest scores are kept, and a softmax turns them into weights <i>G</i>. Expert <i>i</i> is written <i>E<sub>i</sub></i>:</p>
      <div class="math">output = Σ<sub>chosen <i>i</i></sub> <i>G<sub>i</sub></i> · <i>E<sub>i</sub></i>(<i>x</i>)</div>
      <p class="mute">Chapter 2, section 16, "The mechanism".</p>`,
    'two-counts': `<p>A layer with vectors of 2,560 numbers, 8 experts, of which 2 run. The norms are left out, as they are a few thousand numbers.</p>
      <table><tr><th>Part</th><th>Shape</th><th>Parameters</th></tr>
      <tr><td>Attention</td><td>four matrices of 2,560 × 2,560</td><td>26,214,400</td></tr>
      <tr><td>One expert</td><td>2,560 × 10,240 and 10,240 × 2,560</td><td>52,428,800</td></tr>
      <tr><td>Router</td><td>2,560 × 8</td><td>20,480</td></tr></table>
      <p>Total: 26,214,400 + 20,480 + 8 × 52,428,800 = <b>445,665,280</b></p>
      <p>Active: 26,214,400 + 20,480 + 2 × 52,428,800 = <b>131,092,480</b></p>
      <p>Active ÷ total = 29%</p>
      <p>The dense layer is attention and one feed-forward network: 26,214,400 + 52,428,800 = 78,643,200. The total is 5.7 times that, and the active size 1.7 times.</p>
      <p class="mute">Chapter 2, section 16, "A worked block, one part at a time"</p>`,
  },
});
