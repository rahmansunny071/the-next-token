window.VOICE=Object.assign(window.VOICE||{},{
"Guide|A decode step takes as long as its bytes take to read. Quantisation makes the bytes fewer.": {
"id": "infer-11-round/1559be6b5c",
"d": 5.57,
"s": [
0.0,
0.18,
0.6,
0.9,
1.26,
1.44,
1.68,
1.86,
2.1,
2.46,
2.76,
2.94,
3.56,
4.33,
4.68,
4.86,
5.21
]
},
"Guide|Each weight of GPT-2 small takes 16 bits, a quarter of a gigabyte for all. In 8 bits it is half of that, and in 4 bits a quarter.": {
"id": "infer-11-round/7202071f3a",
"d": 8.98,
"s": [
0.0,
0.25,
0.57,
0.76,
1.47,
1.78,
2.17,
2.68,
3.25,
3.44,
3.89,
4.08,
4.27,
4.84,
5.1,
5.67,
5.84,
6.06,
6.34,
6.5,
6.67,
6.89,
7.05,
7.49,
7.71,
7.88,
8.1,
8.38,
8.54
]
},
"Guide|So each step is shorter, even for a single user. And the freed memory has room for more caches.": {
"id": "infer-11-round/484c473e76",
"d": 5.91,
"s": [
0.0,
0.23,
0.46,
0.74,
0.92,
1.49,
1.78,
2.01,
2.18,
2.58,
3.24,
3.5,
3.69,
4.0,
4.45,
4.7,
4.96,
5.21,
5.46
]
},
"Guide|To see both models at each size, press Show the math.": {
"id": "infer-11-round/97c27e30a2",
"d": 2.99,
"s": [
0.0,
0.18,
0.35,
0.64,
1.05,
1.23,
1.46,
1.99,
2.28,
2.52,
2.69
]
},
"Guide|Here are three weights: 0.50, minus 1.27, and 0.02.": {
"id": "infer-11-round/c6e6889d22",
"d": 5.93,
"s": [
0.0,
0.23,
0.41,
0.65,
1.23,
2.52,
2.94,
4.29,
4.52
]
},
"Guide|In 8 bits, a weight becomes a whole number from minus 127 to 127.": {
"id": "infer-11-round/1b1d037d23",
"d": 6.36,
"s": [
0.0,
0.17,
0.41,
0.93,
1.11,
1.4,
1.81,
1.98,
2.27,
2.62,
2.92,
3.32,
4.72,
4.9
]
},
"Guide|One step, the scale, is chosen so that the largest weight lands on the end. Here a step is 0.01.": {
"id": "infer-11-round/caf5a16685",
"d": 6.83,
"s": [
0.0,
0.22,
0.71,
0.88,
1.43,
1.59,
2.03,
2.25,
2.47,
2.63,
3.12,
3.4,
3.73,
3.89,
4.06,
4.65,
4.87,
5.03,
5.3,
5.47
]
},
"Guide|The weights land on 50, minus 127, and 2. Multiplied back, they are exactly what they were.": {
"id": "infer-11-round/3eaf102d0e",
"d": 6.87,
"s": [
0.0,
0.16,
0.48,
0.75,
0.91,
1.45,
1.82,
3.33,
3.54,
4.07,
4.73,
5.2,
5.44,
5.62,
6.16,
6.39,
6.63
]
},
"Guide|To see the scale and the rounding, press Show the math.": {
"id": "infer-11-round/27639fee10",
"d": 2.79,
"s": [
0.0,
0.16,
0.33,
0.49,
0.82,
1.04,
1.21,
1.86,
2.14,
2.36,
2.52
]
},
"Guide|In 4 bits, the numbers run only from minus 7 to 7. So the steps are far wider.": {
"id": "infer-11-round/c29515a4ca",
"d": 5.72,
"s": [
0.0,
0.17,
0.41,
0.93,
1.11,
1.52,
1.75,
2.1,
2.39,
2.8,
3.15,
3.33,
4.05,
4.3,
4.48,
4.85,
5.04,
5.29
]
},
"Asker|What happens to the smallest weight, 0.02?": {
"id": "infer-11-round/3f1d0b81cf",
"d": 3.8,
"s": [
0.0,
0.26,
0.72,
0.92,
1.11,
1.64,
2.23
]
},
"Guide|It becomes zero. The first weight comes back as 0.54, and the largest is kept.": {
"id": "infer-11-round/8ef89329f8",
"d": 6.14,
"s": [
0.0,
0.2,
0.66,
1.51,
1.7,
2.0,
2.31,
2.61,
2.85,
3.04,
4.62,
4.86,
5.05,
5.6,
5.78
]
},
"Guide|To see all three in 4 bits, press Show the math.": {
"id": "infer-11-round/ddf8000d5c",
"d": 2.75,
"s": [
0.0,
0.18,
0.36,
0.54,
0.78,
0.96,
1.2,
1.73,
2.03,
2.27,
2.45
]
},
"Guide|Back to 8 bits. Now make one weight an outlier: minus 12.7.": {
"id": "infer-11-round/396d6fbfd8",
"d": 5.03,
"s": [
0.0,
0.3,
0.53,
0.83,
1.6,
1.83,
2.12,
2.36,
2.65,
2.82,
3.52,
3.93
]
},
"Guide|The largest weight sets the step. So the step was 0.01, and now it is 0.1.": {
"id": "infer-11-round/eaaa4d70ca",
"d": 6.53,
"s": [
0.0,
0.17,
0.69,
0.98,
1.27,
1.45,
2.11,
2.34,
2.52,
2.81,
3.04,
4.67,
4.9,
5.13,
5.31,
5.48
]
},
"Guide|The small weight is gone again. One large value decided for all the others.": {
"id": "infer-11-round/a1ef392b81",
"d": 4.97,
"s": [
0.0,
0.2,
0.53,
0.85,
1.05,
1.31,
2.03,
2.31,
2.74,
3.18,
3.82,
4.11,
4.32,
4.54
]
},
"Guide|To see the three weights with the outlier, press Show the math.": {
"id": "infer-11-round/81ee8f5643",
"d": 3.2,
"s": [
0.0,
0.17,
0.35,
0.52,
0.76,
1.11,
1.34,
1.51,
2.21,
2.5,
2.73,
2.91
]
},
"Guide|With one scale for the whole matrix, a few outliers decide the precision of everything.": {
"id": "infer-11-round/4d167c3191",
"d": 5.18,
"s": [
0.0,
0.24,
0.48,
0.84,
1.09,
1.27,
1.57,
2.35,
2.53,
2.77,
3.32,
3.74,
3.92,
4.46,
4.64
]
},
"Guide|Per-channel quantisation gives each row a scale of its own. An outlier costs precision only in its own row.": {
"id": "infer-11-round/792a380ef1",
"d": 6.85,
"s": [
0.0,
0.58,
1.42,
1.75,
2.01,
2.27,
2.46,
2.85,
3.04,
3.3,
3.95,
4.13,
4.61,
4.97,
5.52,
5.88,
6.06,
6.3,
6.55
]
},
"Guide|Put our outlier in another row, and the small weight comes back, as almost what it was.": {
"id": "infer-11-round/cd5a961b34",
"d": 4.86,
"s": [
0.0,
0.23,
0.45,
0.9,
1.07,
1.41,
1.87,
2.09,
2.26,
2.55,
2.83,
3.11,
3.56,
3.73,
4.19,
4.41,
4.58
]
},
"Guide|The price is one more number for each row.": {
"id": "infer-11-round/0cd8f49111",
"d": 2.47,
"s": [
0.0,
0.19,
0.57,
0.76,
1.02,
1.27,
1.65,
1.9,
2.16
]
},
"Asker|Why can one large weight ruin the others?": {
"id": "infer-11-round/2d2991f2e8",
"d": 2.84,
"s": [
0.0,
0.31,
0.61,
0.92,
1.38,
1.76,
2.15,
2.38
]
},
"Guide|It sets the scale. Every step becomes wider, and small weights round to zero.": {
"id": "infer-11-round/709686d06e",
"d": 5.01,
"s": [
0.0,
0.2,
0.54,
0.74,
1.54,
1.83,
2.13,
2.54,
3.13,
3.36,
3.66,
4.01,
4.37,
4.54
]
},
"Guide|In 8 bits, a scale for each row is enough. Is it enough in 4?": {
"id": "infer-11-round/0cf54c4276",
"d": 4.29,
"s": [
0.0,
0.18,
0.42,
0.96,
1.14,
1.5,
1.73,
1.97,
2.21,
2.39,
3.07,
3.26,
3.46,
3.78,
3.97
]
},
"Guide|To see the scale of the second row, press Show the math.": {
"id": "infer-11-round/b131f04342",
"d": 2.88,
"s": [
0.0,
0.16,
0.33,
0.49,
0.82,
0.98,
1.14,
1.52,
1.96,
2.23,
2.45,
2.61
]
},
"Guide|The math of this story is under Show the math.": {
"id": "infer-11-round/3a03a95513",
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
