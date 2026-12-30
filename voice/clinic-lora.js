window.VOICE=Object.assign(window.VOICE||{},{
"Guide|The training loss will not fall far enough.": {
"id": "clinic-lora/426a75ce63",
"d": 2.28,
"s": [
0.0,
0.19,
0.68,
0.93,
1.17,
1.42,
1.67,
1.91
]
},
"Asker|What do you check first?": {
"id": "clinic-lora/ec216f48ed",
"d": 1.6,
"s": [
0.0,
0.3,
0.53,
0.76,
1.14
]
},
"Guide|The likely cause: the rank is too low for the change the task needs, or too few matrices are adapted.": {
"id": "clinic-lora/432a2f7173",
"d": 6.42,
"s": [
0.0,
0.19,
0.64,
1.16,
1.35,
1.67,
1.86,
2.05,
2.31,
2.57,
2.76,
3.27,
3.47,
3.79,
4.37,
4.56,
4.75,
5.01,
5.65,
5.84
]
},
"Guide|The fix: adapt every matrix before raising the rank. Then raise the rank.": {
"id": "clinic-lora/6cb734a7ac",
"d": 4.69,
"s": [
0.0,
0.18,
0.71,
1.07,
1.36,
1.9,
2.25,
2.67,
2.84,
3.52,
3.78,
4.11,
4.3
]
},
"Guide|The loss jumps or diverges at the start.": {
"id": "clinic-lora/9383868c07",
"d": 2.6,
"s": [
0.0,
0.2,
0.46,
0.91,
1.11,
1.76,
1.95,
2.15
]
},
"Guide|The likely cause: the learning rate was chosen first, and then the scale of the adapter was raised. The two multiply.": {
"id": "clinic-lora/475965f3f2",
"d": 7.25,
"s": [
0.0,
0.18,
0.61,
1.09,
1.28,
1.64,
1.95,
2.19,
2.68,
3.22,
3.47,
3.71,
3.89,
4.26,
4.44,
4.62,
5.05,
5.29,
6.04,
6.25,
6.47
]
},
"Guide|The fix: lower the learning rate by the factor that the scale went up.": {
"id": "clinic-lora/f66386358d",
"d": 3.82,
"s": [
0.0,
0.17,
0.69,
0.98,
1.16,
1.5,
1.79,
2.03,
2.2,
2.55,
2.78,
2.95,
3.3,
3.59
]
},
"Guide|The adapted model gives exactly the base model's answers.": {
"id": "clinic-lora/7f8490bf26",
"d": 3.52,
"s": [
0.0,
0.2,
0.73,
1.13,
1.46,
2.06,
2.26,
2.59,
3.06
]
},
"Guide|The likely cause: the thin matrix of zeros is still zero.": {
"id": "clinic-lora/f166787fe9",
"d": 3.65,
"s": [
0.0,
0.18,
0.6,
1.08,
1.26,
1.5,
2.03,
2.21,
2.69,
2.87,
3.17
]
},
"Guide|The optimizer was not given the adapter's parameters, or they were left frozen.": {
"id": "clinic-lora/78eb2f36b8",
"d": 4.59,
"s": [
0.0,
0.18,
0.78,
1.03,
1.27,
1.63,
1.81,
2.29,
3.14,
3.32,
3.56,
3.74,
4.04
]
},
"Guide|The check: print the number of trainable parameters before training. It should be the adapter's count, not zero, and not the whole model.": {
"id": "clinic-lora/646a1acf54",
"d": 7.64,
"s": [
0.0,
0.16,
0.65,
0.97,
1.14,
1.46,
1.62,
2.17,
2.71,
3.03,
3.84,
4.01,
4.23,
4.39,
4.56,
5.0,
5.55,
5.77,
6.37,
6.59,
6.81,
6.98,
7.25
]
},
"Guide|The merged model is worse than the unmerged one.": {
"id": "clinic-lora/a7403a908c",
"d": 2.82,
"s": [
0.0,
0.2,
0.6,
1.01,
1.21,
1.48,
1.74,
1.94,
2.48
]
},
"Guide|The likely cause: it was merged into a quantised base, or the merge was done at low precision. The small change was rounded away.": {
"id": "clinic-lora/de6e989138",
"d": 8.3,
"s": [
0.0,
0.19,
0.63,
1.13,
1.32,
1.57,
1.95,
2.26,
2.45,
3.08,
3.65,
3.83,
4.02,
4.34,
4.59,
4.84,
5.03,
5.28,
6.23,
6.41,
6.72,
7.2,
7.45,
7.93
]
},
"Guide|The fix: merge into full-precision weights, then quantise.": {
"id": "clinic-lora/bac4d85dd4",
"d": 3.31,
"s": [
0.0,
0.17,
0.68,
0.97,
1.25,
1.94,
2.51,
2.74
]
},
"Guide|An adapter gives nonsense.": {
"id": "clinic-lora/d0da4af2bb",
"d": 1.58,
"s": [
0.0,
0.2,
0.66,
0.99
]
},
"Guide|The likely cause: it is being applied to a different base model from the one it was trained on.": {
"id": "clinic-lora/97cefb9135",
"d": 5.31,
"s": [
0.0,
0.18,
0.58,
1.05,
1.23,
1.4,
1.69,
2.1,
2.28,
2.45,
2.92,
3.21,
3.56,
3.85,
4.03,
4.26,
4.44,
4.67,
5.08
]
},
"Guide|An adapter is a correction to one specific set of weights.": {
"id": "clinic-lora/112c5e4130",
"d": 3.37,
"s": [
0.0,
0.18,
0.61,
0.8,
0.98,
1.53,
1.72,
1.96,
2.51,
2.76,
2.94
]
},
"Guide|The fix: keep the base model's name with the adapter file.": {
"id": "clinic-lora/02a57b87e3",
"d": 3.26,
"s": [
0.0,
0.17,
0.7,
0.93,
1.11,
1.4,
1.81,
2.1,
2.33,
2.51,
2.91
]
},
"Guide|New special tokens are never learned.": {
"id": "clinic-lora/da411ca3e9",
"d": 2.13,
"s": [
0.0,
0.2,
0.67,
1.2,
1.4,
1.73
]
},
"Guide|The likely cause: the embedding table is frozen, so the new rows never move.": {
"id": "clinic-lora/a8ac374979",
"d": 4.74,
"s": [
0.0,
0.19,
0.62,
1.12,
1.31,
1.81,
2.24,
2.43,
3.18,
3.43,
3.61,
3.8,
4.11,
4.42
]
},
"Guide|The fix: mark the embedding table, or its new rows, trainable.": {
"id": "clinic-lora/e4d2cacb2e",
"d": 3.78,
"s": [
0.0,
0.16,
0.66,
0.93,
1.09,
1.53,
2.13,
2.3,
2.52,
2.68,
3.17
]
}
});
