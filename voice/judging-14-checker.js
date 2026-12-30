window.VOICE=Object.assign(window.VOICE||{},{
"Guide|An answer in maths matches the key, or it does not. Code passes its tests, or it does not.": {
"id": "judging-14-checker/7bcedbad09",
"d": 5.78,
"s": [
0.0,
0.19,
0.51,
0.7,
1.02,
1.46,
1.65,
2.1,
2.29,
2.48,
2.73,
3.37,
3.67,
4.03,
4.27,
4.88,
5.06,
5.24,
5.48
]
},
"Guide|So the reward can be 1 if the checker accepts the answer, and 0 if it does not.": {
"id": "judging-14-checker/d687bc9d56",
"d": 4.84,
"s": [
0.0,
0.23,
0.41,
0.82,
1.05,
1.23,
1.46,
1.63,
1.81,
2.16,
2.63,
2.8,
3.33,
3.56,
3.97,
4.14,
4.32,
4.55
]
},
"Guide|Now there is no reward model whose mistakes can be learned. What is left to exploit is the checker.": {
"id": "judging-14-checker/16dff15230",
"d": 5.99,
"s": [
0.0,
0.26,
0.52,
0.72,
0.98,
1.43,
1.83,
2.09,
2.67,
2.93,
3.13,
3.84,
4.07,
4.25,
4.54,
4.71,
5.24,
5.41,
5.59
]
},
"Guide|To see this reward written out, press Show the math.": {
"id": "judging-14-checker/7d254cdf16",
"d": 2.79,
"s": [
0.0,
0.18,
0.36,
0.59,
1.01,
1.31,
1.78,
2.08,
2.32,
2.5
]
},
"Guide|A checker that looks for the right number anywhere in the answer will pay a model that lists every number.": {
"id": "judging-14-checker/b5ef914424",
"d": 5.65,
"s": [
0.0,
0.18,
0.55,
0.79,
1.09,
1.34,
1.52,
1.82,
2.19,
2.61,
2.8,
2.98,
3.28,
3.53,
3.77,
3.95,
4.32,
4.56,
4.92,
5.23
]
},
"Guide|A checker that looks only at the format will pay well-formatted nonsense.": {
"id": "judging-14-checker/fcda924a94",
"d": 4.18,
"s": [
0.0,
0.19,
0.57,
0.82,
1.14,
1.52,
1.71,
1.9,
2.34,
2.6,
2.85,
3.61
]
},
"Guide|So write down every way to score without solving the task, and test the checker on them before training starts.": {
"id": "judging-14-checker/d0f9b05631",
"d": 6.46,
"s": [
0.0,
0.25,
0.56,
0.87,
1.18,
1.43,
1.62,
1.93,
2.36,
2.8,
2.98,
3.54,
3.79,
4.1,
4.29,
4.66,
4.85,
5.1,
5.47,
5.97
]
},
"Guide|GRPO is the method built for this. It is PPO with two of its models removed.": {
"id": "judging-14-checker/5438e4acca",
"d": 5.89,
"s": [
0.0,
0.92,
1.14,
1.35,
1.78,
2.13,
2.42,
3.09,
3.29,
3.49,
3.96,
4.22,
4.42,
4.62,
4.89,
5.36
]
},
"Guide|A checker program replaces the reward model. A group of answers replaces the value model.": {
"id": "judging-14-checker/081c17f28d",
"d": 5.82,
"s": [
0.0,
0.18,
0.55,
1.11,
1.73,
1.91,
2.34,
3.09,
3.28,
3.6,
3.79,
4.17,
4.81,
5.0,
5.38
]
},
"Guide|The clip and the reference with its penalty stay.": {
"id": "judging-14-checker/e95cd3c5fe",
"d": 2.65,
"s": [
0.0,
0.18,
0.47,
0.71,
0.88,
1.35,
1.59,
1.82,
2.29
]
},
"Guide|The policy writes a group of 8 answers to one prompt. Here 2 are right and 6 are wrong.": {
"id": "judging-14-checker/94f60b1561",
"d": 5.7,
"s": [
0.0,
0.19,
0.63,
1.01,
1.2,
1.52,
1.71,
1.96,
2.34,
2.53,
2.78,
3.61,
3.87,
4.06,
4.26,
4.59,
4.85,
5.17,
5.37
]
},
"Guide|The average is 0.25. That is what the policy usually gets on this prompt.": {
"id": "judging-14-checker/fa7b97e8a9",
"d": 5.42,
"s": [
0.0,
0.18,
0.61,
0.79,
2.45,
2.7,
2.88,
3.12,
3.3,
3.72,
4.21,
4.51,
4.69,
4.93
]
},
"Guide|Each right answer gets an advantage of 1.73, and each wrong one gets minus 0.58. They add up to zero.": {
"id": "judging-14-checker/f84bcab88c",
"d": 8.85,
"s": [
0.0,
0.26,
0.58,
0.91,
1.23,
1.43,
2.08,
2.27,
3.83,
4.09,
4.35,
4.61,
4.87,
5.2,
5.65,
7.47,
7.73,
7.93,
8.13,
8.33
]
},
"Guide|To see the group worked out, press Show the math.": {
"id": "judging-14-checker/9393e97ba8",
"d": 2.47,
"s": [
0.0,
0.17,
0.34,
0.51,
0.79,
1.07,
1.52,
1.8,
2.02,
2.19
]
},
"Asker|Say that all 8 answers are wrong. What does the group teach?": {
"id": "judging-14-checker/b50519adf2",
"d": 4.25,
"s": [
0.0,
0.32,
0.64,
0.88,
1.2,
1.68,
1.92,
2.65,
2.94,
3.23,
3.45,
3.81
]
},
"Guide|Nothing. Every reward equals the average, so every advantage is zero. The same happens when all 8 are right.": {
"id": "judging-14-checker/9c946a7679",
"d": 7.4,
"s": [
0.0,
1.09,
1.39,
1.82,
2.24,
2.42,
3.09,
3.33,
3.63,
4.24,
4.42,
5.23,
5.41,
5.72,
6.16,
6.41,
6.59,
6.84,
7.03
]
},
"Guide|So progress comes from problems at the edge of what the policy can do.": {
"id": "judging-14-checker/be9784646c",
"d": 3.93,
"s": [
0.0,
0.24,
0.71,
1.01,
1.31,
1.84,
2.02,
2.2,
2.44,
2.62,
2.85,
3.03,
3.45,
3.69
]
},
"Asker|Where does GRPO get its baseline from?": {
"id": "judging-14-checker/a749b52563",
"d": 3.14,
"s": [
0.0,
0.29,
0.57,
1.5,
1.78,
2.07,
2.71
]
},
"Guide|From the group. It is the average reward of several answers to the same prompt.": {
"id": "judging-14-checker/c05db10133",
"d": 4.95,
"s": [
0.0,
0.35,
0.56,
1.3,
1.49,
1.68,
1.87,
2.31,
2.75,
2.94,
3.38,
3.75,
3.94,
4.13,
4.45
]
},
"Guide|Three methods are on the table now. How do you choose between them?": {
"id": "judging-14-checker/f58dc8c4c6",
"d": 3.93,
"s": [
0.0,
0.26,
0.7,
0.9,
1.09,
1.28,
1.73,
2.37,
2.6,
2.77,
2.94,
3.23,
3.64
]
},
"Guide|The math of this story is under Show the math.": {
"id": "judging-14-checker/3a03a95513",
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
