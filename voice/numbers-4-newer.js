window.VOICE=Object.assign(window.VOICE||{},{
"Guide|Four squares of attention and eight of feed-forward: the rule of thumb says 12 squares for every block.": {
"id": "numbers-4-newer/d9f01d4824",
"d": 6.4,
"s": [
0.0,
0.28,
0.76,
0.96,
1.51,
1.79,
2.06,
2.27,
3.23,
3.44,
3.72,
3.92,
4.2,
4.47,
4.89,
5.37,
5.64,
5.99
]
},
"Guide|For GPT-2 small and BERT-base the rule gives 84.9 million, and the blocks hold 85.1 million. It is right to a quarter of a percent.": {
"id": "numbers-4-newer/8d26c286f0",
"d": 10.41,
"s": [
0.0,
0.27,
1.0,
1.33,
1.59,
2.13,
2.33,
2.59,
2.92,
4.25,
4.98,
5.25,
5.45,
5.85,
6.25,
7.58,
8.43,
8.58,
8.74,
9.0,
9.16,
9.31,
9.68,
9.84,
9.99
]
},
"Guide|To see the rule, press Show the math.": {
"id": "numbers-4-newer/bf353a62b2",
"d": 1.96,
"s": [
0.0,
0.17,
0.35,
0.52,
0.98,
1.27,
1.5,
1.67
]
},
"Guide|Llama 3.2 1B is 2,048 wide, so its square is larger. What counts here is how many squares a block has.": {
"id": "numbers-4-newer/606dc3b86f",
"d": 8.32,
"s": [
0.0,
0.32,
1.16,
1.61,
1.81,
3.16,
3.74,
4.0,
4.26,
4.65,
4.84,
5.67,
5.9,
6.29,
6.52,
6.69,
6.91,
7.19,
7.59,
7.76,
8.04
]
},
"Guide|Its 32 query heads share 8 sets of keys and values. The key matrix and the value matrix are a quarter of the size.": {
"id": "numbers-4-newer/45baa2815d",
"d": 7.62,
"s": [
0.0,
0.27,
0.8,
1.27,
1.61,
1.88,
2.15,
2.48,
2.68,
2.95,
3.22,
4.07,
4.25,
4.42,
4.93,
5.16,
5.33,
5.67,
6.19,
6.36,
6.53,
6.93,
7.1,
7.27
]
},
"Guide|So attention goes from 4 squares to 2.5.": {
"id": "numbers-4-newer/3f0addb494",
"d": 3.22,
"s": [
0.0,
0.25,
0.76,
1.07,
1.39,
1.64,
2.08,
2.27
]
},
"Guide|To see where 2.5 comes from, press Show the math.": {
"id": "numbers-4-newer/0e17b2b0d7",
"d": 3.2,
"s": [
0.0,
0.17,
0.35,
0.58,
1.4,
1.69,
2.21,
2.5,
2.73,
2.91
]
},
"Asker|Attention shrank. Is the whole block smaller?": {
"id": "numbers-4-newer/627281ec31",
"d": 3.48,
"s": [
0.0,
0.76,
1.75,
1.97,
2.2,
2.58,
2.95
]
},
"Guide|No. The gated feed-forward network has three matrices where there were two. It goes from 8 squares to 12.": {
"id": "numbers-4-newer/7031f14774",
"d": 7.19,
"s": [
0.0,
0.98,
1.18,
1.64,
2.3,
2.76,
3.02,
3.28,
3.94,
4.2,
4.47,
4.66,
5.25,
5.42,
5.7,
5.99,
6.22,
6.62,
6.79
]
},
"Guide|The block grew to 14.5 squares, and it grew in the feed-forward network.": {
"id": "numbers-4-newer/ef0972c772",
"d": 4.76,
"s": [
0.0,
0.18,
0.48,
0.72,
0.9,
1.99,
2.65,
2.89,
3.07,
3.31,
3.49,
3.67,
4.28
]
},
"Guide|To see the whole of Llama counted, press Show the math.": {
"id": "numbers-4-newer/1af1efe436",
"d": 2.92,
"s": [
0.0,
0.17,
0.34,
0.52,
0.8,
0.97,
1.26,
1.95,
2.23,
2.46,
2.64
]
},
"Guide|Qwen3-4B shares its keys and values too. But its queries are wider than the model: 32 heads of 128 make 4,096 numbers, on a width of 2,560.": {
"id": "numbers-4-newer/248dae7fda",
"d": 14.49,
"s": [
0.0,
1.68,
2.06,
2.37,
2.67,
2.98,
3.51,
4.14,
4.39,
4.64,
5.14,
5.33,
5.71,
5.96,
6.15,
6.77,
7.27,
7.59,
7.78,
9.16,
9.47,
10.97,
11.66,
11.85,
12.04,
12.35,
12.54
]
},
"Guide|So its attention is back at 4 squares. The feed-forward network is 11.4, and the block is 15.4.": {
"id": "numbers-4-newer/5eb60f98a2",
"d": 7.27,
"s": [
0.0,
0.24,
0.47,
0.94,
1.12,
1.36,
1.53,
1.77,
2.56,
2.74,
3.36,
3.78,
3.97,
5.25,
5.5,
5.68,
5.99,
6.17
]
},
"Guide|To see the whole of Qwen counted, press Show the math.": {
"id": "numbers-4-newer/6f4c5d662f",
"d": 3.01,
"s": [
0.0,
0.17,
0.34,
0.51,
0.79,
0.96,
1.36,
2.04,
2.33,
2.55,
2.72
]
},
"Guide|The blocks of Llama hold 973 million parameters. The rule of 12 squares is 17% too low.": {
"id": "numbers-4-newer/e90d89d5ca",
"d": 7.47,
"s": [
0.0,
0.19,
0.56,
0.74,
1.05,
1.42,
2.9,
3.33,
4.33,
4.52,
4.77,
4.96,
5.33,
5.77,
5.96,
6.96,
7.15
]
},
"Guide|For Qwen it is 22% too low.": {
"id": "numbers-4-newer/831a6bc675",
"d": 2.5,
"s": [
0.0,
0.24,
0.65,
0.83,
1.01,
2.02,
2.2
]
},
"Guide|For a current decoder, use 15 in place of 12.": {
"id": "numbers-4-newer/8db8b0f424",
"d": 3.14,
"s": [
0.0,
0.22,
0.39,
0.78,
1.46,
1.68,
2.07,
2.24,
2.58,
2.74
]
},
"Guide|To see the rule checked on all five models, press Show the math.": {
"id": "numbers-4-newer/9e5f1fc2da",
"d": 3.58,
"s": [
0.0,
0.19,
0.37,
0.56,
0.8,
1.17,
1.36,
1.54,
1.85,
2.53,
2.84,
3.09,
3.28
]
},
"Asker|What made the newer block larger?": {
"id": "numbers-4-newer/95e153d8d2",
"d": 2.03,
"s": [
0.0,
0.28,
0.63,
0.84,
1.12,
1.47
]
},
"Guide|A third matrix in the feed-forward network.": {
"id": "numbers-4-newer/c8adb29e3f",
"d": 2.6,
"s": [
0.0,
0.2,
0.46,
1.04,
1.24,
1.43,
2.08
]
},
"Guide|The sizes are counted. Which of the models fit on a laptop, and which only to run?": {
"id": "numbers-4-newer/e3b1306d8f",
"d": 4.95,
"s": [
0.0,
0.19,
0.63,
0.82,
1.71,
1.97,
2.13,
2.28,
2.65,
2.86,
3.01,
3.17,
3.75,
3.96,
4.22,
4.53,
4.69
]
},
"Guide|All the math of this story is under Show the math.": {
"id": "numbers-4-newer/85650129e2",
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
