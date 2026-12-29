# Script: A path around every part (#67)

Built from this script on the maintainer's word to go with the recommended choices.
Source: `ch02_transformer.md`, section 7; GPT-2 small's 12 layers from section 10. The last column gives the line in that file. "Joined" means that the words between the chapter's own phrases are mine.
Story: `#residual`, the sixth story of "The transformer".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. Deeper networks were worse** | | |
| 1 | A model is a stack of layers. More layers can represent more, so a deeper network should never be worse. | A stack of 20 layers and one of 56. | 961, 967, 968 |
| 2 | In 2015 the opposite was seen in image networks. A plain network with 56 layers had a higher training error than one with 20. | Two bars. | 971, 972 |
| 3 | The extra layers had an easy way to do no harm: pass along what they were given, unchanged. They did not manage even that. | The extra layers light up. | 977, 978 |
| | **2. "Do nothing" is hard** | | |
| 4 | Think of a layer as a machine that takes a message apart, and builds a new one from the pieces. | A message goes in, another comes out. | 981, 982 |
| 5 | *Guess:* To do nothing, what must this machine build? | | 982, 983 |
| 6 | It must build exactly the same message, for every message it could ever be given. That is a precise piece of work. | | 982 to 984 |
| 7 | Training begins with small random weights. So a plain layer garbles the message a little, and many layers garble it a lot. | Four layers in a row. | 993 to 996 |
| | **3. Learn the change** | | |
| 8 | The fix is to ask the layer for something else. Do not ask for the result. Ask for the difference between the result and the input, and add the input back. | The change, and the addition. | 1000 to 1002 |
| 9 | One copy of the input goes through. Another copy goes around, straight to the addition, untouched. This is the skip connection. | A copy travels each way. | 1039 to 1042 |
| 10 | Now doing nothing is easy. The difference is zero, and small weights give zero. | The change shrinks to zero. | 1017 to 1019 |
| | **4. Going up, a stream** | | |
| 11 | The transformer has this path around both parts of a layer, attention and the feed-forward network. GPT-2 small has 12 layers, with two additions in each. | Two of the layers. | 1023, 1024, 1034; 1826 |
| 12 | So a token's vector travels up, and every part adds to it. Nothing is replaced. This is called the residual stream. | The vector takes on each part's colour. | 1056 to 1061 |
| 13 | The final vector is the original embedding, plus the sum of everything every layer added. | A sum of strips. | 1056, 1057 |
| | **5. Coming down, the gradient** | | |
| 14 | Training sends a gradient the other way, from the loss back to every layer. In a plain stack each layer multiplies it, and it can fade. | Six layers, paler and paler. | 1086 to 1090 |
| 15 | With the additions there is a path around every part, and nothing on that path makes the gradient smaller. The bottom layer receives it undiminished. | The path around. | 1118 to 1121 |
| | **6. Measured on 36 layers** | | |
| 16 | You can measure this. Take a stack of 36 small layers, and compare the gradient at the first layer with the gradient at the last. | | 1123 to 1125 |
| 17 | In the plain stack, the first layer gets four billionths of what the last one gets. It would effectively never learn. | 0.000000004 | 1129, 1132, 1133 |
| 18 | With the path around, it gets 3.0 times as much as the last. The two are of the same order. | 3.0 | 1130, 1133, 1134 |
| 19 | *Say aloud:* What does adding the input back do? | | 1148 |
| 20 | *Answer:* Going up, the input passes through unchanged. Coming down, the gradient does. | | 1177 to 1179 |
| 21 | *What this leaves open:* Every layer adds something, and no layer takes anything away. What happens to the size of the vector? | Leads to #68. | 1187 to 1189 |
| | **7. Send a message through yourself.** No voice. Plain or with the path around, the number of layers and the size of the weights. | | 993 to 1020 |

Door: the expansion into paths, with the note that this fixes vanishing and not exploding (1096 to 1121, 1172, 1173).
The first version of line 11 said "24 additions". That number is not in the chapter, so the line now gives the two parts of it that are.
The last topic is computed by the page: each layer is tanh of random weights times the message, with or without the message added back, as in the chapter's measurement, but with 12 numbers. How well the two match is the cosine of the angle between them. The size of the bars, the messages and the fading colours before it are drawn for the eye.
