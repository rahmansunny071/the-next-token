// Fine-tuning in numbers, the second story: the memory with all weights and with LoRA. Chapter 6, section 6.
PLAY.add('tuning-2-memory', `
# All weights or LoRA: will it start? | card: Will the run start?
source: ch06_architecture_to_numbers.md, section 6 "Fine-tuning each of them"

topic: Two prices for a parameter
> picture | mem-prices
~ two | @A
Guide: A number needs high precision only if it is updated. So a trained parameter takes 16 bytes, and a frozen one takes 2.
~ all | @With
Guide: With all weights trained, every parameter pays 16.
~ lora | @With
Guide: With LoRA, the model's own parameters pay 2, and only the adapter pays 16.
topic: GPT-2 small
> picture | mem-small
~ all | @Take
Guide: Take GPT-2 small. Training all its weights takes 1.99 gigabytes.
~ lora | @With
Guide: With LoRA, the frozen model takes 0.25 gigabytes, and the adapter 0.04. That is 0.29 gigabytes in total.
~ short | @So
Guide: So LoRA saves 1.7 gigabytes. But nobody was short of them.
door: calculator | small
math: To follow each step, press Show the math.
topic: The adapter of each model
> picture | mem-adapter
~ rank | @Every
Guide: Every adapter here has rank 16, on every matrix in every block.
~ gpt | @For
Guide: For GPT-2 small that is 2.65 million parameters: 2.1% of the model.
~ cross | @For
Guide: For T5-base it is 6.49 million, because each decoder block has four more attention matrices.
~ qwen | @The
Guide: The adapter of Qwen3-4B has 33 million parameters. That is only 0.82% of the model.
door: calculator | adapters
math: To see each matrix counted, press Show the math.
topic: Where it decides something
> picture | mem-decides
~ ask | @LoRA
= LoRA saves by the same factor of about 7 on every model. For which models does it decide something? | The small ones | The large ones
~ llama | @The
Guide: The large ones. For Llama 3.2 1B it turns 20 gigabytes into under 3. That moves the run from a large accelerator to a laptop.
~ qwen | @For
Guide: For Qwen3-4B it turns 64.4 gigabytes into 8.6.
~ why | @That
Guide: That is why LoRA arrived with the large decoders, and was not needed for BERT.
~ acts | @One
Guide: One cost stays as it was: the activations. Both passes still run through every block.
~ recap | @Why
say aloud: Why is LoRA not needed for BERT? || All of BERT's weights train in 1.75 gigabytes, and nobody was short of that.
~ open
leaves open: LoRA trains under 3% of the weights. Does it also save 97% of the compute?
door: calculator | sides
math: To see all five models side by side, press Show the math.
topic: Choose the training yourself
> picture | mem-yourself
math: The math of this story is under Show the math.
> play
`, {
  doors: {
    small: `<p>GPT-2 small, before the activations:</p>
      <table><tr><th></th><th>Parameters</th><th>Bytes each</th><th>Memory</th></tr><tr><td>All weights trained</td><td>124.4 million</td><td>16</td><td>1.99 GB</td></tr><tr><td>LoRA: the frozen model</td><td>124.4 million</td><td>2</td><td>0.25 GB</td></tr><tr><td>LoRA: the adapter</td><td>2.65 million</td><td>16</td><td>0.04 GB</td></tr><tr><td>LoRA, total</td><td></td><td></td><td>0.29 GB</td></tr></table>
      <p class="mute">Chapter 6, section 6, "Memory: all weights, or LoRA".</p>`,
    adapters: `<p>For each matrix, count A and B by their shapes, and add them. One block of GPT-2 small at rank 16:</p>
      <table><tr><th>Matrix</th><th>A</th><th>B</th><th>A and B</th></tr><tr><td>Query, key, value, output</td><td>768 × 16 = 12,288</td><td>16 × 768 = 12,288</td><td>24,576 each</td></tr><tr><td>Feed-forward, widening</td><td>768 × 16 = 12,288</td><td>16 × 3,072 = 49,152</td><td>61,440</td></tr><tr><td>Feed-forward, narrowing</td><td>3,072 × 16 = 49,152</td><td>16 × 768 = 12,288</td><td>61,440</td></tr></table>
      <p class="f">4 × 24,576 + 2 × 61,440 = 221,184 for a block</p><p class="f">12 × 221,184 = 2,654,208</p>
      <table><tr><th>Model</th><th>One block</th><th>Blocks</th><th>Adapter</th><th>Share of the model</th></tr><tr><td>BERT-base</td><td>221,184</td><td>12</td><td>2.65 million</td><td>2.4%</td></tr><tr><td>GPT-2 small</td><td>221,184</td><td>12</td><td>2.65 million</td><td>2.1%</td></tr><tr><td>T5-base</td><td>221,184 and 319,488</td><td>12 and 12</td><td>6.49 million</td><td>2.9%</td></tr><tr><td>Llama 3.2 1B</td><td>704,512</td><td>16</td><td>11.3 million</td><td>0.91%</td></tr><tr><td>Qwen3-4B</td><td>917,504</td><td>36</td><td>33.0 million</td><td>0.82%</td></tr></table>
      <p class="mute">Chapter 6, section 6, "Memory: all weights, or LoRA".</p>`,
    sides: `<table><tr><th></th><th>All weights</th><th>LoRA: frozen</th><th>LoRA: adapter</th><th>LoRA, total</th><th>The adapter as a file</th></tr><tr><td>BERT-base</td><td>1.75 GB</td><td>0.22 GB</td><td>0.04 GB</td><td>0.26 GB</td><td>5.3 MB</td></tr><tr><td>T5-base</td><td>3.57 GB</td><td>0.45 GB</td><td>0.10 GB</td><td>0.55 GB</td><td>13 MB</td></tr><tr><td>GPT-2 small</td><td>1.99 GB</td><td>0.25 GB</td><td>0.04 GB</td><td>0.29 GB</td><td>5.3 MB</td></tr><tr><td>Llama 3.2 1B</td><td>19.8 GB</td><td>2.5 GB</td><td>0.18 GB</td><td>2.7 GB</td><td>23 MB</td></tr><tr><td>Qwen3-4B</td><td>64.4 GB</td><td>8.0 GB</td><td>0.53 GB</td><td>8.6 GB</td><td>66 MB</td></tr></table>
      <p>All of this is before the activations.</p>
      <p class="mute">Chapter 6, section 6, "Memory: all weights, or LoRA".</p>`,
  },
});
