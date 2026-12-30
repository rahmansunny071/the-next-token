window.VOICE=Object.assign(window.VOICE||{},{
"Guide|A request's cache grows by one token at every step. Nobody knows in advance how long the answer will be.": {
"id": "infer-9-paging/1914a7dcc8",
"d": 6.42,
"s": [
0.0,
0.19,
0.74,
0.99,
1.36,
1.61,
1.86,
2.29,
2.48,
2.79,
3.48,
3.98,
4.29,
4.48,
4.92,
5.17,
5.42,
5.61,
5.92,
6.17
]
},
"Guide|The simple way is to reserve room for the longest answer: 8,192 tokens, in one piece.": {
"id": "infer-9-paging/5068db95b4",
"d": 7.32,
"s": [
0.0,
0.2,
0.66,
0.92,
1.12,
1.32,
1.71,
1.98,
2.24,
2.44,
2.97,
3.56,
5.74,
6.53,
6.72,
6.99
]
},
"Guide|This request stopped at 300. The rest of its room was never used: 96%.": {
"id": "infer-9-paging/373275c80e",
"d": 5.91,
"s": [
0.0,
0.25,
0.76,
1.14,
1.33,
2.41,
2.59,
2.9,
3.09,
3.33,
3.58,
3.82,
4.13,
4.68
]
},
"Guide|That waste is called internal fragmentation.": {
"id": "infer-9-paging/cb5006a879",
"d": 2.73,
"s": [
0.0,
0.27,
0.67,
0.87,
1.2,
1.73
]
},
"Guide|To see the share of wasted room, press Show the math.": {
"id": "infer-9-paging/807ae53eb6",
"d": 2.82,
"s": [
0.0,
0.17,
0.34,
0.52,
0.75,
0.92,
1.38,
1.84,
2.13,
2.36,
2.53
]
},
"Guide|Requests come and go, and leave gaps. Here, ten gaps of 1 gigabyte are free.": {
"id": "infer-9-paging/2c921a74bd",
"d": 5.12,
"s": [
0.0,
0.53,
0.77,
1.0,
1.48,
1.71,
1.95,
2.62,
3.11,
3.35,
3.66,
3.84,
4.09,
4.63,
4.82
]
},
"Asker|A new request needs one piece of 2.7 gigabytes. Does it fit?": {
"id": "infer-9-paging/9b91210735",
"d": 5.48,
"s": [
0.0,
0.22,
0.43,
1.01,
1.37,
1.66,
1.94,
2.16,
3.24,
4.35,
4.73,
5.01
]
},
"Guide|No. No single gap is large enough. That is external fragmentation.": {
"id": "infer-9-paging/26e76f6079",
"d": 5.16,
"s": [
0.0,
0.98,
1.24,
1.69,
1.95,
2.15,
2.53,
3.24,
3.49,
3.68,
4.23
]
},
"Guide|The operating system of a computer has an answer to this, and PagedAttention uses it. Divide the memory into small blocks, of 16 tokens each.": {
"id": "infer-9-paging/8e2049766f",
"d": 9.24,
"s": [
0.0,
0.18,
0.77,
1.19,
1.36,
1.54,
2.08,
2.31,
2.49,
2.79,
2.97,
3.44,
3.68,
4.57,
4.93,
5.48,
5.91,
6.1,
6.53,
6.84,
7.14,
7.76,
7.94,
8.44,
8.93
]
},
"Guide|A request gets a block only when it needs one, and any free block will do.": {
"id": "infer-9-paging/9cf728cf8f",
"d": 4.22,
"s": [
0.0,
0.17,
0.62,
0.9,
1.07,
1.35,
1.69,
1.91,
2.08,
2.37,
2.82,
3.04,
3.27,
3.49,
3.77,
4.0
]
},
"Guide|A block table records which blocks belong to the request, and in what order.": {
"id": "infer-9-paging/bc5066eac0",
"d": 4.37,
"s": [
0.0,
0.18,
0.47,
0.89,
1.3,
1.6,
1.95,
2.3,
2.48,
2.66,
3.37,
3.61,
3.78,
4.02
]
},
"Guide|The request of 300 tokens takes 19 blocks, and wastes 4 places. Before, it wasted 7,892.": {
"id": "infer-9-paging/e72c0363aa",
"d": 8.64,
"s": [
0.0,
0.19,
0.69,
0.87,
1.56,
2.06,
2.43,
2.93,
3.56,
3.81,
4.24,
4.49,
5.38,
5.95,
6.12,
6.58
]
},
"Guide|So the same memory holds several times as many requests. A larger batch means more throughput.": {
"id": "infer-9-paging/a36e054206",
"d": 5.87,
"s": [
0.0,
0.25,
0.44,
0.75,
1.19,
1.63,
2.07,
2.45,
2.64,
2.96,
3.9,
4.09,
4.52,
4.82,
5.13,
5.38
]
},
"Guide|To see the blocks counted, press Show the math.": {
"id": "infer-9-paging/8517b9c46f",
"d": 2.56,
"s": [
0.0,
0.17,
0.35,
0.52,
0.87,
1.57,
1.86,
2.09,
2.27
]
},
"Guide|Many requests begin with the same tokens: a long system prompt, or a shared document.": {
"id": "infer-9-paging/ad594c7ce7",
"d": 5.65,
"s": [
0.0,
0.31,
0.87,
1.24,
1.49,
1.68,
1.99,
2.73,
2.92,
3.17,
3.6,
4.29,
4.47,
4.66,
4.97
]
},
"Guide|The keys and values of that beginning are the same too, because a token looks only at what came before it.": {
"id": "infer-9-paging/098ee99104",
"d": 6.12,
"s": [
0.0,
0.18,
0.43,
0.67,
1.1,
1.29,
1.53,
2.02,
2.2,
2.39,
2.69,
3.12,
3.49,
3.67,
4.1,
4.41,
4.78,
4.96,
5.2,
5.51,
5.88
]
},
"Guide|So both block tables can point to the same blocks. Each request gets blocks of its own only from where they differ. This is prefix caching.": {
"id": "infer-9-paging/39ac83f0fd",
"d": 8.55,
"s": [
0.0,
0.22,
0.49,
0.76,
1.19,
1.41,
1.73,
1.9,
2.06,
2.33,
3.03,
3.28,
3.78,
4.1,
4.48,
4.67,
4.92,
5.17,
5.55,
5.86,
6.11,
6.36,
7.06,
7.33,
7.54,
8.08
]
},
"Guide|With 4,000 shared tokens and 50 new ones, only the 50 are prefilled.": {
"id": "infer-9-paging/2a788b66e3",
"d": 4.8,
"s": [
0.0,
0.25,
0.98,
1.29,
1.78,
2.03,
2.4,
2.58,
3.14,
3.51,
3.69,
4.06,
4.25
]
},
"Guide|The server compares the new prompt block by block, from the start. The first difference ends the match.": {
"id": "infer-9-paging/7285cb0d1c",
"d": 5.91,
"s": [
0.0,
0.18,
0.48,
0.96,
1.14,
1.32,
1.74,
2.04,
2.28,
2.81,
3.11,
3.29,
4.03,
4.22,
4.53,
5.03,
5.35,
5.53
]
},
"Asker|Someone writes today's date at the very start of the prompt. How much can be reused?": {
"id": "infer-9-paging/e326f94980",
"d": 5.55,
"s": [
0.0,
0.43,
0.81,
1.24,
1.55,
1.74,
1.92,
2.24,
2.61,
2.79,
2.98,
3.8,
4.09,
4.45,
4.74,
4.96
]
},
"Guide|Nothing. Every later token has looked at the date.": {
"id": "infer-9-paging/f3220b7863",
"d": 3.31,
"s": [
0.0,
1.09,
1.37,
1.71,
2.11,
2.34,
2.62,
2.79,
2.97
]
},
"Guide|So what varies between requests goes at the end of the prompt.": {
"id": "infer-9-paging/513a22e7bd",
"d": 3.39,
"s": [
0.0,
0.23,
0.46,
0.8,
1.21,
1.72,
2.01,
2.18,
2.36,
2.59,
2.76,
2.93
]
},
"Asker|Why does paging raise throughput, though no step becomes faster?": {
"id": "infer-9-paging/40baebf93c",
"d": 3.99,
"s": [
0.0,
0.27,
0.54,
1.08,
1.42,
2.16,
2.43,
2.7,
3.04,
3.52
]
},
"Guide|The memory that is no longer wasted holds more requests, so the batch is larger.": {
"id": "infer-9-paging/9a8ba6fe66",
"d": 4.97,
"s": [
0.0,
0.18,
0.61,
0.85,
1.03,
1.27,
1.64,
2.12,
2.55,
2.79,
3.58,
3.82,
4.0,
4.3,
4.49
]
},
"Guide|Blocks are given out only when they are needed. What if all of them are taken?": {
"id": "infer-9-paging/1ca066f150",
"d": 4.39,
"s": [
0.0,
0.35,
0.52,
0.87,
1.1,
1.45,
1.68,
1.92,
2.09,
2.82,
3.04,
3.21,
3.38,
3.55,
3.77,
3.94
]
},
"Guide|To see how a match is found, press Show the math.": {
"id": "infer-9-paging/a1028c12bf",
"d": 2.56,
"s": [
0.0,
0.16,
0.32,
0.53,
0.69,
0.96,
1.12,
1.65,
1.92,
2.13,
2.29
]
},
"Guide|The math of this story is under Show the math.": {
"id": "infer-9-paging/3a03a95513",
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
