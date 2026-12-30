// Inference, the first story: one request through prefill and decode. Chapter 7, section 1.
PLAY.add('infer-1-phases', `
# One request, two phases | card: Prefill and decode
source: ch07_inference.md, section 1 "The two phases"

topic: Training is done once
> picture | ph-once
~ train | @Training
Guide: Training is done once. Inference happens for every request, for as long as the model is used.
~ ask | @prompt
Guide: Here is one request. The prompt is: The capital of France is. That is five tokens.
~ two | @two
Guide: The answer comes in two phases, and they look nothing alike.
topic: Prefill
> picture | ph-prefill
~ all | @phase
Guide: The first phase is called prefill. Every prompt token is already known, so the model takes them all at once, in parallel, exactly as in training.
~ keep | @keys
Guide: Two things come out. One is the keys and values of every prompt token, in every layer. They are kept.
~ first | @Where
= Where does the first token of the answer come from? | From the prefill pass | From an extra pass after it
~ out | @last
Guide: From prefill. The scores at the last position are there already, and sampling from them gives the first token: Paris.
topic: Decode
> picture | ph-decode
~ one | @second
Guide: The second phase is called decode. Each step takes in only the newest token.
~ look | @saved
Guide: That token attends to the saved keys and values of everything before it, and saves its own.
~ stop | @third
Guide: Out comes the full stop. The next step takes that in, and gives the third token: the end-of-turn token.
~ count | @three
Guide: So three answer tokens took one prefill pass and two decode steps.
door: formula | passes
math: To see the count for any answer, press Show the math.
topic: The whole path of a request
> picture | ph-path
~ template | @request
Guide: A request does more than that on its way in and out. The messages are written into the chat template, and the text becomes ids.
~ queue | @waits
Guide: Then the request waits in a queue. On a busy system this is often most of the wait for the first token.
~ passes | @prefill
Guide: Then come prefill and the decode steps.
~ stream | @turned
Guide: Each new token is turned back into text, and sent as it is produced.
~ freed | @saved
Guide: At the end, the saved keys and values are freed, or kept for the next turn of the conversation.
topic: What ends an answer
> picture | ph-ends
~ turn | @model
Guide: Usually the model writes the end-of-turn token. It decided that it was finished.
~ limit | @limit
Guide: Or the answer reaches the length limit, and is cut off in the middle of a sentence.
~ string | @stop
Guide: Or a stop string appears, a text that the caller has named.
~ context | @together
Guide: Or the prompt and the answer together have reached the most that the model can read.
~ recap | @Why
say aloud: Why does an answer of three tokens need only two decode steps? || The first token comes out of the prefill pass. Only the other two need a step of their own.
~ open
leaves open: Both phases do the same arithmetic for each token. Why do they run into different limits?
topic: Step through a request yourself
> picture | ph-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    passes: `<p>The first token of the answer comes out of prefill. So an answer of |<i>A</i>| tokens takes</p>
      <div class="math">1 prefill pass + (|<i>A</i>| − 1) decode steps</div>
      <table><tr><th>Pass</th><th>What goes in</th><th>What comes out</th></tr><tr><td>Prefill</td><td>All 5 prompt tokens at once</td><td>Keys and values for 5 positions, and "Paris"</td></tr><tr><td>Decode 1</td><td>"Paris" only</td><td>Its keys and values, and "."</td></tr><tr><td>Decode 2</td><td>"." only</td><td>Its keys and values, and the end-of-turn token</td></tr></table>
      <p>The work for each token is the same in both phases: about 2<i>N</i> FLOPs, for a model of <i>N</i> parameters.</p>
      <p class="mute">Chapter 7, section 1.</p>`,
  },
});
