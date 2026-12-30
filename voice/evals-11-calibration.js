window.VOICE=Object.assign(window.VOICE||{},{
"Guide|On 100 days a forecaster says: 80% chance of rain.": {
"id": "evals-11-calibration/79bb2fbe87",
"d": 4.05,
"s": [
0.0,
0.18,
0.86,
1.17,
1.35,
1.9,
2.4,
3.13,
3.5,
3.68
]
},
"Guide|If it rained on 80 of them, the forecaster is calibrated at that level.": {
"id": "evals-11-calibration/9b6d71a3a5",
"d": 4.18,
"s": [
0.0,
0.17,
0.35,
0.7,
0.87,
1.16,
1.34,
1.8,
1.97,
2.5,
2.67,
3.37,
3.54,
3.77
]
},
"Guide|If it rained on only 55 of them, the forecaster is overconfident.": {
"id": "evals-11-calibration/f3a7d9a5e7",
"d": 4.46,
"s": [
0.0,
0.18,
0.37,
0.73,
0.92,
1.28,
1.95,
2.14,
2.63,
2.81,
3.36,
3.54
]
},
"Guide|For a language model on a multiple-choice question, the confidence is the probability of the answer token it chose.": {
"id": "evals-11-calibration/9985c8df04",
"d": 6.93,
"s": [
0.0,
0.24,
0.43,
0.97,
1.34,
1.52,
1.7,
2.55,
3.35,
3.53,
4.14,
4.32,
4.5,
5.23,
5.41,
5.6,
5.9,
6.33,
6.51
]
},
"Guide|A calibrated model that says 80% is right 80% of the time, and likewise at every other level.": {
"id": "evals-11-calibration/23efc7a085",
"d": 7.0,
"s": [
0.0,
0.19,
0.97,
1.36,
1.62,
1.88,
2.66,
2.85,
3.17,
3.95,
4.15,
4.34,
4.92,
5.18,
5.77,
5.96,
6.28,
6.54
]
},
"Guide|The training loss keeps rewarding larger scores, even when the prediction is already right. Going from 0.99 to 0.999 still lowers it.": {
"id": "evals-11-calibration/2721326061",
"d": 10.24,
"s": [
0.0,
0.18,
0.68,
0.92,
1.23,
1.78,
2.21,
2.83,
3.13,
3.38,
3.56,
4.18,
4.36,
4.79,
5.48,
5.84,
6.14,
7.5,
7.68,
9.35,
9.65,
10.0
]
},
"Guide|So confidence grows over training, while accuracy stays put. The ranking is typically fine. Only the scale is wrong.": {
"id": "evals-11-calibration/3dd9701aa9",
"d": 7.45,
"s": [
0.0,
0.23,
0.81,
1.16,
1.45,
2.15,
2.44,
2.97,
3.31,
3.93,
4.12,
4.57,
4.76,
5.27,
5.97,
6.36,
6.55,
6.93,
7.13
]
},
"Guide|Take ten predictions. Four of them claim 0.65 on average, and two of those are right.": {
"id": "evals-11-calibration/0ea04545e8",
"d": 6.23,
"s": [
0.0,
0.34,
0.6,
1.73,
1.96,
2.13,
2.36,
2.71,
4.04,
4.21,
4.84,
5.08,
5.25,
5.42,
5.71,
5.88
]
},
"Guide|Six claim 0.95 on average, and four of those are right.": {
"id": "evals-11-calibration/c1f537198d",
"d": 4.25,
"s": [
0.0,
0.29,
0.64,
1.98,
2.15,
2.79,
3.02,
3.26,
3.43,
3.72,
3.9
]
},
"Guide|In this diagram a calibrated model lies on the diagonal. An overconfident one lies below it.": {
"id": "evals-11-calibration/789bc4a214",
"d": 6.51,
"s": [
0.0,
0.19,
0.44,
1.0,
1.19,
1.94,
2.31,
2.63,
2.81,
3.0,
4.01,
4.22,
5.19,
5.47,
5.81,
6.23
]
},
"Guide|Take the gap in each bin, and weight it by how many predictions fall in it. The average is the expected calibration error.": {
"id": "evals-11-calibration/638e6b35fd",
"d": 7.06,
"s": [
0.0,
0.27,
0.43,
0.64,
0.8,
1.02,
1.45,
1.66,
1.93,
2.09,
2.31,
2.52,
2.79,
3.38,
3.59,
3.75,
4.29,
4.48,
4.93,
5.13,
5.32,
5.96,
6.74
]
},
"Guide|Here it is 0.23. A well-calibrated model is below about 0.03.": {
"id": "evals-11-calibration/1e54c75dfb",
"d": 6.1,
"s": [
0.0,
0.23,
0.4,
0.56,
2.07,
2.26,
3.2,
3.58,
3.77,
4.15,
4.53
]
},
"Guide|To see how the average gap is computed, press Show the math.": {
"id": "evals-11-calibration/45ecdf06dd",
"d": 3.39,
"s": [
0.0,
0.18,
0.35,
0.58,
0.76,
1.17,
1.4,
1.58,
2.4,
2.69,
2.92,
3.1
]
},
"Guide|A model that always says 70%, and is right 70% of the time, is perfectly calibrated. And it tells you nothing about any single case.": {
"id": "evals-11-calibration/8a199af6f2",
"d": 9.37,
"s": [
0.0,
0.18,
0.53,
0.76,
1.17,
1.41,
2.52,
2.75,
2.93,
3.22,
4.1,
4.28,
4.45,
4.98,
5.15,
5.68,
6.76,
7.0,
7.18,
7.47,
7.65,
8.0,
8.36,
8.6,
9.01
]
},
"Guide|The Brier score also rewards confident predictions that are right. On average, a forecaster gets the best score only by reporting the true probabilities.": {
"id": "evals-11-calibration/9703eec2ba",
"d": 9.79,
"s": [
0.0,
0.2,
0.59,
0.92,
1.32,
1.85,
2.51,
3.24,
3.5,
3.7,
4.42,
4.61,
5.31,
5.5,
6.08,
6.4,
6.59,
6.91,
7.23,
7.62,
7.87,
8.45,
8.64,
8.9
]
},
"Guide|To see the Brier score as a formula, press Show the math.": {
"id": "evals-11-calibration/8cac80bd8c",
"d": 3.16,
"s": [
0.0,
0.17,
0.34,
0.51,
0.85,
1.13,
1.3,
1.47,
2.2,
2.48,
2.71,
2.88
]
},
"Asker|What is an overconfident model?": {
"id": "evals-11-calibration/2fede3fb4c",
"d": 2.33,
"s": [
0.0,
0.3,
0.53,
0.75,
1.8
]
},
"Guide|A model that is right less often than it claims.": {
"id": "evals-11-calibration/08a9e6bbc6",
"d": 2.56,
"s": [
0.0,
0.17,
0.51,
0.74,
0.91,
1.19,
1.42,
1.71,
1.93,
2.1
]
},
"Guide|Can confidence be repaired after training?": {
"id": "evals-11-calibration/beab4a9755",
"d": 2.37,
"s": [
0.0,
0.25,
0.87,
1.06,
1.5,
1.81
]
},
"Guide|The math of this story is under Show the math.": {
"id": "evals-11-calibration/3a03a95513",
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
