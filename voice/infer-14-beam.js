window.VOICE=Object.assign(window.VOICE||{},{
"Guide|Greedy decoding takes the most probable token every time.": {
"id": "infer-14-beam/15ef31c871",
"d": 3.58,
"s": [
0.0,
0.38,
0.94,
1.32,
1.51,
1.89,
2.45,
2.89,
3.21
]
},
"Guide|On open text it can fall into a loop. I think that is a good idea.": {
"id": "infer-14-beam/cecc954fc7",
"d": 4.39,
"s": [
0.0,
0.18,
0.55,
0.92,
1.1,
1.35,
1.59,
1.9,
2.08,
2.71,
2.88,
3.17,
3.41,
3.58,
3.76,
3.99
]
},
"Guide|Once that is written, the most probable thing to come next is the same phrase again.": {
"id": "infer-14-beam/cdefa2c81d",
"d": 4.91,
"s": [
0.0,
0.31,
0.56,
0.75,
1.3,
1.49,
1.86,
2.42,
2.67,
2.86,
3.11,
3.48,
3.66,
3.85,
4.16,
4.53
]
},
"Guide|And so it goes on, until the length limit.": {
"id": "infer-14-beam/d34ec223a1",
"d": 2.41,
"s": [
0.0,
0.22,
0.44,
0.6,
0.88,
1.26,
1.59,
1.75,
2.03
]
},
"Guide|Here is its other weakness. The first token is A, with 60%, or B, with 40%.": {
"id": "infer-14-beam/e824621479",
"d": 6.12,
"s": [
0.0,
0.27,
0.48,
0.76,
1.03,
1.9,
2.07,
2.35,
2.74,
2.91,
3.31,
3.53,
4.55,
4.71,
5.11,
5.33
]
},
"Asker|Does the better sequence start with the most probable token?": {
"id": "infer-14-beam/1733ca21b9",
"d": 3.52,
"s": [
0.0,
0.25,
0.44,
0.75,
1.26,
1.63,
1.89,
2.07,
2.45,
3.02
]
},
"Guide|Not always. After A, the best next token has only 30%. After B, it has 90%.": {
"id": "infer-14-beam/0584b427ef",
"d": 7.0,
"s": [
0.0,
0.34,
1.34,
1.64,
2.05,
2.22,
2.52,
2.87,
3.28,
3.51,
3.87,
4.95,
5.25,
5.67,
5.85,
6.09
]
},
"Guide|So the sequence that begins with B is twice as probable.": {
"id": "infer-14-beam/af224672c5",
"d": 3.43,
"s": [
0.0,
0.25,
0.44,
0.94,
1.19,
1.62,
1.87,
2.06,
2.25,
2.62,
2.81
]
},
"Guide|To see both products, press Show the math.": {
"id": "infer-14-beam/2ff0644347",
"d": 2.3,
"s": [
0.0,
0.17,
0.34,
0.62,
1.35,
1.63,
1.85,
2.02
]
},
"Guide|Beam search keeps several partial sequences, and not one. Here it keeps two.": {
"id": "infer-14-beam/9c1f4622cd",
"d": 4.97,
"s": [
0.0,
0.25,
0.57,
0.88,
1.32,
1.76,
2.64,
2.89,
3.14,
3.78,
4.07,
4.3,
4.67
]
},
"Guide|At each step, every one of them is extended, and the best two overall stay.": {
"id": "infer-14-beam/ffc8c7bfb1",
"d": 4.35,
"s": [
0.0,
0.17,
0.39,
0.89,
1.17,
1.39,
1.56,
1.79,
1.95,
2.73,
2.96,
3.12,
3.4,
3.57,
4.02
]
},
"Guide|So it finds the better sequence. A beam of one is exactly greedy.": {
"id": "infer-14-beam/1dd9ae283c",
"d": 4.35,
"s": [
0.0,
0.23,
0.4,
0.8,
0.97,
1.26,
2.09,
2.3,
2.57,
2.78,
3.05,
3.26,
3.87
]
},
"Guide|This suits tasks with one right answer, such as translation. For open text it is too bland, and models are sampled instead.": {
"id": "infer-14-beam/a1899205c3",
"d": 7.87,
"s": [
0.0,
0.25,
0.56,
0.93,
1.18,
1.43,
1.74,
2.3,
2.61,
2.8,
3.93,
4.17,
4.53,
4.9,
5.08,
5.26,
5.44,
6.05,
6.29,
6.72,
6.9,
7.39
]
},
"Guide|Before the draw, the scores can be edited. A repetition penalty lowers every token that has already appeared.": {
"id": "infer-14-beam/d9b24bc797",
"d": 6.72,
"s": [
0.0,
0.34,
0.52,
0.97,
1.14,
1.49,
1.72,
1.89,
2.67,
2.87,
3.53,
4.06,
4.46,
4.79,
5.26,
5.52,
5.79,
6.25
]
},
"Guide|Too strong, and the model avoids words that it needs, such as a name.": {
"id": "infer-14-beam/7f5813f386",
"d": 4.16,
"s": [
0.0,
0.18,
0.76,
1.0,
1.17,
1.52,
1.93,
2.23,
2.46,
2.64,
3.16,
3.46,
3.63,
3.81
]
},
"Guide|A logit bias adds a fixed number to chosen tokens, to favour or to forbid them.": {
"id": "infer-14-beam/9be62eea68",
"d": 5.4,
"s": [
0.0,
0.19,
0.64,
1.03,
1.29,
1.48,
1.86,
2.25,
2.44,
2.96,
3.73,
3.92,
4.31,
4.5,
4.69,
5.08
]
},
"Guide|And a seed fixes the random numbers, so the same draw can be repeated.": {
"id": "infer-14-beam/3ac7581946",
"d": 4.14,
"s": [
0.0,
0.23,
0.41,
0.64,
1.05,
1.22,
1.63,
2.27,
2.51,
2.68,
2.97,
3.21,
3.44,
3.61
]
},
"Guide|Sometimes the output must be valid JSON, every time.": {
"id": "infer-14-beam/2b9f92f92c",
"d": 3.58,
"s": [
0.0,
0.58,
0.77,
1.22,
1.54,
1.73,
2.11,
2.88,
3.2
]
},
"Guide|Constrained decoding works out which tokens could legally come next, and sets all the others to zero.": {
"id": "infer-14-beam/78b22e3dfa",
"d": 6.02,
"s": [
0.0,
0.68,
1.23,
1.53,
1.78,
2.09,
2.58,
2.82,
3.25,
3.5,
4.11,
4.36,
4.67,
4.85,
5.03,
5.34,
5.52
]
},
"Guide|Here only yes or no can follow. The model chooses between them by its own probabilities.": {
"id": "infer-14-beam/43c3001fcb",
"d": 5.42,
"s": [
0.0,
0.25,
0.62,
0.87,
1.05,
1.3,
1.55,
2.3,
2.48,
2.83,
3.24,
3.66,
3.89,
4.13,
4.36,
4.6
]
},
"Asker|The output is always valid. Is it always right?": {
"id": "infer-14-beam/d718607036",
"d": 3.84,
"s": [
0.0,
0.23,
0.76,
0.99,
1.52,
2.37,
2.6,
2.83,
3.38
]
},
"Guide|No. The guarantee is about the form, and not about the content.": {
"id": "infer-14-beam/4d0ab7e24b",
"d": 4.14,
"s": [
0.0,
0.98,
1.14,
1.58,
1.74,
2.07,
2.23,
2.72,
2.94,
3.16,
3.49,
3.65
]
},
"Asker|When does a beam help, and when does it not?": {
"id": "infer-14-beam/97a84d33bc",
"d": 2.62,
"s": [
0.0,
0.24,
0.48,
0.66,
0.89,
1.43,
1.67,
1.91,
2.15,
2.33
]
},
"Guide|It helps where there is one right answer, as in translation. For open text it makes the result blander, so models are sampled.": {
"id": "infer-14-beam/3e4ebb0c35",
"d": 7.91,
"s": [
0.0,
0.19,
0.56,
0.8,
1.05,
1.24,
1.48,
1.79,
2.35,
2.53,
2.72,
3.84,
4.08,
4.43,
4.78,
4.96,
5.32,
5.49,
5.91,
6.56,
6.79,
7.21,
7.38
]
},
"Guide|Each token still waits for the one before it. Must it?": {
"id": "infer-14-beam/12b1f4ec8c",
"d": 3.56,
"s": [
0.0,
0.22,
0.62,
0.9,
1.23,
1.46,
1.63,
1.85,
2.19,
2.73,
3.19
]
},
"Guide|The math of this story is under Show the math.": {
"id": "infer-14-beam/3a03a95513",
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
