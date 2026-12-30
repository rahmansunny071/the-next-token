window.VOICE=Object.assign(window.VOICE||{},{
"Guide|A confidence interval says how a number would vary over repeated samples from the population. We cannot draw more samples from the population.": {
"id": "evals-9-bootstrap/c37147c7e9",
"d": 8.53,
"s": [
0.0,
0.19,
0.81,
1.31,
1.56,
1.81,
1.99,
2.37,
2.62,
2.93,
3.24,
3.74,
4.24,
4.55,
4.74,
5.87,
6.04,
6.39,
6.62,
6.85,
7.32,
7.61,
7.78
]
},
"Guide|So treat the sample we have as a stand-in for the population, and draw from it. This is the bootstrap.": {
"id": "evals-9-bootstrap/363f119596",
"d": 6.1,
"s": [
0.0,
0.22,
0.5,
0.67,
1.06,
1.23,
1.45,
1.62,
1.78,
2.23,
2.45,
2.62,
3.51,
3.73,
3.96,
4.24,
4.78,
5.04,
5.24,
5.44
]
},
"Guide|Five questions: three right, two wrong. The mean is 0.6.": {
"id": "evals-9-bootstrap/6f64703002",
"d": 4.48,
"s": [
0.0,
0.31,
1.17,
1.41,
1.96,
2.15,
2.77,
2.95,
3.19,
3.36
]
},
"Guide|Draw five of them at random, and put each one back before the next draw. Some questions appear twice, and some not at all.": {
"id": "evals-9-bootstrap/e7e5de872e",
"d": 7.08,
"s": [
0.0,
0.22,
0.5,
0.67,
0.89,
1.06,
1.67,
1.9,
2.12,
2.34,
2.57,
2.79,
3.12,
3.29,
3.63,
4.22,
4.46,
5.06,
5.36,
5.95,
6.19,
6.43,
6.67,
6.84
]
},
"Guide|The mean of this resample is 0.8. The next one gives 0.2, and the one after that 0.6.": {
"id": "evals-9-bootstrap/d9a8b053a0",
"d": 7.32,
"s": [
0.0,
0.18,
0.41,
0.59,
0.83,
1.36,
1.54,
2.92,
3.09,
3.44,
3.66,
3.95,
5.09,
5.32,
5.49,
5.72,
6.0,
6.23
]
},
"Asker|What happens if you put none of them back?": {
"id": "evals-9-bootstrap/526eb243f7",
"d": 2.35,
"s": [
0.0,
0.25,
0.7,
0.89,
1.08,
1.33,
1.59,
1.78,
2.03
]
},
"Guide|Then every resample is the original data, and nothing varies.": {
"id": "evals-9-bootstrap/8d8f788dd4",
"d": 3.78,
"s": [
0.0,
0.25,
0.56,
1.11,
1.3,
1.49,
2.1,
2.72,
2.97,
3.34
]
},
"Guide|Repeat it a few thousand times, and collect the means.": {
"id": "evals-9-bootstrap/45596acb48",
"d": 3.05,
"s": [
0.0,
0.34,
0.51,
0.68,
0.9,
1.36,
1.92,
2.15,
2.54,
2.71
]
},
"Guide|Keep the middle 95% of them. That is the 95% interval.": {
"id": "evals-9-bootstrap/b73b2606c7",
"d": 4.74,
"s": [
0.0,
0.22,
0.38,
0.71,
1.74,
1.9,
2.5,
2.73,
2.91,
3.09,
4.21
]
},
"Guide|To see the steps and the numbers of the small case, press Show the math.": {
"id": "evals-9-bootstrap/972d0228e1",
"d": 3.71,
"s": [
0.0,
0.17,
0.34,
0.51,
0.84,
1.07,
1.24,
1.63,
1.8,
1.97,
2.25,
2.76,
3.04,
3.26,
3.43
]
},
"Guide|It works for a median, a ratio, or a difference between two systems: anything you can compute from the data.": {
"id": "evals-9-bootstrap/abf69a1c6f",
"d": 6.68,
"s": [
0.0,
0.18,
0.47,
0.7,
0.88,
1.52,
1.7,
2.4,
2.58,
2.75,
3.22,
3.63,
3.81,
4.51,
4.92,
5.1,
5.33,
5.8,
6.09,
6.27
]
},
"Guide|It is unreliable for extremes, such as a maximum.": {
"id": "evals-9-bootstrap/19dd3464ef",
"d": 3.31,
"s": [
0.0,
0.18,
0.35,
1.06,
1.3,
2.07,
2.36,
2.54,
2.72
]
},
"Guide|And if several questions are about the same document, draw whole documents and not single questions. Otherwise the interval is too narrow.": {
"id": "evals-9-bootstrap/a65caa093e",
"d": 8.36,
"s": [
0.0,
0.23,
0.41,
0.82,
1.41,
1.59,
1.94,
2.11,
2.41,
3.23,
3.46,
3.76,
4.4,
4.64,
4.87,
5.28,
6.25,
6.78,
6.98,
7.5,
7.7,
7.9
]
},
"Asker|Where do the resamples come from?": {
"id": "evals-9-bootstrap/537bffa9c4",
"d": 2.15,
"s": [
0.0,
0.29,
0.5,
0.72,
1.44,
1.72
]
},
"Guide|From the sample itself, drawn with replacement. It is a stand-in for the population.": {
"id": "evals-9-bootstrap/522eec14c6",
"d": 5.03,
"s": [
0.0,
0.28,
0.45,
0.84,
1.46,
1.74,
1.96,
3.01,
3.17,
3.34,
3.5,
3.94,
4.16,
4.32
]
},
"Guide|Two models answered the same questions. How do you compare them?": {
"id": "evals-9-bootstrap/c7429ac461",
"d": 3.88,
"s": [
0.0,
0.2,
0.65,
1.04,
1.24,
1.57,
2.6,
2.84,
3.01,
3.18,
3.59
]
},
"Guide|The math of this story is under Show the math.": {
"id": "evals-9-bootstrap/3a03a95513",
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
