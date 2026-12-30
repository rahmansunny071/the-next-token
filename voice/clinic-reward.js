window.VOICE=Object.assign(window.VOICE||{},{
"Guide|The reward model scores longer responses higher, whatever they say.": {
"id": "clinic-reward/82a9cd2bd4",
"d": 3.95,
"s": [
0.0,
0.19,
0.63,
1.0,
1.38,
1.75,
2.38,
2.94,
3.38,
3.63
]
},
"Asker|What do you check first?": {
"id": "clinic-reward/ec216f48ed",
"d": 1.6,
"s": [
0.0,
0.3,
0.53,
0.76,
1.14
]
},
"Guide|The likely cause: in the comparisons, the longer answer usually won. And length is the easiest feature to learn.": {
"id": "clinic-reward/e4b1e1f084",
"d": 7.1,
"s": [
0.0,
0.19,
0.65,
1.17,
1.36,
1.56,
2.6,
2.79,
3.18,
3.51,
4.03,
4.67,
4.94,
5.28,
5.48,
5.69,
6.16,
6.56,
6.77
]
},
"Guide|The check: plot the score against the length of the response.": {
"id": "clinic-reward/3adecf6cab",
"d": 3.14,
"s": [
0.0,
0.17,
0.68,
0.97,
1.14,
1.43,
1.82,
2.0,
2.28,
2.45,
2.62
]
},
"Guide|The reward model's held-out accuracy is stuck near 60 percent.": {
"id": "clinic-reward/93efc29eaa",
"d": 4.05,
"s": [
0.0,
0.2,
0.66,
1.13,
1.66,
2.26,
2.46,
2.79,
3.06,
3.52
]
},
"Guide|The likely cause: the raters disagree too much, or the guidelines are unclear.": {
"id": "clinic-reward/1dfbdc6980",
"d": 4.71,
"s": [
0.0,
0.19,
0.63,
1.13,
1.32,
1.76,
2.26,
2.45,
3.02,
3.21,
3.39,
4.02,
4.21
]
},
"Guide|The fix: better labels. More training will not help.": {
"id": "clinic-reward/7845efbce1",
"d": 3.43,
"s": [
0.0,
0.18,
0.73,
1.03,
1.9,
2.13,
2.61,
2.84,
3.08
]
},
"Guide|The reward model gives wild scores on unusual responses.": {
"id": "clinic-reward/5a673f8ce8",
"d": 3.9,
"s": [
0.0,
0.21,
0.7,
1.12,
1.46,
1.88,
2.3,
2.51,
3.14
]
},
"Guide|The likely cause: it was fitted to responses like the SFT model's. Elsewhere, its output is an extrapolation.": {
"id": "clinic-reward/b5196205c3",
"d": 7.1,
"s": [
0.0,
0.19,
0.62,
1.12,
1.31,
1.56,
1.93,
2.12,
2.75,
3.06,
3.25,
3.68,
4.5,
5.15,
5.39,
5.8,
5.98,
6.16
]
},
"Guide|The fix: keep the policy close to the reference, so it stays where the reward model is reliable.": {
"id": "clinic-reward/49e172299c",
"d": 5.72,
"s": [
0.0,
0.18,
0.71,
0.94,
1.12,
1.53,
1.89,
2.06,
2.24,
2.95,
3.18,
3.36,
3.71,
3.95,
4.13,
4.54,
4.89,
5.07
]
},
"Guide|Reward rises, and the answers become long, flattering and full of caveats.": {
"id": "clinic-reward/82a0ef2899",
"d": 4.76,
"s": [
0.0,
0.45,
1.16,
1.41,
1.61,
1.99,
2.38,
2.89,
3.47,
3.73,
3.99,
4.18
]
},
"Guide|The likely cause: reward hacking. The policy found what the reward model scores highly, which is not what people want.": {
"id": "clinic-reward/c64810eef4",
"d": 7.3,
"s": [
0.0,
0.2,
0.65,
1.18,
1.63,
2.41,
2.59,
3.02,
3.39,
3.63,
3.82,
4.24,
4.61,
4.98,
5.59,
5.89,
6.07,
6.32,
6.56,
6.93
]
},
"Guide|The check: read samples. Compare with human ratings on a set never used for training.": {
"id": "clinic-reward/1ddd2bdce9",
"d": 5.59,
"s": [
0.0,
0.19,
0.77,
1.02,
1.92,
2.36,
2.6,
3.04,
3.54,
3.72,
3.91,
4.16,
4.47,
4.78,
5.03
]
},
"Guide|The fix: a stronger pull toward the reference, and a better reward model.": {
"id": "clinic-reward/5631a3a73f",
"d": 4.31,
"s": [
0.0,
0.17,
0.69,
0.86,
1.32,
1.55,
1.95,
2.13,
2.82,
3.05,
3.22,
3.5,
3.91
]
},
"Guide|The first DPO loss is not 0.693.": {
"id": "clinic-reward/53f1444885",
"d": 3.61,
"s": [
0.0,
0.2,
0.53,
1.0,
1.27,
1.47,
1.74
]
},
"Guide|The likely cause: the policy and the reference differ at the start, or the masks differ between the two.": {
"id": "clinic-reward/b4bc869d8a",
"d": 5.76,
"s": [
0.0,
0.18,
0.61,
1.09,
1.27,
1.7,
1.94,
2.12,
2.61,
2.91,
3.09,
3.27,
3.88,
4.06,
4.24,
4.61,
4.91,
5.34,
5.52
]
},
"Guide|The DPO loss barely moves.": {
"id": "clinic-reward/7eeaa2ba21",
"d": 1.86,
"s": [
0.0,
0.21,
0.71,
1.0,
1.43
]
},
"Guide|The likely cause: the pairs are too easy. The policy already ranks them correctly, so they carry almost no weight.": {
"id": "clinic-reward/5f2f2d83fa",
"d": 6.81,
"s": [
0.0,
0.2,
0.65,
1.17,
1.37,
1.69,
1.89,
2.08,
2.73,
2.9,
3.3,
3.71,
4.05,
4.28,
5.03,
5.26,
5.49,
5.77,
6.23,
6.46
]
},
"Guide|After DPO, the model favours short answers, or long ones.": {
"id": "clinic-reward/0048ac665d",
"d": 3.99,
"s": [
0.0,
0.33,
1.06,
1.26,
1.66,
2.13,
2.46,
3.12,
3.32,
3.59
]
},
"Guide|The likely cause: the chosen answers are systematically longer or shorter than the rejected ones. So DPO learns the length.": {
"id": "clinic-reward/7bd30884d7",
"d": 7.94,
"s": [
0.0,
0.2,
0.67,
1.2,
1.4,
1.93,
2.33,
2.53,
3.4,
3.8,
4.0,
4.4,
4.66,
4.86,
5.53,
6.25,
6.52,
6.99,
7.33,
7.53
]
},
"Guide|The check: compare the lengths of chosen and rejected answers in the data.": {
"id": "clinic-reward/f70712f3b1",
"d": 4.54,
"s": [
0.0,
0.19,
0.76,
1.2,
1.39,
1.77,
1.96,
2.46,
2.71,
3.34,
3.72,
3.91,
4.1
]
},
"Guide|The DPO loss goes toward zero, and quality falls.": {
"id": "clinic-reward/88d7c9dcdd",
"d": 3.37,
"s": [
0.0,
0.18,
0.61,
0.86,
1.16,
1.59,
2.27,
2.51,
3.0
]
},
"Guide|The likely cause: noisy labels. The loss can always be lowered by pushing the gap wider, even on pairs the raters got wrong.": {
"id": "clinic-reward/dfeff8e932",
"d": 7.96,
"s": [
0.0,
0.2,
0.66,
1.19,
1.58,
2.5,
2.69,
2.94,
3.19,
3.64,
3.83,
4.21,
4.46,
4.85,
5.04,
5.29,
5.93,
6.24,
6.43,
6.75,
6.94,
7.39,
7.64
]
},
"Guide|In GRPO, reward rises, and held-out accuracy does not.": {
"id": "clinic-reward/98fb6a80f8",
"d": 4.44,
"s": [
0.0,
0.2,
1.31,
1.76,
2.48,
2.74,
3.26,
3.85,
4.11
]
},
"Guide|The likely cause: the model found a flaw in the checker, or memorised the training problems.": {
"id": "clinic-reward/9000a2a85e",
"d": 5.38,
"s": [
0.0,
0.18,
0.6,
1.08,
1.25,
1.61,
1.97,
2.15,
2.39,
2.57,
2.75,
3.35,
3.52,
4.12,
4.3,
4.78
]
},
"Guide|The check: read the highest-reward answers by hand.": {
"id": "clinic-reward/64477ed8ca",
"d": 2.97,
"s": [
0.0,
0.19,
0.74,
0.99,
1.17,
1.98,
2.35,
2.59
]
},
"Guide|In GRPO, nearly every group is flat: all attempts get the same reward.": {
"id": "clinic-reward/9f54719c29",
"d": 5.16,
"s": [
0.0,
0.2,
1.31,
1.7,
2.03,
2.35,
2.55,
3.14,
3.33,
3.86,
4.12,
4.31,
4.64
]
},
"Guide|The likely cause: the problems are too hard or too easy, or the temperature is so low that all samples agree.": {
"id": "clinic-reward/bfdd3c3e4b",
"d": 6.91,
"s": [
0.0,
0.2,
0.67,
1.21,
1.41,
2.01,
2.21,
2.42,
2.75,
2.95,
3.15,
3.69,
3.89,
4.09,
4.76,
4.97,
5.23,
5.5,
5.77,
5.97,
6.51
]
},
"Guide|A flat group gives no signal.": {
"id": "clinic-reward/bca71703dd",
"d": 1.79,
"s": [
0.0,
0.18,
0.48,
0.78,
1.08,
1.31
]
},
"Guide|The fix: choose problems the model solves some of the time.": {
"id": "clinic-reward/6eb4647066",
"d": 3.26,
"s": [
0.0,
0.17,
0.69,
0.97,
1.49,
1.66,
2.0,
2.35,
2.58,
2.75,
2.92
]
},
"Guide|In GRPO, answers grow without limit.": {
"id": "clinic-reward/f1ac5867da",
"d": 3.01,
"s": [
0.0,
0.2,
1.34,
1.74,
2.07,
2.54
]
},
"Guide|The likely cause: the length bias of the loss, or nothing penalises length.": {
"id": "clinic-reward/0ed19f6bb1",
"d": 4.54,
"s": [
0.0,
0.19,
0.63,
1.14,
1.33,
1.64,
2.02,
2.21,
2.4,
2.9,
3.09,
3.47,
4.17
]
},
"Guide|After reinforcement learning, the model stops using the answer format.": {
"id": "clinic-reward/f197edbd08",
"d": 4.03,
"s": [
0.0,
0.31,
1.12,
1.74,
1.92,
2.3,
2.67,
3.04,
3.23,
3.54
]
},
"Guide|The likely cause: nothing in the reward requires it.": {
"id": "clinic-reward/85107c8a05",
"d": 3.11,
"s": [
0.0,
0.19,
0.62,
1.12,
1.5,
1.68,
1.87,
2.3,
2.87
]
},
"Guide|The format learned by copying erodes, unless the reward checks it, or the pull toward the reference holds it.": {
"id": "clinic-reward/19510d7e86",
"d": 6.42,
"s": [
0.0,
0.18,
0.61,
0.92,
1.16,
1.59,
2.26,
2.63,
2.81,
3.24,
3.61,
4.04,
4.22,
4.4,
4.65,
5.08,
5.26,
5.75,
6.18
]
}
});
