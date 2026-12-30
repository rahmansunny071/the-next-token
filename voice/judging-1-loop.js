window.VOICE=Object.assign(window.VOICE||{},{
"Guide|After copying, the model answers in the right format. But one time the answer may be careful, and the next time careless.": {
"id": "judging-1-loop/c4bc075717",
"d": 7.17,
"s": [
0.0,
0.32,
1.02,
1.22,
1.6,
1.98,
2.18,
2.37,
2.69,
3.52,
3.74,
3.97,
4.25,
4.42,
4.7,
4.92,
5.09,
5.71,
5.93,
6.1,
6.44,
6.72
]
},
"Guide|Nobody can write the one correct reply to: explain what a mutex is.": {
"id": "judging-1-loop/8234d9ea68",
"d": 4.31,
"s": [
0.0,
0.47,
0.71,
1.0,
1.18,
1.42,
1.83,
2.24,
2.66,
3.19,
3.42,
3.6,
4.07
]
},
"Guide|But a person can say which of two answers is better in a few seconds. And a program can check whether a sum is right.": {
"id": "judging-1-loop/2fbd452baa",
"d": 6.72,
"s": [
0.0,
0.23,
0.4,
0.75,
0.98,
1.21,
1.5,
1.68,
1.85,
2.2,
2.37,
2.66,
2.83,
3.0,
3.23,
4.07,
4.3,
4.48,
4.99,
5.22,
5.51,
5.8,
5.97,
6.2,
6.37
]
},
"Guide|So how does a judgement become an update to the weights?": {
"id": "judging-1-loop/b818fd0946",
"d": 2.82,
"s": [
0.0,
0.21,
0.42,
0.63,
0.78,
1.3,
1.62,
1.77,
2.14,
2.29,
2.45
]
},
"Guide|The policy is the model that writes the answers. It is the model being improved. It starts as the model that learned by copying.": {
"id": "judging-1-loop/5f096a9317",
"d": 7.77,
"s": [
0.0,
0.2,
0.66,
0.85,
1.05,
1.44,
1.7,
2.1,
2.29,
3.07,
3.26,
3.46,
3.65,
4.03,
4.35,
5.25,
5.42,
5.83,
6.01,
6.18,
6.54,
6.77,
7.06,
7.3
]
},
"Guide|The reward model is a second model. It reads a prompt and a finished answer, and gives one number: the reward.": {
"id": "judging-1-loop/8c4b1e6528",
"d": 6.51,
"s": [
0.0,
0.18,
0.59,
0.95,
1.13,
1.3,
1.72,
2.45,
2.62,
2.89,
3.05,
3.43,
3.64,
3.8,
4.18,
4.67,
4.89,
5.16,
5.37,
5.91,
6.07
]
},
"Guide|Only the policy is the product. The reward model exists to help train it.": {
"id": "judging-1-loop/fad2c87ac4",
"d": 4.5,
"s": [
0.0,
0.36,
0.55,
0.97,
1.15,
1.33,
2.2,
2.36,
2.75,
3.08,
3.51,
3.68,
3.95,
4.28
]
},
"Guide|The policy writes three answers to the same prompt.": {
"id": "judging-1-loop/b4c761ef0e",
"d": 2.77,
"s": [
0.0,
0.18,
0.62,
0.99,
1.23,
1.6,
1.79,
1.97,
2.28
]
},
"Guide|The reward model scores them: 4, 7 and 5.": {
"id": "judging-1-loop/156a27581e",
"d": 3.26,
"s": [
0.0,
0.18,
0.6,
0.97,
1.33,
1.81,
2.3,
2.66,
2.9
]
},
"Guide|What is usual for this prompt? The average, about 5.3. That number is the baseline.": {
"id": "judging-1-loop/552330bd45",
"d": 6.06,
"s": [
0.0,
0.22,
0.39,
0.79,
1.01,
1.24,
2.01,
2.18,
2.82,
3.17,
4.42,
4.67,
5.05,
5.24,
5.43
]
},
"Guide|Compare each answer with the usual. The result is its advantage.": {
"id": "judging-1-loop/e6342b876a",
"d": 4.03,
"s": [
0.0,
0.44,
0.69,
1.0,
1.25,
1.44,
2.26,
2.45,
2.89,
3.08,
3.34
]
},
"Guide|To see the three advantages, press Show the math.": {
"id": "judging-1-loop/f50c7ff9cd",
"d": 2.67,
"s": [
0.0,
0.17,
0.35,
0.52,
0.75,
1.68,
1.97,
2.2,
2.38
]
},
"Guide|The loss of copying makes a text more likely. Take that same loss for each answer, and multiply it by the answer's advantage.": {
"id": "judging-1-loop/329c15f788",
"d": 7.81,
"s": [
0.0,
0.18,
0.42,
0.6,
1.01,
1.37,
1.55,
1.91,
2.15,
2.94,
3.26,
3.52,
3.84,
4.1,
4.35,
4.61,
5.18,
5.44,
6.08,
6.27,
6.53,
6.72,
7.1
]
},
"Guide|The answer above the usual becomes more likely.": {
"id": "judging-1-loop/7321f46ee3",
"d": 2.92,
"s": [
0.0,
0.21,
0.56,
0.9,
1.11,
1.6,
2.09,
2.37
]
},
"Guide|The answer below the usual gets the same update with its sign flipped. It becomes less likely.": {
"id": "judging-1-loop/caed4df958",
"d": 5.8,
"s": [
0.0,
0.19,
0.5,
0.88,
1.07,
1.5,
1.82,
2.01,
2.32,
2.76,
3.01,
3.26,
3.57,
4.33,
4.53,
5.0,
5.27
]
},
"Guide|The answer near the usual is left almost alone.": {
"id": "judging-1-loop/008d022e93",
"d": 2.92,
"s": [
0.0,
0.19,
0.52,
0.78,
0.97,
1.43,
1.62,
1.95,
2.47
]
},
"Guide|Only the policy changes. The reward model does not.": {
"id": "judging-1-loop/5ddf4562cd",
"d": 3.63,
"s": [
0.0,
0.37,
0.55,
0.99,
1.98,
2.18,
2.64,
3.04,
3.3
]
},
"Guide|To see the strength of each update, press Show the math.": {
"id": "judging-1-loop/f4c5038316",
"d": 2.73,
"s": [
0.0,
0.16,
0.32,
0.48,
0.86,
1.02,
1.23,
1.82,
2.09,
2.3,
2.46
]
},
"Guide|Writing answers is the slow part. And after one update they are thrown away, because an older policy wrote them.": {
"id": "judging-1-loop/099b4b789a",
"d": 6.85,
"s": [
0.0,
0.52,
0.96,
1.18,
1.41,
1.77,
2.54,
2.77,
3.06,
3.3,
3.7,
3.94,
4.11,
4.46,
4.98,
5.33,
5.51,
5.86,
6.27,
6.56
]
},
"Asker|The reward model likes longer answers a little too much. What happens after thousands of rounds?": {
"id": "judging-1-loop/660bb2acf9",
"d": 6.49,
"s": [
0.0,
0.21,
0.71,
1.14,
1.56,
1.99,
2.41,
2.63,
3.05,
3.26,
4.01,
4.29,
4.77,
5.11,
5.73,
5.94
]
},
"Guide|The policy learns to please the reward model, and not people. Answers grow long, flattering and padded, and their scores keep rising. This is reward hacking.": {
"id": "judging-1-loop/4a6d85a2f2",
"d": 9.86,
"s": [
0.0,
0.18,
0.6,
0.9,
1.09,
1.39,
1.57,
1.99,
2.59,
2.84,
3.08,
3.82,
4.2,
4.51,
5.01,
5.58,
5.83,
6.45,
6.7,
6.96,
7.33,
7.58,
8.41,
8.68,
8.89,
9.37
]
},
"Guide|And the usual is a rough guess, from three answers.": {
"id": "judging-1-loop/bd358e516f",
"d": 2.75,
"s": [
0.0,
0.23,
0.4,
0.8,
0.97,
1.15,
1.38,
1.83,
2.12,
2.35
]
},
"Asker|How does a judgement train the policy?": {
"id": "judging-1-loop/73e7e380f1",
"d": 2.47,
"s": [
0.0,
0.26,
0.52,
0.72,
1.37,
1.76,
1.95
]
},
"Guide|Write, score, compare with the usual, and make the better answers more likely.": {
"id": "judging-1-loop/ac133e455f",
"d": 4.44,
"s": [
0.0,
0.51,
1.02,
1.42,
1.65,
1.82,
2.45,
2.67,
2.96,
3.13,
3.41,
3.75,
3.98
]
},
"Guide|Where does the reward model get its idea of better?": {
"id": "judging-1-loop/91cfb25644",
"d": 2.84,
"s": [
0.0,
0.24,
0.48,
0.66,
1.09,
1.45,
1.69,
1.93,
2.29,
2.48
]
},
"Guide|All the math of this story is under Show the math.": {
"id": "judging-1-loop/85650129e2",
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
