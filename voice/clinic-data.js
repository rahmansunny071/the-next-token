window.VOICE=Object.assign(window.VOICE||{},{
"Guide|The model produces navigation bars, cookie notices and menus.": {
"id": "clinic-data/f9c6f45150",
"d": 4.05,
"s": [
0.0,
0.19,
0.57,
1.14,
1.84,
2.41,
2.72,
3.29,
3.55
]
},
"Asker|What do you check first?": {
"id": "clinic-data/ec216f48ed",
"d": 1.6,
"s": [
0.0,
0.3,
0.53,
0.76,
1.14
]
},
"Guide|The likely cause: extraction was skipped or weak, so page furniture was left in the training text.": {
"id": "clinic-data/8009458975",
"d": 6.06,
"s": [
0.0,
0.19,
0.62,
1.11,
1.79,
2.04,
2.41,
2.6,
3.09,
3.34,
3.71,
4.2,
4.45,
4.76,
4.95,
5.13,
5.63
]
},
"Guide|The model recites passages word for word.": {
"id": "clinic-data/f4fd2e9c3b",
"d": 2.47,
"s": [
0.0,
0.19,
0.57,
1.08,
1.65,
1.9,
2.16
]
},
"Guide|The likely cause: duplicates in the training data. Text that is seen many times is memorised.": {
"id": "clinic-data/c7aa4ac934",
"d": 5.76,
"s": [
0.0,
0.18,
0.58,
1.05,
1.7,
1.87,
2.05,
2.51,
3.24,
3.6,
3.84,
4.02,
4.26,
4.56,
4.92,
5.1
]
},
"Guide|The fix: remove exact and near-duplicate documents.": {
"id": "clinic-data/a0a4245aae",
"d": 3.33,
"s": [
0.0,
0.18,
0.74,
1.11,
1.54,
1.79,
2.59
]
},
"Guide|Benchmark scores are excellent, and the model is poor on fresh questions of the same kind.": {
"id": "clinic-data/0531a529c3",
"d": 5.35,
"s": [
0.0,
0.61,
0.97,
1.16,
1.95,
2.19,
2.37,
2.74,
2.92,
3.16,
3.35,
3.65,
4.26,
4.44,
4.62,
4.93
]
},
"Guide|The likely cause: contamination. The benchmark's items were in the training data, so the score measures memory.": {
"id": "clinic-data/4b76c0a06d",
"d": 6.87,
"s": [
0.0,
0.2,
0.68,
1.22,
2.56,
2.73,
3.38,
3.78,
3.96,
4.13,
4.31,
4.77,
5.36,
5.59,
5.76,
6.05,
6.4
]
},
"Guide|The check: measure the overlap of long runs of tokens between the test set and the training data. Or see whether the model can complete a test question from its first few words.": {
"id": "clinic-data/2be113ebd1",
"d": 10.5,
"s": [
0.0,
0.19,
0.77,
1.09,
1.28,
1.8,
1.99,
2.25,
2.57,
2.76,
3.28,
3.73,
3.92,
4.24,
4.5,
4.75,
4.95,
5.46,
6.23,
6.4,
6.58,
6.87,
7.05,
7.4,
7.63,
8.1,
8.27,
8.57,
9.09,
9.39,
9.62,
9.91,
10.15
]
},
"Guide|The fix: decontaminate, and measure on questions written after the training cutoff.": {
"id": "clinic-data/d51e9f2b49",
"d": 5.01,
"s": [
0.0,
0.19,
0.75,
1.88,
2.13,
2.44,
2.63,
3.26,
3.57,
3.89,
4.07,
4.57
]
},
"Guide|The model is strong on one kind of text, and weak on another.": {
"id": "clinic-data/33e9c50b08",
"d": 3.39,
"s": [
0.0,
0.16,
0.49,
0.66,
0.98,
1.15,
1.37,
1.7,
1.86,
2.41,
2.63,
2.84,
3.01
]
},
"Guide|The likely cause: the mixture. The proportions of web text, code, books, maths and dialogue were lopsided.": {
"id": "clinic-data/c2cd2d77d8",
"d": 7.36,
"s": [
0.0,
0.18,
0.6,
1.09,
1.27,
2.13,
2.33,
3.05,
3.24,
3.51,
4.16,
4.75,
5.33,
5.66,
5.92,
6.45,
6.64
]
},
"Guide|The same request costs two to three times more in one language than in another.": {
"id": "clinic-data/4231ebafe7",
"d": 4.5,
"s": [
0.0,
0.19,
0.5,
1.0,
1.38,
1.56,
1.75,
2.0,
2.38,
2.63,
2.81,
3.06,
3.63,
3.88,
4.06
]
},
"Guide|The likely cause: a script that was rare in the tokenizer's training text never had its common sequences merged.": {
"id": "clinic-data/094bb80ccf",
"d": 6.76,
"s": [
0.0,
0.19,
0.63,
1.13,
1.31,
1.75,
2.0,
2.25,
2.5,
2.69,
2.88,
3.63,
4.13,
4.51,
4.82,
5.07,
5.32,
5.7,
6.32
]
},
"Guide|So it breaks into many small pieces.": {
"id": "clinic-data/8fe6f3a82c",
"d": 2.03,
"s": [
0.0,
0.23,
0.39,
0.79,
1.07,
1.35,
1.63
]
},
"Guide|The check: count tokens, not words.": {
"id": "clinic-data/3a16482465",
"d": 2.18,
"s": [
0.0,
0.16,
0.65,
0.98,
1.63,
1.85
]
},
"Guide|The model cannot count the letters in a word, or reverse it.": {
"id": "clinic-data/d8a93201fc",
"d": 3.2,
"s": [
0.0,
0.17,
0.51,
0.84,
1.18,
1.35,
1.68,
1.85,
2.02,
2.47,
2.64,
2.98
]
},
"Guide|The likely cause: it works with tokens it has never seen spelled out.": {
"id": "clinic-data/7782bf49e2",
"d": 4.03,
"s": [
0.0,
0.19,
0.62,
1.12,
1.3,
1.61,
1.86,
2.36,
2.54,
2.79,
3.1,
3.35,
3.72
]
},
"Guide|That is a limit of what it was shown, and a cleverer prompt does not fix it.": {
"id": "clinic-data/7752aad898",
"d": 4.1,
"s": [
0.0,
0.21,
0.37,
0.53,
0.84,
1.0,
1.21,
1.37,
1.58,
2.05,
2.26,
2.42,
2.84,
3.2,
3.41,
3.62,
3.89
]
},
"Guide|A prompt was reformatted with no changes, and now behaves differently.": {
"id": "clinic-data/707ba39221",
"d": 4.25,
"s": [
0.0,
0.17,
0.57,
0.8,
1.43,
1.66,
1.89,
2.7,
2.93,
3.16,
3.61
]
},
"Guide|The likely cause: a changed space or capital moves the token boundaries, so the model receives different ids.": {
"id": "clinic-data/faa24e6c51",
"d": 7.23,
"s": [
0.0,
0.2,
0.65,
1.17,
1.37,
1.95,
2.35,
2.54,
3.06,
3.39,
3.58,
4.04,
4.95,
5.21,
5.41,
5.8,
6.25,
6.78
]
},
"Guide|The fix: keep prompts under version control, like code.": {
"id": "clinic-data/a06b72e7a5",
"d": 3.33,
"s": [
0.0,
0.17,
0.68,
0.9,
1.35,
1.64,
1.97,
2.71,
2.99
]
},
"Guide|The model is fine up to the length it was trained at, and falls apart beyond it.": {
"id": "clinic-data/d7eab284e6",
"d": 4.42,
"s": [
0.0,
0.17,
0.51,
0.68,
0.96,
1.13,
1.3,
1.47,
1.76,
1.92,
2.15,
2.55,
2.94,
3.17,
3.45,
3.79,
4.19
]
},
"Guide|The likely cause: with RoPE, the slow clocks covered only part of one turn in training. At longer distances they reach angles the model has never seen.": {
"id": "clinic-data/0952d62ff7",
"d": 9.56,
"s": [
0.0,
0.19,
0.62,
1.12,
1.37,
1.94,
2.12,
2.44,
2.81,
3.19,
3.56,
3.87,
4.06,
4.31,
4.56,
4.75,
5.63,
5.84,
6.24,
6.92,
7.19,
7.53,
8.0,
8.2,
8.61,
8.88,
9.22
]
},
"Guide|The fix: rescale the positions at inference, or train a final stage at the longer length.": {
"id": "clinic-data/788216e20b",
"d": 5.5,
"s": [
0.0,
0.18,
0.72,
1.2,
1.38,
1.91,
2.09,
2.87,
3.05,
3.41,
3.59,
4.01,
4.43,
4.61,
4.79,
5.15
]
}
});
