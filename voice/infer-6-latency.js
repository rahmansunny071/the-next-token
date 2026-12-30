window.VOICE=Object.assign(window.VOICE||{},{
"Guide|Someone sends a question, and for a while nothing appears.": {
"id": "infer-6-latency/6a0b7649de",
"d": 3.29,
"s": [
0.0,
0.4,
0.74,
0.91,
1.64,
1.87,
2.1,
2.27,
2.55,
2.89
]
},
"Guide|This wait is the time to first token, TTFT. A user feels it as dead time.": {
"id": "infer-6-latency/9b2db4716e",
"d": 5.4,
"s": [
0.0,
0.26,
0.59,
0.78,
0.98,
1.31,
1.5,
1.83,
2.55,
3.52,
3.71,
4.04,
4.36,
4.56,
4.75,
5.01
]
},
"Guide|It is made of the queue, and then prefill. So it grows with the length of the prompt.": {
"id": "infer-6-latency/92adeaf7ff",
"d": 4.76,
"s": [
0.0,
0.17,
0.34,
0.63,
0.8,
0.97,
1.43,
1.66,
1.89,
2.67,
2.88,
3.04,
3.36,
3.58,
3.74,
4.01,
4.17,
4.33
]
},
"Guide|Then the answer flows. The gap between one token and the next is the time per output token, TPOT.": {
"id": "infer-6-latency/50edfeed08",
"d": 6.59,
"s": [
0.0,
0.29,
0.51,
0.88,
1.71,
1.9,
2.15,
2.59,
2.85,
3.29,
3.55,
3.74,
4.12,
4.31,
4.5,
4.82,
5.01,
5.45,
6.15
]
},
"Guide|It comes from decode: the bytes that a step reads, over the bandwidth.": {
"id": "infer-6-latency/dec852125b",
"d": 4.03,
"s": [
0.0,
0.17,
0.45,
0.73,
1.34,
1.51,
1.85,
2.07,
2.24,
2.52,
3.02,
3.3,
3.47
]
},
"Guide|A person reads about five tokens a second. That is 200 milliseconds for each token.": {
"id": "infer-6-latency/84c52564ba",
"d": 5.63,
"s": [
0.0,
0.17,
0.51,
0.8,
1.14,
1.43,
1.89,
2.06,
2.84,
3.09,
3.27,
3.89,
4.64,
4.89,
5.14
]
},
"Guide|Faster than that, the text waits for the reader. Slower, and the reader waits for the text.": {
"id": "infer-6-latency/fe53583e10",
"d": 5.1,
"s": [
0.0,
0.33,
0.55,
0.99,
1.15,
1.48,
1.81,
2.02,
2.19,
2.84,
3.38,
3.59,
3.75,
4.02,
4.34,
4.56,
4.72
]
},
"Guide|Take an answer of 500 tokens, with 0.7 seconds to the first token, and a gap of 40 milliseconds.": {
"id": "infer-6-latency/18a155ea78",
"d": 7.79,
"s": [
0.0,
0.31,
0.49,
0.8,
0.99,
1.73,
2.47,
2.72,
3.89,
4.39,
4.57,
4.76,
5.07,
5.75,
5.99,
6.18,
6.43,
6.61,
6.98
]
},
"Asker|Which part takes most of the time?": {
"id": "infer-6-latency/913ddb3392",
"d": 2.05,
"s": [
0.0,
0.3,
0.6,
0.96,
1.33,
1.51,
1.69
]
},
"Guide|The gaps. The whole answer takes 20.7 seconds, and 20 of those are TPOT.": {
"id": "infer-6-latency/b3b5dedb88",
"d": 5.76,
"s": [
0.0,
0.3,
1.22,
1.39,
1.68,
1.96,
2.31,
3.4,
4.09,
4.32,
4.72,
4.9,
5.18,
5.36
]
},
"Guide|To see the sum, press Show the math.": {
"id": "infer-6-latency/5fe2eff55a",
"d": 1.98,
"s": [
0.0,
0.18,
0.35,
0.53,
0.99,
1.28,
1.52,
1.69
]
},
"Guide|Throughput is counted for the machine: the output tokens per second, over all its users.": {
"id": "infer-6-latency/2bd1ca7678",
"d": 5.31,
"s": [
0.0,
0.43,
0.62,
1.11,
1.36,
1.54,
2.16,
2.35,
2.78,
3.27,
3.46,
4.14,
4.45,
4.63,
4.88
]
},
"Guide|Make the batch enormous, and throughput rises. But every user waits so long that they give up.": {
"id": "infer-6-latency/2f38012eed",
"d": 5.46,
"s": [
0.0,
0.3,
0.47,
0.77,
1.48,
1.72,
2.13,
2.92,
3.15,
3.44,
3.73,
4.08,
4.31,
4.54,
4.77,
5.0,
5.23
]
},
"Guide|Goodput counts only what also meets the latency targets.": {
"id": "infer-6-latency/885e2e8339",
"d": 3.52,
"s": [
0.0,
0.44,
0.88,
1.26,
1.51,
1.89,
2.2,
2.39,
2.95
]
},
"Guide|A machine that makes 800 tokens a second, with gaps of 400 milliseconds, has worse goodput than one that makes 500 inside a target of 150.": {
"id": "infer-6-latency/ae2331de00",
"d": 10.88,
"s": [
0.0,
0.19,
0.56,
0.81,
1.19,
1.88,
2.38,
2.56,
3.25,
3.5,
3.81,
4.0,
4.69,
5.69,
5.94,
6.19,
6.63,
6.88,
7.13,
7.38,
7.75,
8.5,
8.94,
9.13,
9.57,
9.75
]
},
"Guide|Latency is reported as percentiles, not averages. The median, p50, is what a typical request sees.": {
"id": "infer-6-latency/3c2e4710d8",
"d": 7.4,
"s": [
0.0,
0.62,
0.83,
1.45,
1.66,
2.7,
2.98,
3.99,
4.17,
4.81,
5.58,
5.75,
5.99,
6.17,
6.64,
7.11
]
},
"Guide|p99 marks the slowest 1%. That is what users remember.": {
"id": "infer-6-latency/f7e3b93ded",
"d": 4.93,
"s": [
0.0,
0.99,
1.38,
1.58,
2.11,
3.22,
3.48,
3.68,
3.94,
4.34
]
},
"Asker|One action needs 100 calls, and waits for all of them. How likely is it that at least one is among the slowest 1%?": {
"id": "infer-6-latency/8696b75d3f",
"d": 8.79,
"s": [
0.0,
0.28,
0.7,
1.05,
1.81,
2.44,
2.72,
3.14,
3.41,
3.62,
3.83,
4.5,
4.77,
5.24,
5.44,
5.64,
5.91,
6.11,
6.44,
6.71,
6.91,
7.25,
7.45,
7.99
]
},
"Guide|63%. In a chain of many calls, the rare slow case becomes the common experience.": {
"id": "infer-6-latency/4c82b39c2a",
"d": 6.23,
"s": [
0.0,
1.66,
1.85,
2.03,
2.39,
2.58,
2.88,
3.43,
3.61,
3.86,
4.16,
4.46,
4.89,
5.07,
5.44
]
},
"Guide|To see how 1% becomes 63%, press Show the math.": {
"id": "infer-6-latency/8d8faef189",
"d": 3.95,
"s": [
0.0,
0.18,
0.35,
0.59,
1.24,
1.65,
2.95,
3.24,
3.48,
3.65
]
},
"Guide|Say that five requests arrive every second, and each one stays for eight seconds.": {
"id": "infer-6-latency/3f04afcf4e",
"d": 4.84,
"s": [
0.0,
0.25,
0.49,
0.8,
1.35,
1.72,
2.02,
2.7,
2.94,
3.19,
3.43,
3.8,
4.05,
4.29
]
},
"Guide|Then 40 are there at once, and the cache must have room for 40 sequences.": {
"id": "infer-6-latency/89067c07b1",
"d": 4.33,
"s": [
0.0,
0.23,
0.59,
0.76,
0.99,
1.17,
1.7,
1.93,
2.11,
2.34,
2.63,
2.87,
3.1,
3.34,
3.69
]
},
"Asker|Which of the two waits does a longer prompt make longer?": {
"id": "infer-6-latency/51564e48bb",
"d": 3.31,
"s": [
0.0,
0.32,
0.51,
0.7,
0.89,
1.27,
1.53,
1.72,
2.1,
2.54,
2.86
]
},
"Guide|The time to first token. Prefill has more to read.": {
"id": "infer-6-latency/aa0d2b3f73",
"d": 3.43,
"s": [
0.0,
0.19,
0.51,
0.7,
1.02,
1.86,
2.34,
2.61,
2.89,
3.09
]
},
"Guide|Many requests are there at once. Who gets a place in the batch, and when?": {
"id": "infer-6-latency/0f55dac583",
"d": 4.05,
"s": [
0.0,
0.29,
0.81,
0.98,
1.21,
1.38,
2.05,
2.19,
2.44,
2.59,
2.88,
3.03,
3.17,
3.61,
3.81
]
},
"Guide|To see this law by its name, press Show the math.": {
"id": "infer-6-latency/5d412aa25c",
"d": 2.71,
"s": [
0.0,
0.17,
0.35,
0.58,
0.75,
0.98,
1.21,
1.73,
2.02,
2.25,
2.42
]
},
"Guide|The math of this story is under Show the math.": {
"id": "infer-6-latency/3a03a95513",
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
