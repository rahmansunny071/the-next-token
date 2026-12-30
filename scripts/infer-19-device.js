// Inference, the nineteenth story: a model on a laptop or a phone. Chapter 7, section 11.
PLAY.add('infer-19-device', `
# On your own laptop | card: On-device ML
source: ch07_inference.md, section 11 "On-device ML"

topic: One user, little memory
> picture | dv-one
~ server | @server
Guide: A server has 80 gigabytes for the model alone, and hundreds of users.
~ laptop | @laptop
Guide: A laptop has 8 to 16, shared with every open application, and it has one user.
~ phone | @phone
Guide: On a phone, one application can use about 2 to 4.
~ lever | @batch
Guide: So there is no batch to fill. What is left is to make the weights smaller, and to get more than one token out of each pass.
topic: Several processors, one memory
> picture | dv-chip
~ three | @chip
Guide: A laptop chip has three processors that can do this work: the CPU, the GPU, and a neural engine.
~ pool | @same
Guide: All of them read the same memory.
~ which | @Use
= Use all three at once. Which phase gets faster? | Prefill | Decode
~ pre | @Prefill
Guide: Prefill. It is limited by arithmetic, and their arithmetic adds up. The bandwidth does not, so plain decode stays as it is.
topic: The wall
> picture | dv-wall
~ divide | @reads
Guide: Plain decode reads every weight once for each token. So the most it can do is the bandwidth, divided by the bytes of the weights.
~ gpt | @GPT-2
Guide: At 120 gigabytes a second, GPT-2 small could reach 480 tokens a second.
~ qwen | @Qwen3-4B
Guide: Qwen3-4B reaches 15 in 16 bits, and 60 in 4 bits.
~ past | @past
Guide: A faster processor does not move this wall. Only two things get past it: fewer bytes in each pass, or more tokens from each pass.
door: calculator | wall
math: To see the wall for more models, press Show the math.
topic: Experts
> picture | dv-experts
~ stored | @of
Guide: A mixture of experts stores many expert networks, and sends each token through only a few.
~ example | @26
Guide: One such model stores 26 billion parameters, and uses about 3.5 billion for each token.
~ fast | @few
Guide: So it reads few bytes, and could be fast.
~ fits | @Does
= Does it need less memory? | Yes | No
~ no | @No
Guide: No. All the experts must be in memory. On a device, that is the first wall.
door: calculator | experts
math: To see it next to a dense model, press Show the math.
topic: What to do, in order
> picture | dv-tools
~ weights | @do
Guide: What to do, in order. Quantise the weights to 4 bits, and check the quality on your own task.
~ budget | @cap
Guide: Then cap the length of the context, and store the cache in fewer bits.
~ save | @save
Guide: Compute the system prompt once, and save its cache to the disk.
~ guess | @draft
Guide: Take guesses from the prompt itself. That needs no draft model, and no memory for one.
~ cloud | @cloud
Guide: And send hard requests to a larger model in the cloud.
~ heat | @hot
Guide: Measure for 5 to 10 minutes. A device slows down when it gets hot.
~ recap | @Why
say aloud: Why does the neural engine make the first token come sooner, and leave the later ones as they are? || It adds arithmetic, and prefill wanted that. Plain decode wanted bandwidth, and the neural engine reads the same memory as everything else.
~ open
leaves open: Someone reports speeds above this wall, on a laptop. Can that be true?
topic: Choose a model and a device yourself
> picture | dv-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    wall: `<p>The most tokens per second is the bandwidth divided by the bytes of weights. Real engines reach a fraction of it.</p>
      <table><tr><th>Model</th><th>Weights</th><th>Laptop, 120 GB/s</th><th>Phone, 60 GB/s</th></tr><tr><td>GPT-2 small, 16 bits</td><td>0.25 GB</td><td>480</td><td>240</td></tr><tr><td>Qwen3-4B, 16 bits</td><td>8.0 GB</td><td>15</td><td></td></tr><tr><td>Qwen3-4B, 4 bits</td><td>2.0 GB</td><td>60</td><td>30, if the application is allowed that much memory</td></tr></table>
      <p class="mute">Chapter 7, section 11, "The wall: bandwidth divided by bytes". The device figures are approximate.</p>`,
    experts: `<table><tr><th></th><th>Inkling 2 Mini, mixture of experts, 4 bits</th><th>A dense 27B model, about 2 bits</th></tr><tr><td>Bytes stored</td><td>About 20 GB</td><td>5.9 to 7.7 GB</td></tr><tr><td>Bytes read per token</td><td>About 3 GB</td><td>All of them</td></tr><tr><td>Ceiling at 120 GB/s</td><td>About 40 tokens per second</td><td>15.6 tokens per second</td></tr><tr><td>Fits in 16 GB</td><td>No</td><td>Yes</td></tr></table>
      <p class="mute">Chapter 7, section 11, "Mixture of experts on a device".</p>`,
  },
});
