window.VOICE=Object.assign(window.VOICE||{},{
"Guide|With a KV cache, the first token is right, and the rest are nonsense.": {
"id": "clinic-1-cache/8f5abf33ec",
"d": 4.14,
"s": [
0.0,
0.23,
0.4,
0.75,
1.21,
1.38,
1.67,
2.07,
2.24,
2.76,
2.99,
3.16,
3.45,
3.62
]
},
"Asker|What do you check first?": {
"id": "clinic-1-cache/ec216f48ed",
"d": 1.6,
"s": [
0.0,
0.3,
0.53,
0.76,
1.14
]
},
"Guide|The likely cause: the new token's position was taken as 0, and not as the number of tokens already cached.": {
"id": "clinic-1-cache/1656ecb533",
"d": 6.87,
"s": [
0.0,
0.19,
0.63,
1.13,
1.32,
1.51,
2.02,
2.52,
2.77,
3.21,
3.4,
4.1,
4.35,
4.6,
4.79,
4.98,
5.36,
5.55,
6.05,
6.49
]
},
"Guide|A conversation's second turn ignores an edit to its first.": {
"id": "clinic-1-cache/b008c8a385",
"d": 3.73,
"s": [
0.0,
0.2,
1.09,
1.56,
1.83,
2.31,
2.51,
2.85,
3.05,
3.33
]
},
"Guide|The likely cause: the cache for the old text was reused. A cache is valid only for the exact token ids it was built from.": {
"id": "clinic-1-cache/9842ca0980",
"d": 7.91,
"s": [
0.0,
0.19,
0.62,
1.11,
1.3,
1.54,
1.79,
1.97,
2.28,
2.65,
2.9,
3.71,
3.9,
4.15,
4.34,
4.72,
5.09,
5.34,
5.53,
5.97,
6.41,
6.79,
6.97,
7.22,
7.54
]
},
"Guide|The fix: invalidate everything after the first changed token.": {
"id": "clinic-1-cache/5d79dde76c",
"d": 3.75,
"s": [
0.0,
0.18,
0.74,
1.42,
1.91,
2.22,
2.4,
2.71,
3.26
]
},
"Guide|Memory climbs until the process is killed.": {
"id": "clinic-1-cache/8d5af26d14",
"d": 2.6,
"s": [
0.0,
0.47,
0.93,
1.33,
1.53,
2.0,
2.2
]
},
"Guide|The likely cause: caches of finished requests were never freed, or nothing limits the total tokens resident.": {
"id": "clinic-1-cache/e70f2f3408",
"d": 6.76,
"s": [
0.0,
0.2,
0.65,
1.17,
1.56,
1.76,
2.21,
2.8,
2.99,
3.32,
3.9,
4.1,
4.49,
4.94,
5.14,
5.59,
6.11
]
},
"Guide|Throughput falls as conversations get longer.": {
"id": "clinic-1-cache/afae51a236",
"d": 2.73,
"s": [
0.0,
0.49,
0.84,
1.05,
1.96,
2.24
]
},
"Guide|This is not a bug. The cache has overtaken the weights in bytes read per step.": {
"id": "clinic-1-cache/c86ab90a65",
"d": 4.86,
"s": [
0.0,
0.25,
0.43,
0.68,
0.86,
1.49,
1.68,
1.94,
2.19,
2.89,
3.08,
3.46,
3.66,
4.04,
4.29,
4.48
]
},
"Guide|The fix: shrink the cache. Use fewer key and value heads, an 8-bit cache, or a shorter context.": {
"id": "clinic-1-cache/8108e1f35f",
"d": 6.21,
"s": [
0.0,
0.18,
0.73,
1.09,
1.28,
1.9,
2.14,
2.44,
2.63,
2.87,
3.23,
3.78,
3.96,
4.39,
4.87,
5.05,
5.24,
5.6
]
},
"Guide|p50 latency is fine, and p99 is terrible.": {
"id": "clinic-1-cache/a7d0d3942a",
"d": 3.8,
"s": [
0.0,
0.56,
1.12,
1.31,
1.87,
2.12,
3.05,
3.24
]
},
"Guide|The likely cause: other requests' prefills are stalling the decode batch.": {
"id": "clinic-1-cache/bbf6de026b",
"d": 4.25,
"s": [
0.0,
0.2,
0.65,
1.18,
1.44,
2.02,
2.55,
2.74,
3.2,
3.4,
3.85
]
},
"Guide|The fix: lower the chunk size of chunked prefill, or separate prefill from decode.": {
"id": "clinic-1-cache/21cd715329",
"d": 5.29,
"s": [
0.0,
0.19,
0.77,
1.1,
1.29,
1.68,
2.0,
2.19,
2.65,
3.36,
3.55,
4.0,
4.45,
4.77
]
},
"Guide|Time per token rises steadily over a minute, with no new traffic.": {
"id": "clinic-1-cache/37f78b6a30",
"d": 4.12,
"s": [
0.0,
0.31,
0.49,
0.92,
1.35,
1.84,
2.15,
2.34,
2.95,
3.2,
3.44,
3.63
]
},
"Guide|The likely cause: the running sequences are getting longer, so the cache read per step is growing.": {
"id": "clinic-1-cache/e918a878bc",
"d": 5.85,
"s": [
0.0,
0.19,
0.65,
1.17,
1.36,
1.75,
2.4,
2.6,
2.99,
3.64,
3.9,
4.09,
4.35,
4.61,
4.81,
5.13,
5.33
]
},
"Guide|Requests fail in the middle of an answer.": {
"id": "clinic-1-cache/edcefb9cd2",
"d": 2.09,
"s": [
0.0,
0.5,
0.77,
0.94,
1.1,
1.43,
1.6,
1.76
]
},
"Guide|The likely cause: admission counted sequences, and not tokens. The batch fitted when admitted, and outgrew memory.": {
"id": "clinic-1-cache/1698a78769",
"d": 7.02,
"s": [
0.0,
0.19,
0.62,
1.12,
1.61,
2.11,
2.98,
3.23,
3.47,
4.35,
4.52,
4.79,
5.11,
5.33,
5.98,
6.2,
6.58
]
},
"Guide|Throughput is far below the arithmetic.": {
"id": "clinic-1-cache/1de6c97a44",
"d": 2.2,
"s": [
0.0,
0.45,
0.65,
0.9,
1.29,
1.49
]
},
"Guide|The likely cause: the batch is rarely full.": {
"id": "clinic-1-cache/6439f90c41",
"d": 2.58,
"s": [
0.0,
0.19,
0.65,
1.16,
1.36,
1.68,
1.87,
2.26
]
},
"Guide|The check: look at the average batch size before anything else.": {
"id": "clinic-1-cache/7f6ef8f2a1",
"d": 3.43,
"s": [
0.0,
0.18,
0.72,
0.96,
1.14,
1.33,
1.75,
2.05,
2.35,
2.71,
3.13
]
},
"Guide|Long prompts never start.": {
"id": "clinic-1-cache/bf30ebc347",
"d": 1.58,
"s": [
0.0,
0.26,
0.79,
1.12
]
},
"Guide|The likely cause: a shortest-first queue under steady load.": {
"id": "clinic-1-cache/4771de0423",
"d": 3.43,
"s": [
0.0,
0.19,
0.64,
1.14,
1.34,
2.1,
2.35,
2.67,
3.05
]
},
"Guide|The fix: add an age limit, after which a request goes to the front.": {
"id": "clinic-1-cache/b5590de423",
"d": 3.97,
"s": [
0.0,
0.17,
0.66,
0.83,
0.99,
1.27,
1.82,
2.09,
2.37,
2.54,
2.98,
3.25,
3.42,
3.58
]
},
"Guide|The prefix cache's hit rate is near zero, with a long shared system prompt.": {
"id": "clinic-1-cache/19f3725c63",
"d": 4.46,
"s": [
0.0,
0.18,
0.65,
1.01,
1.25,
1.55,
1.72,
1.96,
2.62,
2.85,
3.03,
3.27,
3.57,
3.98
]
},
"Guide|The likely cause: something at the very start differs between requests. It can be a date, a request id, or a user's name.": {
"id": "clinic-1-cache/aa14a2470d",
"d": 7.47,
"s": [
0.0,
0.19,
0.62,
1.11,
1.54,
1.73,
1.91,
2.22,
2.59,
2.96,
3.39,
4.33,
4.49,
4.7,
4.85,
5.01,
5.48,
5.64,
6.06,
6.53,
6.68,
6.84,
7.15
]
},
"Guide|The fix: move everything that varies to the end of the prompt.": {
"id": "clinic-1-cache/8eea5295fa",
"d": 3.29,
"s": [
0.0,
0.17,
0.68,
0.91,
1.36,
1.59,
1.93,
2.1,
2.27,
2.49,
2.66,
2.83
]
},
"Guide|A multi-turn conversation prefills from scratch every turn.": {
"id": "clinic-1-cache/ca763f8820",
"d": 3.88,
"s": [
0.0,
0.21,
0.92,
1.76,
2.33,
2.68,
3.18,
3.53
]
},
"Guide|The likely cause: the earlier turns are re-rendered slightly differently each time, by one space or one line break.": {
"id": "clinic-1-cache/8eef3801d9",
"d": 7.21,
"s": [
0.0,
0.2,
0.67,
1.21,
1.42,
1.75,
2.09,
2.29,
2.9,
3.44,
4.11,
4.38,
4.99,
5.26,
5.53,
5.93,
6.13,
6.4,
6.74
]
},
"Guide|The token ids must be identical.": {
"id": "clinic-1-cache/9f8827ee77",
"d": 2.28,
"s": [
0.0,
0.19,
0.63,
1.01,
1.33,
1.52
]
},
"Guide|The prefix cache's hit rate collapses under load.": {
"id": "clinic-1-cache/f38f64c591",
"d": 2.75,
"s": [
0.0,
0.18,
0.66,
1.02,
1.26,
1.56,
2.09,
2.39
]
},
"Guide|The likely cause: stored prefixes are being dropped to make room for running sequences, then recomputed.": {
"id": "clinic-1-cache/27f73aefa6",
"d": 6.42,
"s": [
0.0,
0.19,
0.64,
1.14,
1.53,
2.16,
2.35,
2.67,
3.05,
3.24,
3.56,
3.81,
4.07,
4.45,
5.34,
5.59
]
},
"Guide|The fix: more memory, or fewer distinct prefixes.": {
"id": "clinic-1-cache/650c388195",
"d": 3.22,
"s": [
0.0,
0.18,
0.7,
0.94,
1.58,
1.76,
2.05,
2.58
]
}
});
