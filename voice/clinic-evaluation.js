window.VOICE=Object.assign(window.VOICE||{},{
"Guide|A benchmark's scores are bunched near the top.": {
"id": "clinic-evaluation/33993b7078",
"d": 2.35,
"s": [
0.0,
0.17,
0.78,
1.12,
1.29,
1.68,
1.9,
2.07
]
},
"Asker|What do you check first?": {
"id": "clinic-evaluation/ec216f48ed",
"d": 1.6,
"s": [
0.0,
0.3,
0.53,
0.76,
1.14
]
},
"Guide|The likely cause: saturation. Three causes look alike. The models really got better, the labels are noisy, or the test leaked.": {
"id": "clinic-evaluation/d179d981bd",
"d": 8.43,
"s": [
0.0,
0.21,
0.7,
1.25,
2.47,
2.76,
3.2,
3.48,
4.31,
4.49,
4.9,
5.25,
5.49,
6.02,
6.19,
6.66,
6.84,
7.43,
7.6,
7.78,
8.07
]
},
"Guide|The check: do the gains carry over to new tasks? If scores rise here and nowhere else, there is a leak.": {
"id": "clinic-evaluation/81f4aa8af3",
"d": 5.82,
"s": [
0.0,
0.17,
0.69,
0.86,
1.03,
1.37,
1.66,
1.94,
2.12,
2.29,
3.01,
3.17,
3.5,
3.77,
3.98,
4.2,
4.58,
5.01,
5.23,
5.39,
5.55
]
},
"Guide|An agent scores far better than expected on a benchmark.": {
"id": "clinic-evaluation/f048e5666d",
"d": 3.37,
"s": [
0.0,
0.18,
0.65,
1.01,
1.24,
1.54,
1.77,
2.37,
2.54,
2.72
]
},
"Guide|The likely cause: contamination at inference time. It fetched the answers while being evaluated, from the public repository or from the test file itself.": {
"id": "clinic-evaluation/7ab7e11cec",
"d": 9.92,
"s": [
0.0,
0.19,
0.63,
1.14,
2.02,
2.21,
2.78,
3.48,
3.67,
4.06,
4.26,
4.65,
4.97,
5.3,
6.34,
6.67,
6.86,
7.32,
8.03,
8.23,
8.55,
8.75,
9.07,
9.4
]
},
"Guide|The fix: cut network access during scoring, and keep the tests out of the agent's file system.": {
"id": "clinic-evaluation/086619e5a0",
"d": 5.7,
"s": [
0.0,
0.18,
0.71,
0.95,
1.36,
1.72,
2.14,
2.79,
3.03,
3.26,
3.44,
3.8,
4.03,
4.21,
4.39,
4.92,
5.22
]
},
"Guide|The best of 30 prompts scores well on the held-out set, and worse in use.": {
"id": "clinic-evaluation/7fd7e98fdb",
"d": 4.22,
"s": [
0.0,
0.18,
0.47,
0.65,
0.94,
1.41,
1.76,
1.99,
2.17,
2.35,
2.82,
3.29,
3.52,
3.75,
3.93
]
},
"Guide|The likely cause: the set was used to choose, so it is no longer held out. The winner suits those particular questions.": {
"id": "clinic-evaluation/75f588e02e",
"d": 7.06,
"s": [
0.0,
0.18,
0.58,
1.05,
1.23,
1.46,
1.69,
1.99,
2.16,
2.69,
2.92,
3.09,
3.27,
3.5,
3.85,
4.15,
4.76,
4.93,
5.23,
5.53,
5.82,
6.41
]
},
"Guide|The fix: keep a set that is never looked at until the end.": {
"id": "clinic-evaluation/55f23fcc39",
"d": 3.14,
"s": [
0.0,
0.17,
0.66,
0.88,
1.05,
1.27,
1.49,
1.65,
1.93,
2.2,
2.37,
2.7,
2.86
]
},
"Guide|A model judge prefers whichever answer is shown first.": {
"id": "clinic-evaluation/0a905bfc67",
"d": 3.37,
"s": [
0.0,
0.21,
0.62,
1.03,
1.51,
2.06,
2.41,
2.61,
2.96
]
},
"Guide|The likely cause: position bias.": {
"id": "clinic-evaluation/34fc477143",
"d": 2.22,
"s": [
0.0,
0.2,
0.67,
1.21,
1.75
]
},
"Guide|The fix: run each pair in both orders, and keep the verdicts that agree.": {
"id": "clinic-evaluation/49d7a7bb9d",
"d": 4.29,
"s": [
0.0,
0.18,
0.72,
0.97,
1.21,
1.45,
1.63,
1.93,
2.54,
2.78,
3.02,
3.2,
3.68,
3.93
]
},
"Guide|A model judge prefers longer answers, or answers in its own style.": {
"id": "clinic-evaluation/d0ea978477",
"d": 4.29,
"s": [
0.0,
0.2,
0.59,
0.99,
1.45,
1.85,
2.51,
2.7,
3.1,
3.3,
3.56,
3.83
]
},
"Guide|The likely cause: length bias and self-preference.": {
"id": "clinic-evaluation/32e45db6d8",
"d": 3.07,
"s": [
0.0,
0.2,
0.65,
1.18,
1.5,
1.9,
2.16
]
},
"Guide|The check: do the verdicts track the length of the answers?": {
"id": "clinic-evaluation/3ec070956c",
"d": 2.84,
"s": [
0.0,
0.16,
0.65,
0.82,
0.98,
1.42,
1.69,
1.86,
2.13,
2.29,
2.46
]
},
"Guide|The fix: use a judge from a different model family.": {
"id": "clinic-evaluation/9dea9eb85a",
"d": 2.92,
"s": [
0.0,
0.16,
0.64,
0.85,
1.01,
1.33,
1.59,
1.75,
2.18,
2.5
]
},
"Guide|Scores moved overnight, and nothing in the system changed.": {
"id": "clinic-evaluation/cd2ada16a1",
"d": 3.22,
"s": [
0.0,
0.34,
0.62,
1.36,
1.58,
1.92,
2.09,
2.26,
2.66
]
},
"Guide|The likely cause: drift. The judge's provider updated the model.": {
"id": "clinic-evaluation/1d814f4218",
"d": 4.39,
"s": [
0.0,
0.2,
0.68,
1.23,
2.03,
2.21,
2.69,
3.24,
3.79,
3.97
]
},
"Guide|The fix: pin the judge's version, and validate it again after any change to it.": {
"id": "clinic-evaluation/30a8298a49",
"d": 4.84,
"s": [
0.0,
0.18,
0.71,
0.94,
1.12,
1.59,
2.19,
2.42,
2.95,
3.13,
3.43,
3.72,
3.96,
4.43,
4.61
]
},
"Guide|The judge's pass rate does not match what people find, however many items are scored.": {
"id": "clinic-evaluation/2115d6e72a",
"d": 5.21,
"s": [
0.0,
0.19,
0.7,
0.95,
1.27,
1.52,
1.78,
2.09,
2.35,
2.73,
3.36,
3.81,
4.13,
4.57,
4.76
]
},
"Guide|The likely cause: the judge's own error rates bias the figure. More items shrink noise, and not bias.": {
"id": "clinic-evaluation/869b7f7d18",
"d": 6.51,
"s": [
0.0,
0.19,
0.64,
1.15,
1.34,
1.86,
2.11,
2.37,
2.75,
3.14,
3.33,
4.1,
4.33,
4.74,
5.1,
5.62,
5.86,
6.1
]
},
"Guide|The check: measure how often the judge passes good answers and bad answers, on a set people have labelled.": {
"id": "clinic-evaluation/c0c50d2c3b",
"d": 6.4,
"s": [
0.0,
0.2,
0.78,
1.11,
1.37,
1.7,
1.89,
2.29,
2.68,
2.94,
3.33,
3.59,
3.85,
4.51,
4.7,
4.9,
5.16,
5.55,
5.81
]
},
"Guide|The fix: correct the pass rate with those two rates.": {
"id": "clinic-evaluation/f036ac18ae",
"d": 2.84,
"s": [
0.0,
0.17,
0.68,
1.08,
1.25,
1.48,
1.76,
1.99,
2.27,
2.44
]
},
"Guide|The trained model improves on the judge's score, and not for people.": {
"id": "clinic-evaluation/edf4227ae9",
"d": 3.8,
"s": [
0.0,
0.17,
0.58,
0.92,
1.38,
1.55,
1.73,
2.19,
2.7,
2.93,
3.16,
3.39
]
},
"Guide|The likely cause: the model learned what the judge likes.": {
"id": "clinic-evaluation/34f40a13e4",
"d": 3.29,
"s": [
0.0,
0.19,
0.63,
1.14,
1.33,
1.71,
2.02,
2.27,
2.46,
2.84
]
},
"Guide|The fix: keep a set that people have labelled and that is never used for training, and measure on it.": {
"id": "clinic-evaluation/e6231673fc",
"d": 5.67,
"s": [
0.0,
0.17,
0.69,
0.93,
1.1,
1.33,
1.56,
1.91,
2.14,
2.61,
2.84,
3.07,
3.24,
3.53,
3.82,
4.05,
4.75,
4.98,
5.27,
5.44
]
},
"Guide|The error bars of two models overlap, so it looks as if there is no difference.": {
"id": "clinic-evaluation/5bb8b5dd3f",
"d": 4.59,
"s": [
0.0,
0.18,
0.43,
0.73,
0.92,
1.1,
1.53,
2.26,
2.51,
2.69,
3.0,
3.18,
3.36,
3.61,
3.79,
4.04
]
},
"Guide|The likely cause: the comparison was not paired. Both models answered the same questions, and the shared difficulty was counted as noise in both.": {
"id": "clinic-evaluation/8d625df83c",
"d": 9.0,
"s": [
0.0,
0.19,
0.64,
1.14,
1.33,
2.03,
2.29,
2.54,
3.24,
3.56,
4.0,
4.38,
4.57,
4.89,
5.77,
6.03,
6.22,
6.53,
7.17,
7.42,
7.93,
8.12,
8.43,
8.62
]
},
"Guide|The fix: take the difference question by question, and study those differences.": {
"id": "clinic-evaluation/afb57b3b5e",
"d": 4.52,
"s": [
0.0,
0.17,
0.68,
0.96,
1.13,
1.58,
2.09,
2.32,
3.05,
3.28,
3.62,
3.9
]
},
"Guide|Monitoring raises alarms every night, with nothing wrong.": {
"id": "clinic-evaluation/2670e6681f",
"d": 3.41,
"s": [
0.0,
0.64,
1.09,
1.55,
1.87,
2.45,
2.7,
3.09
]
},
"Guide|The likely cause: many comparisons. Sixty tests at a 5% level give three false alarms a night.": {
"id": "clinic-evaluation/032b94b76a",
"d": 6.89,
"s": [
0.0,
0.2,
0.66,
1.18,
1.51,
2.69,
3.13,
3.52,
3.71,
3.9,
4.66,
5.04,
5.3,
5.55,
5.87,
6.32,
6.51
]
},
"Guide|The fix: correct for the number of tests.": {
"id": "clinic-evaluation/249f5f8746",
"d": 2.22,
"s": [
0.0,
0.16,
0.63,
1.0,
1.21,
1.37,
1.69,
1.85
]
},
"Guide|Temperature scaling fixed the average confidence, and one kind of input is still badly off.": {
"id": "clinic-evaluation/3fb230c339",
"d": 5.4,
"s": [
0.0,
0.61,
1.09,
1.46,
1.64,
2.06,
2.91,
3.15,
3.4,
3.76,
3.94,
4.31,
4.49,
4.79,
5.15
]
},
"Guide|The likely cause: one number applies the same correction everywhere. It cannot help a model that is overconfident on one kind of input and underconfident on another.": {
"id": "clinic-evaluation/4ca9ad737e",
"d": 10.24,
"s": [
0.0,
0.2,
0.66,
1.2,
1.46,
1.86,
2.33,
2.53,
2.86,
3.46,
4.37,
4.56,
4.94,
5.25,
5.43,
5.81,
6.06,
6.25,
7.12,
7.31,
7.56,
7.93,
8.12,
8.49,
8.74,
9.62,
9.8
]
}
});
