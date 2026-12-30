window.VOICE=Object.assign(window.VOICE||{},{
"Guide|A number needs high precision only if it is updated. So a trained parameter takes 16 bytes, and a frozen one takes 2.": {
"id": "tuning-2-memory/22a51923d5",
"d": 7.64,
"s": [
0.0,
0.19,
0.56,
0.87,
1.12,
1.67,
2.04,
2.23,
2.42,
2.6,
3.54,
3.76,
3.92,
4.3,
4.78,
5.1,
5.54,
6.07,
6.29,
6.45,
6.88,
7.1,
7.42
]
},
"Guide|With all weights trained, every parameter pays 16.": {
"id": "tuning-2-memory/f4753ec180",
"d": 3.22,
"s": [
0.0,
0.25,
0.43,
0.81,
1.49,
1.8,
2.35,
2.66
]
},
"Guide|With LoRA, the model's own parameters pay 2, and only the adapter pays 16.": {
"id": "tuning-2-memory/b7c41290d0",
"d": 5.08,
"s": [
0.0,
0.25,
0.8,
0.99,
1.42,
1.67,
2.29,
2.54,
2.97,
3.22,
3.59,
3.78,
4.21,
4.52
]
},
"Guide|Take GPT-2 small. Training all its weights takes 1.99 gigabytes.": {
"id": "tuning-2-memory/53fc0455a1",
"d": 5.46,
"s": [
0.0,
0.38,
1.21,
1.98,
2.46,
2.64,
2.88,
3.24,
3.6,
4.8
]
},
"Guide|With LoRA, the frozen model takes 0.25 gigabytes, and the adapter 0.04. That is 0.29 gigabytes in total.": {
"id": "tuning-2-memory/e5471d9408",
"d": 9.94,
"s": [
0.0,
0.25,
0.8,
0.98,
1.48,
1.84,
2.21,
3.5,
4.36,
4.61,
4.8,
5.23,
7.08,
7.32,
7.49,
8.72,
9.3,
9.47
]
},
"Guide|So LoRA saves 1.7 gigabytes. But nobody was short of them.": {
"id": "tuning-2-memory/a8ab269d7a",
"d": 4.44,
"s": [
0.0,
0.23,
0.53,
0.88,
1.81,
2.77,
3.0,
3.46,
3.69,
3.98,
4.15
]
},
"Guide|To follow each step, press Show the math.": {
"id": "tuning-2-memory/2c35a0b94a",
"d": 2.2,
"s": [
0.0,
0.17,
0.51,
0.73,
1.24,
1.52,
1.75,
1.92
]
},
"Guide|Every adapter here has rank 16, on every matrix in every block.": {
"id": "tuning-2-memory/7270b27e4f",
"d": 4.31,
"s": [
0.0,
0.32,
0.76,
1.01,
1.27,
1.58,
2.34,
2.53,
2.85,
3.42,
3.61,
3.93
]
},
"Guide|For GPT-2 small that is 2.65 million parameters: 2.1% of the model.": {
"id": "tuning-2-memory/2bdfee45ad",
"d": 6.51,
"s": [
0.0,
0.26,
0.98,
1.3,
1.56,
1.76,
2.99,
3.45,
4.36,
5.66,
5.86,
6.05
]
},
"Guide|For T5-base it is 6.49 million, because each decoder block has four more attention matrices.": {
"id": "tuning-2-memory/561a92aa51",
"d": 6.78,
"s": [
0.0,
0.25,
1.01,
1.2,
1.39,
2.66,
3.36,
3.74,
3.99,
4.5,
4.82,
5.07,
5.33,
5.58,
6.09
]
},
"Guide|The adapter of Qwen3-4B has 33 million parameters. That is only 0.82% of the model.": {
"id": "tuning-2-memory/e3a6dceeb0",
"d": 7.94,
"s": [
0.0,
0.21,
0.7,
0.91,
2.44,
2.72,
3.35,
3.84,
4.93,
5.16,
5.33,
5.67,
7.2,
7.37,
7.54
]
},
"Guide|To see each matrix counted, press Show the math.": {
"id": "tuning-2-memory/a7a9903962",
"d": 2.77,
"s": [
0.0,
0.17,
0.35,
0.58,
1.1,
1.79,
2.08,
2.31,
2.48
]
},
"Asker|LoRA saves by the same factor of about 7 on every model. For which models does it decide something?": {
"id": "tuning-2-memory/a1482476e1",
"d": 7.42,
"s": [
0.0,
0.37,
0.82,
1.12,
1.34,
1.71,
2.16,
2.38,
2.83,
3.28,
3.5,
3.87,
4.71,
5.0,
5.36,
5.86,
6.14,
6.35,
6.85
]
},
"Guide|The large ones. For Llama 3.2 1B it turns 20 gigabytes into under 3. That moves the run from a large accelerator to a laptop.": {
"id": "tuning-2-memory/c6bdc01ee0",
"d": 9.71,
"s": [
0.0,
0.22,
0.67,
1.43,
1.7,
2.03,
2.89,
3.36,
3.56,
3.89,
4.35,
5.02,
5.35,
5.68,
6.34,
6.58,
6.88,
7.06,
7.3,
7.6,
7.78,
8.14,
8.86,
9.04,
9.23
]
},
"Guide|For Qwen3-4B it turns 64.4 gigabytes into 8.6.": {
"id": "tuning-2-memory/c360cd8c10",
"d": 5.76,
"s": [
0.0,
0.27,
1.74,
1.94,
2.28,
3.68,
4.35,
4.69
]
},
"Guide|That is why LoRA arrived with the large decoders, and was not needed for BERT.": {
"id": "tuning-2-memory/e26fe76e84",
"d": 4.69,
"s": [
0.0,
0.25,
0.43,
0.68,
0.99,
1.42,
1.67,
1.85,
2.22,
3.03,
3.27,
3.52,
3.77,
4.14,
4.38
]
},
"Guide|One cost stays as it was: the activations. Both passes still run through every block.": {
"id": "tuning-2-memory/16184cba2b",
"d": 5.5,
"s": [
0.0,
0.26,
0.58,
0.96,
1.15,
1.34,
1.86,
2.05,
3.2,
3.53,
3.92,
4.25,
4.52,
4.78,
5.11
]
},
"Asker|Why is LoRA not needed for BERT?": {
"id": "tuning-2-memory/d47e9d6b6d",
"d": 2.43,
"s": [
0.0,
0.31,
0.55,
0.94,
1.26,
1.73,
2.04
]
},
"Guide|All of BERT's weights train in 1.75 gigabytes, and nobody was short of that.": {
"id": "tuning-2-memory/a979ac8826",
"d": 5.14,
"s": [
0.0,
0.17,
0.35,
0.58,
0.92,
1.27,
1.44,
2.66,
3.47,
3.7,
4.16,
4.39,
4.68,
4.85
]
},
"Guide|LoRA trains under 3% of the weights. Does it also save 97% of the compute?": {
"id": "tuning-2-memory/054951a937",
"d": 5.65,
"s": [
0.0,
0.3,
0.71,
1.01,
1.66,
1.84,
2.02,
2.75,
2.97,
3.14,
3.46,
3.74,
4.83,
5.0,
5.16
]
},
"Guide|To see all five models side by side, press Show the math.": {
"id": "tuning-2-memory/86ec4ea8cd",
"d": 3.48,
"s": [
0.0,
0.19,
0.37,
0.56,
0.87,
1.3,
1.61,
1.86,
2.42,
2.73,
2.98,
3.17
]
},
"Guide|The math of this story is under Show the math.": {
"id": "tuning-2-memory/3a03a95513",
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
