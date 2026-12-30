window.VOICE=Object.assign(window.VOICE||{},{
"Guide|The model never stops, or runs on into a new question.": {
"id": "clinic-tuning/17103a2c90",
"d": 3.35,
"s": [
0.0,
0.18,
0.54,
0.84,
1.44,
1.61,
1.91,
2.09,
2.39,
2.57,
2.75
]
},
"Asker|What do you check first?": {
"id": "clinic-tuning/ec216f48ed",
"d": 1.6,
"s": [
0.0,
0.3,
0.53,
0.76,
1.14
]
},
"Guide|The likely cause: the end marker was not a target, or rows were cut off before it.": {
"id": "clinic-tuning/007399849a",
"d": 4.89,
"s": [
0.0,
0.18,
0.6,
1.09,
1.27,
1.51,
1.87,
2.11,
2.35,
2.53,
3.2,
3.38,
3.68,
3.86,
4.1,
4.28,
4.64
]
},
"Guide|The check: turn a few training rows back into text, and look for the end marker among the targets.": {
"id": "clinic-tuning/338a6f4c49",
"d": 5.67,
"s": [
0.0,
0.18,
0.7,
0.94,
1.11,
1.35,
1.81,
2.11,
2.34,
2.63,
3.22,
3.45,
3.69,
3.92,
4.1,
4.33,
4.68,
4.97,
5.15
]
},
"Guide|Answers are fine in the training code, and worse when served.": {
"id": "clinic-tuning/f93ec01be1",
"d": 3.37,
"s": [
0.0,
0.37,
0.55,
0.86,
1.04,
1.23,
1.72,
2.27,
2.51,
2.76,
3.0
]
},
"Guide|The likely cause: the serving template differs from the training template.": {
"id": "clinic-tuning/d94340a9a7",
"d": 3.95,
"s": [
0.0,
0.18,
0.6,
1.08,
1.26,
1.61,
2.09,
2.45,
2.75,
2.93,
3.41
]
},
"Guide|The check: render the same conversation both ways, and compare the token ids.": {
"id": "clinic-tuning/6fd640e497",
"d": 5.1,
"s": [
0.0,
0.19,
0.76,
1.15,
1.34,
1.66,
2.42,
2.74,
3.31,
3.57,
4.02,
4.21,
4.65
]
},
"Guide|The model writes the user's next turn.": {
"id": "clinic-tuning/25517e6ec1",
"d": 2.03,
"s": [
0.0,
0.17,
0.52,
0.87,
1.04,
1.39,
1.74
]
},
"Guide|The likely cause: the loss was not masked, so user tokens were targets.": {
"id": "clinic-tuning/08ce82e708",
"d": 4.48,
"s": [
0.0,
0.19,
0.62,
1.12,
1.31,
1.56,
1.8,
2.05,
2.68,
2.92,
3.24,
3.73,
3.92
]
},
"Guide|The fix: mask everything except the assistant's tokens.": {
"id": "clinic-tuning/3a5f055609",
"d": 3.22,
"s": [
0.0,
0.18,
0.72,
1.01,
1.49,
1.91,
2.09,
2.68
]
},
"Guide|The first answer is good, and a follow-up is answered as if it were a new conversation.": {
"id": "clinic-tuning/e7d326d268",
"d": 4.99,
"s": [
0.0,
0.19,
0.51,
0.82,
1.01,
1.52,
1.77,
1.96,
2.46,
2.65,
3.03,
3.22,
3.41,
3.6,
3.79,
3.98,
4.17
]
},
"Guide|The likely cause: the data is all single-turn, so nothing ever rewarded using an earlier turn.": {
"id": "clinic-tuning/69ebfdeed6",
"d": 5.97,
"s": [
0.0,
0.2,
0.67,
1.21,
1.41,
1.81,
2.01,
2.21,
3.15,
3.42,
3.83,
4.09,
4.7,
5.1,
5.3,
5.64
]
},
"Guide|The fix: add multi-turn conversations to the data.": {
"id": "clinic-tuning/3116e10f56",
"d": 3.22,
"s": [
0.0,
0.19,
0.76,
0.95,
1.58,
2.4,
2.59,
2.78
]
},
"Guide|Long conversations go wrong near the end.": {
"id": "clinic-tuning/b0d567368f",
"d": 2.3,
"s": [
0.0,
0.25,
1.06,
1.31,
1.56,
1.81,
1.99
]
},
"Guide|The likely cause: long rows were cut from the end, or dropped, so the model saw few late turns.": {
"id": "clinic-tuning/53bc5e649e",
"d": 5.78,
"s": [
0.0,
0.18,
0.62,
1.11,
1.35,
1.66,
1.85,
2.09,
2.4,
2.58,
3.08,
3.26,
3.87,
4.12,
4.31,
4.67,
4.86,
5.1,
5.41
]
},
"Guide|Every answer opens or closes the same way.": {
"id": "clinic-tuning/ab39495f9f",
"d": 2.71,
"s": [
0.0,
0.33,
0.66,
1.12,
1.32,
1.85,
2.05,
2.38
]
},
"Guide|The likely cause: one reply appears many times in the data. In the lab's real run, one reply was repeated 152 times.": {
"id": "clinic-tuning/7977fd0864",
"d": 8.81,
"s": [
0.0,
0.19,
0.63,
1.13,
1.38,
1.81,
2.19,
2.5,
2.88,
3.07,
3.25,
4.01,
4.21,
4.4,
4.72,
5.05,
5.57,
5.83,
6.28,
6.54,
7.06,
8.36
]
},
"Guide|The check: count the most frequent replies and openings in the dataset.": {
"id": "clinic-tuning/da1794e42f",
"d": 3.97,
"s": [
0.0,
0.16,
0.65,
0.98,
1.14,
1.47,
1.96,
2.39,
2.61,
3.1,
3.26,
3.42
]
},
"Guide|The fix: cap how often a reply or a phrasing may appear.": {
"id": "clinic-tuning/25b808a034",
"d": 3.5,
"s": [
0.0,
0.18,
0.71,
0.95,
1.19,
1.48,
1.66,
2.08,
2.25,
2.43,
2.91,
3.14
]
},
"Guide|The model is good at the new job, and worse at ordinary instructions.": {
"id": "clinic-tuning/be8613193a",
"d": 4.07,
"s": [
0.0,
0.18,
0.55,
0.73,
0.97,
1.16,
1.34,
1.52,
2.07,
2.31,
2.55,
2.74,
3.28
]
},
"Guide|The likely cause: a narrow dataset, with no general data mixed in. This is forgetting.": {
"id": "clinic-tuning/b08cfed400",
"d": 5.74,
"s": [
0.0,
0.18,
0.6,
1.07,
1.25,
1.61,
2.38,
2.62,
2.86,
3.4,
3.76,
4.11,
4.67,
4.94,
5.14
]
},
"Guide|The lab's real run lowered a general score from 82.3 to 79.5.": {
"id": "clinic-tuning/eb31f1f6e8",
"d": 5.74,
"s": [
0.0,
0.19,
0.5,
0.82,
1.07,
1.45,
1.64,
2.21,
2.52,
2.84,
3.97,
4.16
]
},
"Guide|The check: keep a general evaluation beside the task one.": {
"id": "clinic-tuning/de4618946f",
"d": 3.46,
"s": [
0.0,
0.17,
0.69,
0.92,
1.09,
1.61,
2.3,
2.71,
2.88,
3.17
]
},
"Guide|The fix: mix in general data, lower the learning rate, or train fewer passes.": {
"id": "clinic-tuning/ae5f08e817",
"d": 4.78,
"s": [
0.0,
0.17,
0.69,
0.98,
1.15,
1.67,
2.25,
2.53,
2.71,
3.05,
3.57,
3.74,
4.09,
4.38
]
},
"Guide|Training loss falls, and held-out loss rises.": {
"id": "clinic-tuning/515c345aad",
"d": 2.84,
"s": [
0.0,
0.5,
0.76,
1.32,
1.58,
2.08,
2.33
]
},
"Guide|The likely cause: too many passes over a small dataset.": {
"id": "clinic-tuning/f6856e0f44",
"d": 3.35,
"s": [
0.0,
0.18,
0.61,
1.1,
1.28,
1.58,
1.95,
2.25,
2.44,
2.74
]
},
"Guide|The fix: keep the checkpoint from the pass where held-out loss was lowest.": {
"id": "clinic-tuning/89a4b3c993",
"d": 4.16,
"s": [
0.0,
0.18,
0.72,
0.96,
1.15,
1.75,
2.05,
2.23,
2.47,
2.71,
3.2,
3.44,
3.68
]
}
});
