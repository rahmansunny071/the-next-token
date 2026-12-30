window.VOICE=Object.assign(window.VOICE||{},{
"Guide|The student repeats the teacher's mistakes.": {
"id": "clinic-student/08bcaa5d9d",
"d": 2.37,
"s": [
0.0,
0.19,
0.69,
1.12,
1.31,
1.74
]
},
"Asker|What do you check first?": {
"id": "clinic-student/ec216f48ed",
"d": 1.6,
"s": [
0.0,
0.3,
0.53,
0.76,
1.14
]
},
"Guide|The likely cause: it was trained to. Distillation copies errors as faithfully as it copies skill.": {
"id": "clinic-student/771f3d79b0",
"d": 6.06,
"s": [
0.0,
0.18,
0.6,
1.09,
1.27,
1.51,
1.93,
2.5,
3.3,
3.71,
4.04,
4.24,
4.85,
5.05,
5.25,
5.66
]
},
"Guide|The fix: keep the true label in the loss, or filter the teacher's outputs with a check.": {
"id": "clinic-student/51fcfbe788",
"d": 5.06,
"s": [
0.0,
0.18,
0.72,
0.96,
1.14,
1.38,
1.81,
1.99,
2.17,
2.65,
2.83,
3.19,
3.37,
3.79,
4.27,
4.51,
4.69
]
},
"Guide|The student is confidently wrong.": {
"id": "clinic-student/4276ab0edd",
"d": 1.9,
"s": [
0.0,
0.18,
0.67,
0.86,
1.59
]
},
"Guide|The likely cause: it copied the teacher's confidence, including where the teacher was wrong.": {
"id": "clinic-student/88a1a7a307",
"d": 5.14,
"s": [
0.0,
0.19,
0.63,
1.13,
1.32,
1.69,
1.88,
2.32,
3.2,
3.76,
4.01,
4.2,
4.58,
4.83
]
},
"Guide|The check: measure, on real data, whether its confidence matches how often it is right.": {
"id": "clinic-student/75b5a3bbbe",
"d": 5.33,
"s": [
0.0,
0.19,
0.74,
1.3,
1.49,
1.8,
2.42,
2.73,
2.98,
3.6,
4.03,
4.28,
4.59,
4.78,
4.96
]
},
"Guide|Every reply opens the same way, and has the same shape.": {
"id": "clinic-student/28a1560ebd",
"d": 3.31,
"s": [
0.0,
0.29,
0.7,
1.1,
1.28,
1.57,
2.03,
2.26,
2.49,
2.67,
2.96
]
},
"Guide|The likely cause: a generator has habits, and the student learns them more uniformly than the teacher had them.": {
"id": "clinic-student/10f0f5c936",
"d": 6.63,
"s": [
0.0,
0.18,
0.61,
1.11,
1.29,
1.97,
2.21,
2.89,
3.13,
3.32,
3.81,
4.12,
4.36,
4.61,
5.28,
5.53,
5.71,
6.08,
6.33
]
},
"Guide|The fix: cap repeated phrasings, and vary the prompts that produce the data.": {
"id": "clinic-student/58adde3241",
"d": 4.67,
"s": [
0.0,
0.18,
0.72,
0.96,
1.44,
2.22,
2.46,
2.76,
2.93,
3.41,
3.65,
4.07,
4.25
]
},
"Guide|Scores are good on synthetic test data, and poor on real users.": {
"id": "clinic-student/d10b0c034a",
"d": 4.03,
"s": [
0.0,
0.38,
0.58,
0.83,
1.02,
1.6,
1.92,
2.56,
2.82,
3.07,
3.26,
3.58
]
},
"Guide|The likely cause: the test data came from the same generator, and shares its habits.": {
"id": "clinic-student/662aa0440f",
"d": 5.08,
"s": [
0.0,
0.18,
0.59,
1.06,
1.24,
1.54,
1.89,
2.18,
2.48,
2.66,
2.95,
3.84,
4.07,
4.37,
4.61
]
},
"Guide|The fix: hold out real data for measuring.": {
"id": "clinic-student/c15d3dc684",
"d": 2.58,
"s": [
0.0,
0.17,
0.67,
1.01,
1.23,
1.52,
1.85,
2.08
]
},
"Guide|Quality falls with each generation of models trained on the last one's outputs.": {
"id": "clinic-student/274a74e4fe",
"d": 4.61,
"s": [
0.0,
0.49,
0.8,
1.04,
1.29,
2.03,
2.21,
2.64,
3.07,
3.26,
3.44,
3.75,
4.06
]
},
"Guide|The likely cause: each round loses some of the rare cases, and they never come back.": {
"id": "clinic-student/3fd3355a06",
"d": 5.08,
"s": [
0.0,
0.19,
0.63,
1.13,
1.38,
1.76,
2.13,
2.38,
2.57,
2.76,
3.01,
3.7,
3.95,
4.2,
4.51,
4.76
]
},
"Guide|The fix: keep real data in the mix at every round.": {
"id": "clinic-student/27edcf6bc3",
"d": 2.99,
"s": [
0.0,
0.17,
0.68,
0.9,
1.18,
1.52,
1.69,
1.86,
2.14,
2.31,
2.59
]
},
"Guide|The soft-label loss barely moves.": {
"id": "clinic-student/ad58e7f27f",
"d": 2.05,
"s": [
0.0,
0.2,
0.96,
1.23,
1.64
]
},
"Guide|The likely cause: the temperature is 1 and the teacher is confident, so the targets are nearly hard labels.": {
"id": "clinic-student/6e7ad8d553",
"d": 6.59,
"s": [
0.0,
0.19,
0.62,
1.12,
1.31,
1.93,
2.11,
2.36,
2.61,
2.8,
3.17,
3.36,
4.23,
4.48,
4.66,
5.16,
5.35,
5.72,
6.03
]
},
"Guide|The fix: raise the temperature to between 2 and 4, and check that the loss is scaled up to match.": {
"id": "clinic-student/171f6f5f14",
"d": 5.93,
"s": [
0.0,
0.18,
0.73,
1.04,
1.22,
1.83,
2.02,
2.45,
2.63,
2.87,
3.36,
3.61,
3.91,
4.16,
4.34,
4.59,
4.77,
5.2,
5.38,
5.56
]
}
});
