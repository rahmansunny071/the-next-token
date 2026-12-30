window.VOICE=Object.assign(window.VOICE||{},{
"Guide|The loss becomes \"not a number\" within the first steps, after swinging wildly.": {
"id": "clinic-loss/5ed7005290",
"d": 4.42,
"s": [
0.0,
0.18,
0.42,
0.84,
1.13,
1.31,
1.73,
2.09,
2.27,
2.57,
3.16,
3.46,
3.88
]
},
"Asker|What do you check first?": {
"id": "clinic-loss/ec216f48ed",
"d": 1.6,
"s": [
0.0,
0.3,
0.53,
0.76,
1.14
]
},
"Guide|The likely cause: the learning rate is too high. Each step lands on a steeper slope than the last.": {
"id": "clinic-loss/3013031b99",
"d": 5.63,
"s": [
0.0,
0.19,
0.63,
1.13,
1.31,
1.69,
2.0,
2.19,
2.38,
3.01,
3.24,
3.52,
3.86,
4.03,
4.21,
4.55,
4.89,
5.12,
5.29
]
},
"Guide|The check: print the gradient norm every step. A run of 1, then 3, then 12, then 50, and then failure, is the signature.": {
"id": "clinic-loss/1455d22333",
"d": 7.87,
"s": [
0.0,
0.16,
0.66,
0.99,
1.15,
1.7,
1.98,
2.25,
2.9,
3.06,
3.28,
3.44,
3.86,
4.08,
4.5,
4.72,
5.25,
5.47,
6.0,
6.22,
6.43,
7.02,
7.18,
7.34
]
},
"Guide|The fix: divide the learning rate by 3 to 10, and add gradient clipping at 1.0.": {
"id": "clinic-loss/9133385297",
"d": 5.72,
"s": [
0.0,
0.18,
0.71,
1.12,
1.3,
1.65,
1.95,
2.18,
2.42,
2.59,
3.06,
3.3,
3.48,
4.07,
4.48,
4.66
]
},
"Guide|The loss becomes \"not a number\" suddenly, after training was going well.": {
"id": "clinic-loss/86f4bf181a",
"d": 4.03,
"s": [
0.0,
0.18,
0.41,
0.82,
1.11,
1.29,
1.69,
2.4,
2.69,
3.16,
3.39,
3.74
]
},
"Guide|The likely cause: a number broke in the middle of the arithmetic.": {
"id": "clinic-loss/3563f5d83e",
"d": 3.61,
"s": [
0.0,
0.17,
0.58,
1.05,
1.22,
1.57,
1.92,
2.09,
2.27,
2.62,
2.79,
2.97
]
},
"Guide|It can be the log of a probability that rounded to zero, or a division by a spread of zero.": {
"id": "clinic-loss/69ce2a00e4",
"d": 5.5,
"s": [
0.0,
0.17,
0.39,
0.56,
0.72,
0.95,
1.11,
1.28,
1.95,
2.17,
2.61,
2.78,
3.39,
3.56,
3.72,
4.17,
4.39,
4.56,
4.89,
5.06
]
},
"Guide|Or it is an exponential of a large logit, or a mask of minus infinity meeting a zero.": {
"id": "clinic-loss/227e62ae88",
"d": 6.12,
"s": [
0.0,
0.2,
0.39,
0.59,
0.78,
1.56,
1.76,
1.95,
2.34,
3.06,
3.26,
3.45,
3.78,
3.97,
4.43,
5.02,
5.41,
5.6
]
},
"Guide|The check: look for bad values in the data first. Then find the first layer whose output contains the bad value.": {
"id": "clinic-loss/ba8d5fbb0b",
"d": 6.91,
"s": [
0.0,
0.18,
0.72,
0.96,
1.2,
1.44,
1.86,
2.04,
2.22,
2.58,
3.26,
3.52,
3.9,
4.1,
4.42,
4.74,
4.99,
5.44,
6.02,
6.21,
6.46
]
},
"Guide|The fix: compute the loss from the logits in one operation, and never a softmax followed by a log.": {
"id": "clinic-loss/1e92578fa7",
"d": 6.29,
"s": [
0.0,
0.18,
0.73,
1.21,
1.39,
1.63,
1.94,
2.12,
2.6,
2.78,
3.03,
3.87,
4.11,
4.42,
4.6,
5.14,
5.57,
5.81,
5.99
]
},
"Guide|A transformer diverges somewhere in the first 500 to 2,000 steps.": {
"id": "clinic-loss/8cb0d6fc3f",
"d": 4.84,
"s": [
0.0,
0.19,
0.9,
1.55,
2.0,
2.2,
2.39,
2.71,
3.49,
3.68,
4.39
]
},
"Guide|The likely cause: there is no warm-up. Adam's running averages are unreliable at the start, and full-size steps are taken on them.": {
"id": "clinic-loss/609525d977",
"d": 8.21,
"s": [
0.0,
0.19,
0.62,
1.11,
1.36,
1.54,
1.79,
2.6,
2.99,
3.37,
3.94,
4.13,
4.9,
5.09,
5.28,
5.92,
6.17,
6.68,
7.07,
7.26,
7.7,
7.89
]
},
"Guide|The fix: add a linear warm-up.": {
"id": "clinic-loss/33e6fbbfde",
"d": 1.77,
"s": [
0.0,
0.17,
0.66,
0.83,
1.0,
1.33
]
},
"Guide|The loss falls in a straight line, and never bends toward a plateau.": {
"id": "clinic-loss/8bef0715de",
"d": 3.86,
"s": [
0.0,
0.17,
0.4,
0.69,
0.86,
1.04,
1.44,
1.96,
2.19,
2.48,
2.82,
3.23,
3.4
]
},
"Guide|The likely cause: the learning rate is too low.": {
"id": "clinic-loss/05e96937a1",
"d": 2.67,
"s": [
0.0,
0.19,
0.62,
1.12,
1.3,
1.67,
1.98,
2.17,
2.36
]
},
"Guide|The fix: multiply it by 3 to 10.": {
"id": "clinic-loss/580c23268b",
"d": 2.41,
"s": [
0.0,
0.18,
0.71,
1.29,
1.47,
1.71,
1.94,
2.12
]
},
"Guide|The loss trends down but stays jittery, with small spikes that never settle.": {
"id": "clinic-loss/30234e5f54",
"d": 4.39,
"s": [
0.0,
0.18,
0.42,
0.84,
1.14,
1.38,
1.75,
2.47,
2.71,
3.01,
3.43,
3.67,
3.97
]
},
"Guide|The likely cause: the running average of each weight's gradient sizes has too short a memory.": {
"id": "clinic-loss/5b523fc275",
"d": 5.55,
"s": [
0.0,
0.19,
0.64,
1.15,
1.34,
1.72,
2.17,
2.36,
2.61,
3.0,
3.63,
4.08,
4.34,
4.53,
4.85,
5.04
]
},
"Guide|It remembers only the last few batches, so each weight's stride jumps around.": {
"id": "clinic-loss/c2acd7a97f",
"d": 4.52,
"s": [
0.0,
0.18,
0.7,
1.06,
1.23,
1.53,
1.76,
2.41,
2.64,
2.88,
3.23,
3.64,
4.05
]
},
"Guide|Unlike a learning rate that is too high, the swings do not grow.": {
"id": "clinic-loss/090c217b49",
"d": 3.61,
"s": [
0.0,
0.41,
0.59,
0.95,
1.24,
1.48,
1.65,
1.83,
2.31,
2.48,
2.84,
3.01,
3.25
]
},
"Guide|The fix: put the setting of that average back to 0.999.": {
"id": "clinic-loss/5a8a0a68c2",
"d": 4.12,
"s": [
0.0,
0.16,
0.66,
0.88,
1.04,
1.37,
1.54,
1.76,
2.14,
2.36,
2.53
]
},
"Guide|The loss is flat or rising over the first 100 steps.": {
"id": "clinic-loss/07068ee106",
"d": 3.69,
"s": [
0.0,
0.2,
0.46,
0.66,
0.99,
1.19,
1.65,
1.98,
2.17,
2.5,
3.23
]
},
"Guide|The likely cause: the learning rate is too low, or the loss is wired wrongly.": {
"id": "clinic-loss/91e3d022bc",
"d": 4.71,
"s": [
0.0,
0.2,
0.65,
1.18,
1.38,
1.77,
2.1,
2.29,
2.49,
3.01,
3.21,
3.41,
3.67,
3.86,
4.26
]
},
"Guide|The check: try to overfit one small batch. A correctly wired model drives its loss to nearly zero.": {
"id": "clinic-loss/2a576084d6",
"d": 6.19,
"s": [
0.0,
0.17,
0.66,
0.94,
1.1,
1.54,
1.76,
2.04,
2.69,
2.88,
3.44,
3.81,
4.19,
4.62,
4.87,
5.12,
5.31,
5.69
]
},
"Guide|The loss falls to nearly zero within a few steps.": {
"id": "clinic-loss/6b1b9b39b7",
"d": 2.75,
"s": [
0.0,
0.17,
0.4,
0.69,
0.86,
1.2,
1.61,
1.95,
2.12,
2.35
]
},
"Guide|The likely cause: the answer is reaching the input.": {
"id": "clinic-loss/22de022c64",
"d": 3.03,
"s": [
0.0,
0.2,
0.66,
1.19,
1.38,
1.71,
1.91,
2.37,
2.57
]
},
"Guide|The causal mask is missing, or the targets were not shifted by one position, so the model only has to copy.": {
"id": "clinic-loss/7cfb0f6036",
"d": 6.98,
"s": [
0.0,
0.2,
0.59,
0.91,
1.11,
1.76,
1.96,
2.15,
2.67,
2.87,
3.13,
3.59,
3.85,
4.11,
4.89,
5.15,
5.35,
5.74,
6.13,
6.39,
6.58
]
},
"Guide|The check: turn a batch back into text. The target at each position must be the next token.": {
"id": "clinic-loss/28aacfdd6e",
"d": 5.74,
"s": [
0.0,
0.17,
0.68,
0.91,
1.08,
1.37,
1.6,
1.88,
2.6,
2.79,
3.23,
3.42,
3.67,
4.17,
4.48,
4.67,
4.86,
5.24
]
},
"Guide|The very first loss is well above 10.8, the value to expect for GPT-2 small.": {
"id": "clinic-loss/f05ee08a6f",
"d": 5.91,
"s": [
0.0,
0.2,
0.54,
0.87,
1.14,
1.34,
1.61,
1.95,
3.16,
3.36,
3.76,
3.96,
4.5,
4.77,
5.51
]
},
"Guide|The likely cause: the model is confident and wrong before it has learned anything. Its starting logits are large.": {
"id": "clinic-loss/1e7d867c60",
"d": 7.0,
"s": [
0.0,
0.19,
0.64,
1.15,
1.34,
1.73,
1.92,
2.56,
2.82,
3.07,
3.46,
3.65,
3.9,
4.22,
5.06,
5.31,
5.83,
6.35,
6.54
]
},
"Guide|The fix: give the final layer smaller weights to start with, so that the logits start near zero.": {
"id": "clinic-loss/f38c8675ef",
"d": 5.78,
"s": [
0.0,
0.18,
0.72,
0.95,
1.13,
1.55,
1.85,
2.21,
2.56,
2.74,
3.1,
3.58,
3.81,
4.05,
4.23,
4.71,
5.07,
5.3
]
},
"Guide|The very first loss is below 10.8, the value to expect for GPT-2 small.": {
"id": "clinic-loss/bfb1e6ba59",
"d": 5.7,
"s": [
0.0,
0.2,
0.54,
0.87,
1.14,
1.34,
1.74,
2.95,
3.15,
3.55,
3.75,
4.29,
4.56,
5.29
]
},
"Guide|The likely cause: random weights cannot know answers. So a checkpoint was loaded.": {
"id": "clinic-loss/3dfeec28eb",
"d": 5.06,
"s": [
0.0,
0.2,
0.66,
1.18,
1.64,
2.04,
2.43,
2.7,
3.48,
3.7,
3.86,
4.4,
4.62
]
},
"Guide|Or the loss is not averaging over the positions you think it is.": {
"id": "clinic-loss/5f0ed319c7",
"d": 3.84,
"s": [
0.0,
0.2,
0.4,
0.66,
0.86,
1.13,
1.72,
2.05,
2.25,
2.85,
3.05,
3.38,
3.58
]
},
"Guide|The loss goes down in training, and the scores at evaluation are bad in a way that makes no sense.": {
"id": "clinic-loss/c5f5b65818",
"d": 5.99,
"s": [
0.0,
0.19,
0.43,
0.74,
1.05,
1.24,
1.98,
2.22,
2.41,
2.78,
2.97,
3.71,
3.89,
4.14,
4.33,
4.51,
4.76,
5.01,
5.38,
5.62
]
},
"Guide|The likely cause: the loss was handed probabilities where it expects logits, so the softmax is applied twice.": {
"id": "clinic-loss/422d230923",
"d": 6.87,
"s": [
0.0,
0.19,
0.62,
1.12,
1.31,
1.56,
1.81,
2.25,
3.06,
3.31,
3.5,
4.06,
4.81,
5.06,
5.25,
5.81,
6.0,
6.43
]
},
"Guide|The loss still falls, so the mistake is silent.": {
"id": "clinic-loss/94a56db7e3",
"d": 2.67,
"s": [
0.0,
0.17,
0.39,
0.67,
1.17,
1.39,
1.56,
2.0,
2.17
]
},
"Guide|The fix: pass the logits, and the index of the true token.": {
"id": "clinic-loss/527465d66b",
"d": 3.63,
"s": [
0.0,
0.17,
0.69,
0.92,
1.09,
1.78,
2.01,
2.19,
2.59,
2.76,
2.94,
3.17
]
},
"Guide|Changing from a mean to a sum in the loss made the run diverge.": {
"id": "clinic-loss/420f5671df",
"d": 3.73,
"s": [
0.0,
0.59,
0.89,
1.07,
1.3,
1.48,
1.66,
1.9,
2.07,
2.25,
2.49,
2.79,
2.96,
3.2
]
},
"Guide|The likely cause: the two differ by a factor of the batch size, and so do their gradients.": {
"id": "clinic-loss/ef9ab65082",
"d": 5.25,
"s": [
0.0,
0.18,
0.59,
1.06,
1.24,
1.42,
1.71,
1.95,
2.12,
2.48,
2.65,
2.83,
3.13,
3.66,
3.89,
4.13,
4.3,
4.54
]
},
"Guide|It is the same as multiplying the learning rate by the batch size.": {
"id": "clinic-loss/2aa9473544",
"d": 3.69,
"s": [
0.0,
0.18,
0.36,
0.54,
0.85,
1.03,
1.75,
1.94,
2.3,
2.6,
2.84,
3.03,
3.33
]
},
"Guide|The fix: use the mean. Learning rates are quoted for the mean.": {
"id": "clinic-loss/7cdd1f30fd",
"d": 3.75,
"s": [
0.0,
0.19,
0.75,
1.0,
1.18,
1.81,
2.15,
2.48,
2.65,
3.09,
3.31,
3.48
]
},
"Guide|Training loss keeps falling, while validation loss is flat or rising.": {
"id": "clinic-loss/90475587d3",
"d": 4.18,
"s": [
0.0,
0.51,
0.76,
1.08,
1.71,
2.03,
2.72,
2.98,
3.17,
3.48,
3.67
]
},
"Guide|The likely cause: overfitting. In fine-tuning, it is usually too many passes over a small dataset.": {
"id": "clinic-loss/b06a357814",
"d": 6.53,
"s": [
0.0,
0.21,
0.69,
1.24,
2.33,
2.51,
3.38,
3.56,
3.75,
4.24,
4.43,
4.74,
5.11,
5.42,
5.6,
5.91
]
},
"Guide|The fix: stop, and keep the checkpoint where validation loss was lowest. Or regularise.": {
"id": "clinic-loss/8d621df70e",
"d": 5.95,
"s": [
0.0,
0.18,
0.74,
1.29,
1.54,
1.79,
1.97,
2.59,
2.84,
3.51,
3.76,
4.01,
4.82,
5.03
]
},
"Guide|The model trains well, and looks as if it fails on validation.": {
"id": "clinic-loss/1c979f2dbd",
"d": 3.67,
"s": [
0.0,
0.17,
0.52,
0.93,
1.4,
1.63,
1.92,
2.1,
2.27,
2.45,
2.8,
2.97
]
},
"Guide|The likely cause: the scaling of the inputs was recomputed on each split.": {
"id": "clinic-loss/46f995f4c9",
"d": 4.35,
"s": [
0.0,
0.18,
0.6,
1.09,
1.27,
1.75,
1.93,
2.12,
2.54,
2.78,
3.51,
3.69,
3.93
]
},
"Guide|It must be computed once, on the training data, and applied unchanged.": {
"id": "clinic-loss/21e44b3c0a",
"d": 4.07,
"s": [
0.0,
0.16,
0.42,
0.58,
1.11,
1.59,
1.75,
1.91,
2.33,
2.86,
3.07,
3.44
]
}
});
