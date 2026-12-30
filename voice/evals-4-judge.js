window.VOICE=Object.assign(window.VOICE||{},{
"Guide|For open-ended output there is no exact match. So a strong model is given the question, the answer and a rubric, and is asked to grade.": {
"id": "evals-4-judge/3dd9ef665f",
"d": 8.62,
"s": [
0.0,
0.27,
0.99,
1.46,
1.72,
1.92,
2.19,
2.65,
3.37,
3.6,
3.77,
4.11,
4.45,
4.63,
4.97,
5.14,
5.88,
6.05,
6.34,
6.57,
6.74,
7.36,
7.59,
7.76,
8.05,
8.22
]
},
"Guide|The judge can grade one answer against the rubric. That is called pointwise.": {
"id": "evals-4-judge/cc0c90a775",
"d": 4.67,
"s": [
0.0,
0.19,
0.56,
0.8,
1.17,
1.42,
1.73,
2.16,
2.34,
3.16,
3.42,
3.62,
3.95
]
},
"Guide|Or it can choose between two answers. That is called pairwise.": {
"id": "evals-4-judge/1e753a400a",
"d": 3.73,
"s": [
0.0,
0.19,
0.38,
0.63,
0.95,
1.39,
1.58,
2.35,
2.61,
2.81,
3.14
]
},
"Guide|Show answer X first, and the judge picks X. Show answer Y first, and it picks Y.": {
"id": "evals-4-judge/394a4f2476",
"d": 5.59,
"s": [
0.0,
0.25,
0.56,
0.81,
1.37,
1.61,
1.8,
2.17,
2.48,
3.11,
3.37,
3.69,
3.94,
4.51,
4.76,
4.95,
5.27
]
},
"Guide|It preferred the first one both times. That says nothing about X or Y.": {
"id": "evals-4-judge/2a1c91c06a",
"d": 4.29,
"s": [
0.0,
0.18,
0.59,
0.77,
1.06,
1.3,
1.59,
2.33,
2.57,
2.82,
3.18,
3.55,
3.8,
3.98
]
},
"Guide|So run each pair in both orders, and keep the verdicts that agree.": {
"id": "evals-4-judge/0f8cf5ba0b",
"d": 3.86,
"s": [
0.0,
0.25,
0.49,
0.74,
0.98,
1.16,
1.47,
2.08,
2.33,
2.57,
2.76,
3.25,
3.49
]
},
"Guide|Judges prefer longer answers. Check whether the verdicts follow the length.": {
"id": "evals-4-judge/b1265617aa",
"d": 4.25,
"s": [
0.0,
0.59,
1.03,
1.47,
2.3,
2.57,
2.84,
3.01,
3.44,
3.76,
3.92
]
},
"Guide|A judge favours text from its own model family. So use a judge from a different family.": {
"id": "evals-4-judge/a52fdb77d8",
"d": 5.31,
"s": [
0.0,
0.17,
0.51,
0.91,
1.25,
1.53,
1.75,
1.98,
2.32,
3.09,
3.31,
3.53,
3.69,
4.01,
4.28,
4.45,
4.88
]
},
"Guide|And its strictness can change when its provider updates the model. So pin the version.": {
"id": "evals-4-judge/f61100a720",
"d": 5.31,
"s": [
0.0,
0.23,
0.46,
1.05,
1.28,
1.74,
1.98,
2.21,
2.73,
3.2,
3.37,
4.1,
4.37,
4.64,
4.84
]
},
"Guide|Take 100 answers. 77 of them are truly good.": {
"id": "evals-4-judge/63e695d341",
"d": 4.01,
"s": [
0.0,
0.33,
1.05,
1.83,
2.71,
2.89,
3.14,
3.33,
3.7
]
},
"Guide|The judge passes 90% of the good ones. That is 69. It fails the other 8.": {
"id": "evals-4-judge/2bd3539ce6",
"d": 6.1,
"s": [
0.0,
0.18,
0.55,
0.92,
1.79,
1.97,
2.16,
2.4,
3.09,
3.34,
3.53,
4.65,
4.86,
5.27,
5.48,
5.76
]
},
"Guide|It also passes 20% of the bad ones. That is 5.": {
"id": "evals-4-judge/c16130e661",
"d": 3.97,
"s": [
0.0,
0.17,
0.52,
0.87,
1.68,
1.85,
2.02,
2.26,
2.92,
3.24,
3.49
]
},
"Guide|So it reports 74 passes, and the truth is 77.": {
"id": "evals-4-judge/7d7ec9a75b",
"d": 3.88,
"s": [
0.0,
0.23,
0.41,
0.87,
1.56,
2.14,
2.38,
2.55,
2.84,
3.01
]
},
"Asker|Would more test items bring the count closer to the truth?": {
"id": "evals-4-judge/31a4bb6525",
"d": 3.52,
"s": [
0.0,
0.27,
0.53,
0.86,
1.33,
1.66,
1.86,
2.26,
2.72,
2.92,
3.12
]
},
"Guide|No. This is a bias, and not noise. It comes from the judge's error rates, and not from the size of the sample.": {
"id": "evals-4-judge/d057031f3e",
"d": 7.21,
"s": [
0.0,
0.98,
1.21,
1.38,
1.55,
2.12,
2.35,
2.58,
3.24,
3.41,
3.68,
3.95,
4.11,
4.55,
4.76,
5.31,
5.53,
5.74,
6.01,
6.18,
6.45,
6.61,
6.78
]
},
"Guide|But if you know the two rates, you can work back from 74 to 77. They come from a set that people have labelled.": {
"id": "evals-4-judge/834051b449",
"d": 7.06,
"s": [
0.0,
0.22,
0.38,
0.55,
0.77,
0.93,
1.1,
1.65,
1.81,
2.03,
2.25,
2.47,
2.75,
3.41,
3.57,
4.71,
4.93,
5.15,
5.42,
5.59,
5.81,
6.02,
6.35,
6.57
]
},
"Guide|To see how the truth is worked out from the judge's count, press Show the math.": {
"id": "evals-4-judge/69cdb18f6a",
"d": 4.18,
"s": [
0.0,
0.17,
0.34,
0.57,
0.74,
1.03,
1.2,
1.49,
1.72,
2.0,
2.18,
2.63,
3.21,
3.49,
3.72,
3.89
]
},
"Asker|Why is a judge's pass rate biased?": {
"id": "evals-4-judge/a6c719dcc4",
"d": 2.33,
"s": [
0.0,
0.27,
0.47,
0.66,
1.2,
1.46,
1.79
]
},
"Guide|It fails some good answers, and it passes some bad ones. Here the 8 that it failed outnumber the 5 that it passed.": {
"id": "evals-4-judge/c7b974dddf",
"d": 6.55,
"s": [
0.0,
0.17,
0.52,
0.75,
0.99,
1.57,
1.8,
1.97,
2.32,
2.56,
2.79,
3.46,
3.69,
3.86,
4.09,
4.32,
4.49,
4.83,
5.35,
5.52,
5.8,
6.03,
6.21
]
},
"Guide|The judge is checked against people. Do people agree with each other?": {
"id": "evals-4-judge/2513478d48",
"d": 3.9,
"s": [
0.0,
0.18,
0.55,
0.73,
1.09,
1.52,
2.26,
2.44,
2.81,
3.11,
3.36,
3.6
]
},
"Guide|The math of this story is under Show the math.": {
"id": "evals-4-judge/3a03a95513",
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
