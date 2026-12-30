// Inference, the twentieth story: the claims of a published post, one at a time. Chapter 7, section 11.
PLAY.add('infer-20-laptop', `
# A case to unravel, on a 16 GB laptop | card: Checking a claim with arithmetic
source: ch07_inference.md, section 11 "On-device ML"

topic: The claims
> picture | ca-claims
~ post | @developer
Guide: A developer posted results for a model with 27 billion parameters, called Bonsai 2.5, on a laptop with 16 gigabytes.
~ wall | @wall
Guide: The post gives the wall itself: about 15.6 tokens a second for plain decode.
~ above | @112
Guide: And then it claims 29 to 36 tokens a second on new code, and 83 to 112 when editing code.
~ ask | @engine
Guide: The engine is not published, and no independent measurement of these speeds was found. So the question is: does the arithmetic allow it?
topic: Making it fit
> picture | ca-fit
~ big | @16
Guide: In 16 bits this model takes 54 gigabytes. In 4 bits it is about 15, and still does not fit beside the operating system.
~ three | @three
Guide: Here, every weight is one of three values: minus one, zero, or plus one.
~ size | @7.7
Guide: Stored that way, the model is at most 7.7 gigabytes. It has to be trained for this. Rounding a finished model would not do.
~ hybrid | @quarters
Guide: And three quarters of its layers keep a memory of fixed size, and no growing cache.
door: calculator | fit
math: To see the sizes and the wall, press Show the math.
topic: Prefill, on every processor
> picture | ca-prefill
~ claim | @claim
Guide: The first claim: a new prompt is read at 340 tokens a second, using every processor at once.
~ gpu | @GPU
Guide: The GPU alone could not do that. It is possible only if the neural engine does most of the work.
~ add | @multiplication
Guide: Weights of three values help. Multiplying by them is no multiplication at all: subtract, skip, or add.
~ doubt | @supported
Guide: This is the least supported number in the post.
door: calculator | prefill
math: To see the operations this needs, press Show the math.
topic: Decode, past the wall
> picture | ca-decode
~ how | @The
= The wall is 15.6 passes a second. How can 100 tokens a second be possible? | A faster processor | Several tokens from each pass
~ passes | @Several
Guide: Several tokens from each pass. The wall limits the passes, and says nothing about the tokens in one.
~ two | @New
Guide: New code needs about two tokens from each pass. A small extra output layer guesses them.
~ copy | @copies
Guide: An edit mostly copies the file. So the draft is the file itself: find the last few tokens in it, and propose what followed them there.
~ seven | @5
Guide: That can give 5 to 7 tokens in each pass. The arithmetic allows it.
door: calculator | perpass
math: To see the tokens for each pass, press Show the math.
topic: An edit in the middle
> picture | ca-edit
~ change | @also
Guide: The post also claims that after a change in the middle of the context, everything is ready again 6.45 times sooner.
~ rule | @after
Guide: But every token after the change has looked at the old text. So what is saved for those tokens is not exact any more.
~ question | @author
Guide: Either the engine computes more again than it says, or the result is an approximation. That is the question for the author.
topic: What holds up
> picture | ca-verdict
~ agents | @eight
Guide: Eight agents at once reach 52.1 tokens a second in total, and not 125. The small chip runs out of arithmetic early.
~ yes | @allowed
Guide: So most of the claims are allowed by the arithmetic. One needs a measurement, and one an explanation.
~ best | @best
Guide: And all of them are for editing code, the best case for every one of these tools. An ordinary chat would stay near the wall.
~ recap | @How
say aloud: How can decode be faster than bandwidth divided by bytes? || That wall limits the passes per second. If guesses are right, each pass gives several tokens.
~ open
leaves open: There are many techniques now. Which one do you reach for?
door: calculator | verdict
math: To see each claim with its verdict, press Show the math.
topic: Check a claim yourself
> picture | ca-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    fit: `<table><tr><th>Build</th><th>Size</th></tr><tr><td>The original, 16 bits</td><td>53.8 GB</td></tr><tr><td>About 4.5 bits</td><td>About 15 GB</td></tr><tr><td>Ternary, each weight in a 2-bit slot</td><td>7.2 to 7.7 GB</td></tr><tr><td>Ternary, packed as tightly as possible</td><td>5.93 GB</td></tr></table>
      <p>One 16-bit scale for each group of 128 weights says how large "one" is. The wall:</p>
      <div class="math">120 GB/s / 7.67 GB = 15.6 tokens per second</div>
      <p class="mute">Chapter 7, section 11, "Step 1: making it fit".</p>`,
    prefill: `<p>Each prompt token costs about 49 billion operations. At 340 tokens per second that is about 17 trillion operations per second.</p>
      <p>The GPU of this chip is usually credited with about 4 trillion floating-point operations per second. Apple quotes 38 trillion low-precision operations per second for its Neural Engine. The chapter gives both figures from memory.</p>
      <p class="mute">Chapter 7, section 11, "Step 2: prefill, with every processor at once".</p>`,
    perpass: `<p>Divide each claimed speed by the 15.6 passes per second:</p>
      <table><tr><th>Kind of writing</th><th>Claimed tokens per second</th><th>Tokens kept per pass</th></tr><tr><td>New code</td><td>29 to 36</td><td>About 2</td></tr><tr><td>Edits and refactors</td><td>83 to 112</td><td>5 to 7</td></tr><tr><td>Large verbatim rewrites</td><td>168</td><td>About 11</td></tr></table>
      <p>For eleven tokens per pass, about 93 to 95 proposals in 100 have to be accepted, with drafts of 16 or more.</p>
      <p class="mute">Chapter 7, section 11, "Step 3: decode past the wall".</p>`,
    verdict: `<table><tr><th>Claim</th><th>Does the arithmetic allow it?</th></tr><tr><td>4 bits does not fit, the wall is 15.6</td><td>Yes, both follow from the file sizes</td></tr><tr><td>340 tokens per second of prefill</td><td>Only if the Neural Engine does most of the work</td></tr><tr><td>29 to 36 on new code</td><td>Yes, at the top of the range the model's makers report</td></tr><tr><td>83 to 168 on edits</td><td>Yes, for text that is mostly copied</td></tr><tr><td>6.45 times faster edits in the middle</td><td>Possible as speed. Exactness is unexplained</td></tr><tr><td>52.1 across eight streams</td><td>Yes. If only memory mattered, it would be up to about 125</td></tr></table>
      <p class="mute">Chapter 7, section 11, "What holds up".</p>`,
  },
});
