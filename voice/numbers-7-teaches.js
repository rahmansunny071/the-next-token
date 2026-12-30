window.VOICE=Object.assign(window.VOICE||{},{
"Guide|Compute is paid for every token that passes through the model. The loss is computed only on the graded ones.": {
"id": "numbers-7-teaches/df75ce8719",
"d": 6.53,
"s": [
0.0,
0.51,
0.7,
1.02,
1.28,
1.6,
2.05,
2.3,
2.69,
2.94,
3.14,
3.9,
4.08,
4.3,
4.47,
5.04,
5.39,
5.56,
5.73,
6.19
]
},
"Guide|GPT-2 small predicts a next token at every position. It gets a training signal from every token it pays for.": {
"id": "numbers-7-teaches/df5536a08c",
"d": 7.47,
"s": [
0.0,
0.76,
1.1,
1.72,
1.93,
2.34,
2.82,
3.03,
3.37,
4.31,
4.48,
4.76,
4.93,
5.38,
5.78,
6.06,
6.34,
6.73,
6.9,
7.18
]
},
"Asker|BERT reads 512 tokens in pretraining. How many of them are graded?": {
"id": "numbers-7-teaches/28aa38d1bd",
"d": 5.72,
"s": [
0.0,
0.27,
0.61,
1.83,
2.37,
2.58,
3.71,
4.0,
4.36,
4.57,
4.86,
5.07
]
},
"Guide|77, the hidden ones: 15%. BERT pays for 512 tokens to learn from 77.": {
"id": "numbers-7-teaches/e583587aac",
"d": 7.32,
"s": [
0.0,
0.99,
1.16,
1.49,
1.99,
3.14,
3.39,
3.71,
3.96,
5.1,
5.61,
5.8,
6.05,
6.37
]
},
"Guide|T5 is graded on the 128 tokens it writes, and pays for 640. That is 20%.": {
"id": "numbers-7-teaches/ae72421ce0",
"d": 7.59,
"s": [
0.0,
0.47,
0.65,
1.12,
1.3,
1.48,
2.78,
3.25,
3.43,
4.02,
4.25,
4.55,
4.79,
6.23,
6.48,
6.66
]
},
"Guide|This is one of the reasons that next-token prediction has won as a pretraining task.": {
"id": "numbers-7-teaches/2fc8d28bc8",
"d": 5.18,
"s": [
0.0,
0.26,
0.45,
0.7,
0.9,
1.09,
1.54,
1.79,
2.56,
3.2,
3.46,
3.71,
3.9,
4.1,
4.8
]
},
"Guide|To see the shares side by side, press Show the math.": {
"id": "numbers-7-teaches/a447caacfd",
"d": 2.84,
"s": [
0.0,
0.17,
0.35,
0.52,
0.81,
1.1,
1.33,
1.85,
2.14,
2.37,
2.55
]
},
"Guide|Give each model the same text, one billion tokens. On one accelerator BERT takes 1.1 hours, T5 1 hour, and GPT-2 small 1.3.": {
"id": "numbers-7-teaches/e8d1a73a0d",
"d": 10.69,
"s": [
0.0,
0.25,
0.5,
0.87,
1.06,
1.37,
2.0,
2.24,
2.68,
3.56,
3.76,
4.03,
4.83,
5.09,
5.49,
6.43,
7.03,
7.56,
7.82,
8.36,
8.62,
9.36,
9.69
]
},
"Guide|Llama 3.2 1B takes 13 hours, and Qwen3-4B 42.": {
"id": "numbers-7-teaches/8d6199755f",
"d": 5.67,
"s": [
0.0,
0.35,
1.25,
1.73,
2.15,
2.56,
3.18,
3.46,
4.98
]
},
"Guide|To see the compute behind the hours, press Show the math.": {
"id": "numbers-7-teaches/7ffbb7443b",
"d": 3.05,
"s": [
0.0,
0.17,
0.34,
0.51,
0.96,
1.41,
1.58,
2.09,
2.37,
2.6,
2.77
]
},
"Guide|T5 is the largest of the three small models, and the cheapest per token of text.": {
"id": "numbers-7-teaches/51b14f755f",
"d": 5.23,
"s": [
0.0,
0.5,
0.68,
0.87,
1.43,
1.62,
1.8,
2.05,
2.36,
3.05,
3.3,
3.48,
3.98,
4.17,
4.6,
4.79
]
},
"Guide|Only 20% of its tokens go through its expensive stack, the decoder. The other 80% are read by the encoder.": {
"id": "numbers-7-teaches/7812535e4b",
"d": 7.83,
"s": [
0.0,
0.36,
1.2,
1.38,
1.62,
2.11,
2.35,
2.59,
2.83,
3.43,
3.97,
4.15,
5.01,
5.21,
5.48,
6.29,
6.49,
6.76,
7.02,
7.23
]
},
"Guide|So the parameter count predicts the cost per token for a single stack. For two stacks it does not.": {
"id": "numbers-7-teaches/a8f6f5eb46",
"d": 5.87,
"s": [
0.0,
0.23,
0.4,
0.92,
1.26,
1.77,
1.94,
2.23,
2.4,
2.8,
3.03,
3.2,
3.6,
4.27,
4.52,
4.71,
5.1,
5.29,
5.55
]
},
"Guide|To see T5's price for a billion tokens, press Show the math.": {
"id": "numbers-7-teaches/a2f2d69900",
"d": 3.97,
"s": [
0.0,
0.18,
0.37,
0.98,
1.34,
1.59,
1.77,
2.2,
2.93,
3.24,
3.48,
3.66
]
},
"Guide|BERT-base was trained on about 43 billion tokens. On that accelerator it would take two days.": {
"id": "numbers-7-teaches/7da6ee22fc",
"d": 6.12,
"s": [
0.0,
0.5,
0.75,
1.19,
1.37,
1.75,
2.37,
2.81,
3.69,
3.87,
4.12,
4.85,
5.03,
5.27,
5.58,
5.76
]
},
"Guide|T5-base read about 34 billion input tokens.": {
"id": "numbers-7-teaches/1c4fc801d7",
"d": 3.69,
"s": [
0.0,
0.84,
1.11,
1.53,
2.16,
2.65,
3.06
]
},
"Guide|With 20 tokens for every parameter, GPT-2 small takes 3 hours, and Qwen3-4B 140 days.": {
"id": "numbers-7-teaches/636b99d711",
"d": 8.34,
"s": [
0.0,
0.27,
0.73,
1.27,
1.53,
1.87,
2.74,
3.47,
3.8,
4.2,
4.47,
5.07,
5.34,
6.81,
7.94
]
},
"Guide|To see how the tokens were counted, press Show the math.": {
"id": "numbers-7-teaches/5860d1e856",
"d": 3.01,
"s": [
0.0,
0.17,
0.34,
0.57,
0.74,
1.19,
1.36,
2.04,
2.33,
2.55,
2.72
]
},
"Asker|T5-base has twice the parameters of BERT-base. Why do a billion tokens cost it less?": {
"id": "numbers-7-teaches/b4255ba77f",
"d": 6.29,
"s": [
0.0,
0.88,
1.18,
1.62,
1.84,
2.57,
2.79,
3.78,
4.04,
4.24,
4.44,
4.9,
5.43,
5.76,
5.96
]
},
"Guide|Most of its tokens go only through the encoder, the cheaper stack.": {
"id": "numbers-7-teaches/125eb77e6e",
"d": 3.86,
"s": [
0.0,
0.36,
0.53,
0.77,
1.25,
1.49,
1.84,
2.08,
2.26,
2.97,
3.15,
3.5
]
},
"Guide|Which choice in an architecture moves which of these numbers?": {
"id": "numbers-7-teaches/3beef4686b",
"d": 3.37,
"s": [
0.0,
0.32,
0.7,
0.89,
1.08,
1.78,
2.1,
2.42,
2.61,
2.86
]
},
"Guide|All the math of this story is under Show the math.": {
"id": "numbers-7-teaches/85650129e2",
"d": 2.71,
"s": [
0.0,
0.19,
0.38,
0.63,
0.82,
1.07,
1.45,
1.64,
1.95,
2.21,
2.39
]
}
});
