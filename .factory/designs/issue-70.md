# Script: Mixture of experts (#70)

Built from this script on the maintainer's word to go with the recommended choices.
Source: `ch02_transformer.md`, section 16. The last column gives the line in that file.
Story: `#experts`, the ninth and last story of "The transformer".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Every parameter, for every token** | | |
| 1 | GPT-2 small is a dense model. Every one of its parameters is used for every token. So capacity and compute rise together. | All the parameters light up for each token. | 2656 to 2660, 2750, 2751; GPT-2 small has one feed-forward network per layer, 2416 to 2525 |
| 2 | But a token inside a piece of code and a token inside a recipe plausibly call for different computation. Most tokens do not need all of the model's knowledge. | The two texts. | 2661 to 2663 |
| | **2. Experts and a router** | | |
| 3 | So keep many feed-forward networks in a layer, and use only a few of them for each token. Each one is called an expert. | One network becomes 8. | 2663, 2664, 2668 to 2670 |
| 4 | A small router reads the token's vector and gives every expert a score. | Bars of scores. | 2670 to 2677 |
| 5 | Only the experts with the highest scores run. Here that is 2 of 8. | Two stay lit. | 2683; 2695, 2797 |
| 6 | A softmax turns their scores into weights, and what they return is added together with those weights. | Two paths to one sum. | 2684 to 2687 |
| | **3. A choice for every token** | | |
| 7 | The choice is made separately for every token, at every layer. | Two tokens, two pairs of experts. | 2697, 2698 |
| 8 | A detector looks only at its own score. The experts compete: one can score high, and still lose. | One bar next to eight. | 2726 to 2728 |
| 9 | And the unchosen experts never run. That is the only reason this saves compute. | | 2729 to 2731 |
| | **4. Two sizes** | | |
| 10 | Any token may be sent to any expert, so all of them have to be stored. Everything stored is the total size. | A layer as a bar, drawn to size. | 2745, 2746, 2758 |
| 11 | One token passes through only 2 experts. What it passes through is the active size. | Two experts stay lit. | 2746, 2747, 2759, 2760 |
| 12 | *Guess:* 2 of 8 experts run. How much of the layer does one token use? | | 2837 to 2842 |
| 13 | 29%, and not a quarter. Attention is there only once, and every token uses all of it. | | 2837 to 2842 |
| 14 | Next to a dense layer, this one holds 5.7 times as many parameters, and costs 1.7 times as much per token. | Three bars, drawn to size. | 2826 to 2836 |
| | **5. What each size decides** | | |
| 15 | The total decides how much memory the weights need, and roughly how much the model can know. | | 2852 to 2859 |
| 16 | The active size decides, roughly, what one token costs. | | 2852 to 2859 |
| 17 | The model Mixtral has 46.7 billion parameters in total. 12.9 billion of them are active for each token. | A bar, drawn to size. | 2872 to 2877 |
| | **6. A router can collapse** | | |
| 18 | An expert that is chosen a little more often early in training gets more gradient, improves, and is chosen more often still. | Two bars grow. | 2885 to 2887 |
| 19 | Left alone, the router collapses onto a few experts, and the rest are wasted. So training adds a loss term that penalises uneven routing. | The bars level out. | 2887 to 2889 |
| 20 | *Say aloud:* What does a mixture of experts buy, and what does it cost? | | 2895 |
| 21 | *Answer:* It holds many more parameters, and each token pays for only a few of them. But all of them have to be kept in memory. | | 2743 to 2747, 2863, 2895 to 2897 |
| 22 | *What this leaves open:* The model is now complete. But where do the values of its parameters come from? | Leads to pretraining. | |
| | **7. You are the router.** No voice. The viewer clicks the experts that run and sees the active size change while the total stays. | | 2795 to 2844 |

Door: the two counts, one part at a time (2795 to 2837).
The sizes are the chapter's and the shares are computed. The router's scores, the example words of the two texts and the bars of the collapse are drawn for the eye; the weights are a softmax of those scores.
Left out: what it costs to serve (chapter 7, out of scope in the issue), the shared expert and DeepSeek-V3.
