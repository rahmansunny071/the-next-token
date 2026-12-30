window.VOICE=Object.assign(window.VOICE||{},{
"Guide|The model has given its next token four choices: 64%, 24%, 9% and 3%.": {
"id": "infer-13-sampling/319f4d33ad",
"d": 7.81,
"s": [
0.0,
0.19,
0.57,
0.82,
1.2,
1.45,
1.83,
2.27,
2.52,
3.27,
4.66,
6.04,
6.8,
7.05
]
},
"Guide|Before the draw, these can be reshaped. A low temperature makes the top token stronger: at one half, it has 87%.": {
"id": "infer-13-sampling/1af4bba468",
"d": 8.0,
"s": [
0.0,
0.34,
0.51,
0.97,
1.2,
1.43,
1.6,
2.43,
2.62,
2.87,
3.48,
3.85,
4.04,
4.29,
4.72,
5.46,
5.65,
5.9,
6.39,
6.58,
6.82
]
},
"Guide|A high temperature makes them more alike: at two, the top token has 46%, and the last one gets 10%.": {
"id": "infer-13-sampling/ffd4d1143c",
"d": 7.83,
"s": [
0.0,
0.19,
0.44,
1.07,
1.45,
1.7,
1.96,
2.59,
2.78,
3.22,
3.41,
3.66,
4.1,
4.36,
5.75,
6.0,
6.19,
6.5,
6.76,
7.07
]
},
"Guide|The order never changes. Only the distances do.": {
"id": "infer-13-sampling/223a14697f",
"d": 3.37,
"s": [
0.0,
0.19,
0.51,
0.83,
1.86,
2.25,
2.45,
3.11
]
},
"Guide|Temperature zero means to take the top token, every time.": {
"id": "infer-13-sampling/7b98a37b16",
"d": 3.84,
"s": [
0.0,
0.65,
1.11,
1.43,
1.63,
1.95,
2.15,
2.41,
3.12,
3.45
]
},
"Guide|To see how temperature enters the formula, press Show the math.": {
"id": "infer-13-sampling/fa55318be5",
"d": 3.39,
"s": [
0.0,
0.17,
0.34,
0.57,
1.15,
1.49,
1.67,
2.41,
2.7,
2.93,
3.1
]
},
"Guide|A real vocabulary has tens of thousands of tokens that are each almost impossible. Together, they are not.": {
"id": "infer-13-sampling/5168624186",
"d": 7.38,
"s": [
0.0,
0.2,
0.54,
1.42,
1.69,
2.03,
2.23,
2.84,
3.04,
3.58,
3.85,
4.06,
4.33,
4.87,
5.93,
6.62,
6.88,
7.07
]
},
"Guide|Draw from that tail once in a long answer, and the text goes wrong from there.": {
"id": "infer-13-sampling/dc6d092911",
"d": 4.35,
"s": [
0.0,
0.24,
0.53,
0.76,
1.06,
1.35,
1.53,
1.71,
1.94,
2.47,
2.71,
2.88,
3.23,
3.53,
3.76,
4.06
]
},
"Guide|Top-k keeps the k most probable tokens, and the others get exactly zero.": {
"id": "infer-13-sampling/a3b98fbe61",
"d": 4.86,
"s": [
0.0,
0.43,
0.74,
0.92,
1.17,
1.54,
2.09,
2.83,
3.08,
3.26,
3.57,
3.82,
4.37
]
},
"Guide|With two kept, their share grows until it is everything again: 73% and 27%.": {
"id": "infer-13-sampling/f6a7db7cd9",
"d": 6.44,
"s": [
0.0,
0.25,
0.44,
1.0,
1.25,
1.5,
1.88,
2.25,
2.44,
2.63,
3.13,
3.69,
4.88,
5.13
]
},
"Guide|But k is fixed. After: The capital of France is, there is one sensible token. After: My favourite food is, there are hundreds.": {
"id": "infer-13-sampling/7ad714b88f",
"d": 8.62,
"s": [
0.0,
0.27,
0.55,
0.76,
1.56,
2.11,
2.29,
2.78,
2.96,
3.33,
3.75,
4.0,
4.18,
4.42,
4.97,
5.78,
6.3,
6.53,
7.0,
7.23,
7.63,
7.87,
8.04
]
},
"Guide|To see the share worked out, press Show the math.": {
"id": "infer-13-sampling/1e3c408a3b",
"d": 2.47,
"s": [
0.0,
0.17,
0.35,
0.52,
0.75,
1.04,
1.5,
1.78,
2.01,
2.19
]
},
"Guide|Top-p adapts. It goes down the list, and adds up the probabilities.": {
"id": "infer-13-sampling/f029a166b6",
"d": 4.39,
"s": [
0.0,
0.49,
1.47,
1.64,
1.91,
2.19,
2.35,
2.85,
3.07,
3.29,
3.46,
3.62
]
},
"Guide|It keeps a token as long as the ones before it add up to less than, say, 90%.": {
"id": "infer-13-sampling/b27d73bae3",
"d": 5.16,
"s": [
0.0,
0.17,
0.46,
0.64,
1.04,
1.22,
1.45,
1.62,
1.8,
2.09,
2.44,
2.61,
2.78,
2.96,
3.13,
3.36,
3.83,
4.29
]
},
"Asker|Our tokens have 64%, 24%, 9% and 3%. How many are kept?": {
"id": "infer-13-sampling/dee8d5acb6",
"d": 7.62,
"s": [
0.0,
0.27,
0.8,
1.07,
2.54,
4.01,
4.82,
5.09,
6.21,
6.52,
6.91,
7.15
]
},
"Guide|Three. Before the third there is 88%, which is still less. The fourth is dropped.": {
"id": "infer-13-sampling/f0e9d490b9",
"d": 6.08,
"s": [
0.0,
1.07,
1.41,
1.59,
1.82,
2.05,
2.22,
3.38,
3.67,
3.84,
4.13,
4.74,
4.96,
5.33,
5.56
]
},
"Guide|To see what comes before each token, press Show the math.": {
"id": "infer-13-sampling/20e823364e",
"d": 3.09,
"s": [
0.0,
0.18,
0.35,
0.58,
0.88,
1.23,
1.46,
2.1,
2.39,
2.63,
2.8
]
},
"Guide|One of the kept tokens is now picked, at random, in proportion to its probability.": {
"id": "infer-13-sampling/a1c5a4ab0a",
"d": 5.18,
"s": [
0.0,
0.24,
0.42,
0.6,
0.9,
1.39,
1.57,
1.81,
2.35,
2.53,
3.19,
3.38,
3.98,
4.16,
4.4
]
},
"Guide|With top-k and two tokens, a random number of 0.80 picks the second.": {
"id": "infer-13-sampling/fdc6b514c8",
"d": 5.18,
"s": [
0.0,
0.25,
0.75,
1.0,
1.19,
1.94,
2.12,
2.56,
2.94,
3.12,
4.18,
4.5,
4.68
]
},
"Guide|So the same prompt can continue differently each time. Top-k and top-p only decide who may take part.": {
"id": "infer-13-sampling/8f7e3be1d6",
"d": 6.83,
"s": [
0.0,
0.24,
0.41,
0.71,
1.12,
1.36,
1.89,
2.48,
2.72,
3.39,
3.88,
4.16,
4.65,
5.07,
5.56,
5.78,
6.06,
6.41
]
},
"Guide|The order is fixed: temperature first, then top-k, then top-p, then the draw.": {
"id": "infer-13-sampling/a8445332ee",
"d": 4.69,
"s": [
0.0,
0.17,
0.45,
0.62,
1.19,
1.75,
2.26,
2.49,
3.17,
3.39,
4.01,
4.24,
4.41
]
},
"Guide|Take a top-p of 80%. At temperature one, two tokens are kept.": {
"id": "infer-13-sampling/834d27110b",
"d": 4.63,
"s": [
0.0,
0.3,
0.47,
0.89,
1.07,
2.15,
2.34,
2.94,
3.42,
3.6,
4.09,
4.27
]
},
"Guide|At temperature two the list is flatter, and a third one gets in.": {
"id": "infer-13-sampling/d718414828",
"d": 3.73,
"s": [
0.0,
0.18,
0.8,
0.98,
1.16,
1.47,
1.65,
2.26,
2.51,
2.69,
2.94,
3.18,
3.49
]
},
"Guide|For code, the temperature is usually low, up to 0.3. For conversation it is about 0.7, and for stories about 1.": {
"id": "infer-13-sampling/0772d20230",
"d": 8.77,
"s": [
0.0,
0.23,
0.74,
0.91,
1.47,
1.64,
2.09,
2.55,
2.72,
2.89,
4.22,
4.46,
5.17,
5.35,
5.52,
5.88,
7.23,
7.47,
7.71,
8.12,
8.47
]
},
"Asker|Why can top-p be better than top-k?": {
"id": "infer-13-sampling/c3d9f1ac6a",
"d": 2.52,
"s": [
0.0,
0.28,
0.56,
1.05,
1.26,
1.61,
1.89
]
},
"Guide|The number of tokens it keeps adapts: one or two when the model is sure, and many when it is not.": {
"id": "infer-13-sampling/c1fce66bb0",
"d": 5.53,
"s": [
0.0,
0.17,
0.51,
0.68,
1.14,
1.31,
1.59,
2.22,
2.45,
2.62,
2.79,
3.02,
3.19,
3.53,
3.7,
4.16,
4.39,
4.67,
4.9,
5.07,
5.24
]
},
"Guide|Always taking the top token looks safe. Is it?": {
"id": "infer-13-sampling/f7fb237063",
"d": 3.43,
"s": [
0.0,
0.42,
0.83,
1.01,
1.25,
1.67,
1.97,
2.65,
2.98
]
},
"Guide|To see both temperatures side by side, press Show the math.": {
"id": "infer-13-sampling/9ba5d3ab34",
"d": 3.41,
"s": [
0.0,
0.18,
0.36,
0.66,
1.32,
1.62,
1.86,
2.4,
2.69,
2.93,
3.11
]
},
"Guide|The math of this story is under Show the math.": {
"id": "infer-13-sampling/3a03a95513",
"d": 2.5,
"s": [
0.0,
0.19,
0.44,
0.62,
0.87,
1.25,
1.44,
1.75,
2.0,
2.18
]
}
});
