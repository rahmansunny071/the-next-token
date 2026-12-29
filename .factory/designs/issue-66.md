# Script: Something has to compute (#66)

Built from this script on the maintainer's word to go with the recommended choices.
Source: `ch02_transformer.md`, section 6; GPT-2 small's numbers from section 10. The last column gives the line in that file. "Joined" means that the words between the chapter's own phrases are mine.
Story: `#feed-forward`, the fifth story of "The transformer".

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. A blend cannot decide** | | |
| 1 | Attention gives a weighted average of values. However cleverly the weights are chosen, the result is a blend. | Three values become one strip. | 826 to 828 |
| 2 | A stack of blends can move information around. It cannot decide. | A blend of blends, twice. | 828, 829 |
| 3 | So in each layer, a small network follows attention. It is called the feed-forward network. It is applied to every position separately, with the same weights. | The network above attention. | 838, 839 |
| | **2. Wide in the middle** | | |
| 4 | It reads the token's vector after attention. That holds what the token already was, and what attention fetched for it. | | 852, 853 |
| 5 | In GPT-2 small the first matrix turns 768 numbers into 3,072, four times as many. An activation function follows. Then the second matrix brings them back to 768. | The strip widens and narrows. | 864 to 870; 1831 |
| | **3. The first matrix detects** | | |
| 6 | Each of the 3,072 numbers in the middle belongs to a detector. A detector checks for one pattern, and its number is a score for how well the token's vector matches it. | Six detectors, with a bar each. | 881 to 883, 896 to 899 |
| 7 | The activation function ReLU keeps the score if it is positive, and makes it zero otherwise. So each detector either fires or stays silent. | Negative bars vanish. | 883 to 885 |
| | **4. The second matrix writes** | | |
| 8 | Each detector has a row in the second matrix, as wide as the model. | | 886, 887 |
| 9 | A detector that fires adds its row to the output, multiplied by how strongly it fired. A silent detector adds nothing. | Three rows go to the output. | 887 to 889 |
| 10 | So the layer is 3,072 rules, all of the form: if the input looks like this, add that. | | 891, 892 |
| | **5. "Tower" after "Eiffel"** | | |
| 11 | Take "Tower" in "Eiffel Tower". Attention has brought "Eiffel" to it. | | 901; joined |
| 12 | One detector can match the two together: this token is "Tower", and the previous token was "Eiffel". Its bias is set so that either one alone is not enough. | The match rises over the bias. | 901 to 903 |
| 13 | *Guess:* Now take "Tower" without "Eiffel". Does the detector fire? | | 902, 903 |
| 14 | It stays silent. | The match falls under the bias. | 902, 903 |
| 15 | It fires only for both. Then the second matrix writes what the pair implies. | | 903, 904 |
| | **6. A curve with no dead cells** | | |
| 16 | ReLU has a weakness. For negative inputs its slope is exactly zero. A cell whose input is negative for every example gets no gradient, and can never recover. It is dead. | ReLU's curve. | 937 to 939 |
| 17 | GPT-2 uses GELU in its place. It is a smooth curve that follows ReLU for large inputs, and has a small slope for negative ones. So no cell is ever completely cut off. | GELU's curve over it. | 939 to 941 |
| | **7. Gather, then process** | | |
| 18 | So a layer has two jobs. Attention moves information between positions. The feed-forward network transforms information within each position. | | 924 to 930 |
| 19 | And this is where most of the weights are. Two thirds of a layer is the feed-forward network. | A bar in two parts. | 945 to 953 |
| 20 | *Say aloud:* What does each of the two do? | | 922 |
| 21 | *Answer:* Attention brings the ingredients together, and the feed-forward network recognises what they add up to and writes down the consequence. | | 824, 934 |
| 22 | *What this leaves open:* Each of them adds its result to the token's vector. Why add to it, and not replace it? | Leads to #67. | 844 to 850 |
| | **8. Set the detector yourself.** No voice. The two parts of the pattern, the bias, and ReLU or GELU. | | 1202 to 1205 |

Doors: GELU's formula (941, 942); why two thirds (945 to 953).
In the last topic each part of the pattern scores 1 and the bias starts at −1.5, which are the chapter's numbers for this detector (section 7, lines 1202 to 1205). The curves are computed; the detectors, bars and rows before it are drawn for the eye.
What the pair implies is not named, because the chapter does not name it here. SwiGLU stays out, as the issue says.
