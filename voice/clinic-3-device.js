window.VOICE=Object.assign(window.VOICE||{},{
"Guide|Tokens per second fall by ten times or more, with nothing else changed.": {
"id": "clinic-3-device/d2405193d9",
"d": 4.31,
"s": [
0.0,
0.49,
0.67,
1.09,
1.34,
1.58,
1.82,
2.19,
2.37,
2.85,
3.1,
3.46,
3.7
]
},
"Asker|What do you check first?": {
"id": "clinic-3-device/ec216f48ed",
"d": 1.6,
"s": [
0.0,
0.3,
0.53,
0.76,
1.14
]
},
"Guide|The likely cause: swap. Part of the model was moved to disk, and every decode pass has to touch every weight.": {
"id": "clinic-3-device/27d71dbef0",
"d": 7.08,
"s": [
0.0,
0.21,
0.71,
1.28,
2.03,
2.34,
2.53,
2.71,
3.09,
3.34,
3.65,
3.84,
4.4,
4.65,
4.96,
5.4,
5.65,
5.9,
6.08,
6.4,
6.71
]
},
"Guide|The check: watch swap while generating.": {
"id": "clinic-3-device/78de0bf4aa",
"d": 2.33,
"s": [
0.0,
0.17,
0.7,
0.99,
1.28,
1.57
]
},
"Guide|The fix: fit the whole working set in memory. Use a smaller model, fewer bits, a shorter context, or fewer streams.": {
"id": "clinic-3-device/012ac810b1",
"d": 7.21,
"s": [
0.0,
0.17,
0.67,
0.9,
1.06,
1.34,
1.68,
1.9,
2.07,
2.84,
3.07,
3.25,
3.6,
4.18,
4.47,
4.99,
5.17,
5.52,
6.28,
6.45,
6.74
]
},
"Guide|The first minute is fast, and a long session is slow.": {
"id": "clinic-3-device/86ea04c7ee",
"d": 3.05,
"s": [
0.0,
0.18,
0.47,
0.82,
1.0,
1.53,
1.76,
1.94,
2.17,
2.52,
2.7
]
},
"Guide|The likely cause: thermal throttling. The chip slows itself down when it gets hot.": {
"id": "clinic-3-device/3b8a2b5f89",
"d": 4.97,
"s": [
0.0,
0.2,
0.67,
1.2,
1.6,
2.58,
2.75,
3.03,
3.36,
3.75,
4.03,
4.25,
4.42,
4.69
]
},
"Guide|The check: measure after 5 to 10 minutes of load.": {
"id": "clinic-3-device/2babc637d7",
"d": 2.97,
"s": [
0.0,
0.18,
0.71,
1.01,
1.3,
1.6,
1.78,
2.02,
2.43,
2.61
]
},
"Guide|Turning on the neural processor improved time to first token, and not tokens per second.": {
"id": "clinic-3-device/8dd567c60f",
"d": 5.46,
"s": [
0.0,
0.38,
0.57,
0.76,
1.21,
1.71,
2.22,
2.54,
2.73,
3.05,
3.75,
4.0,
4.25,
4.76,
4.95
]
},
"Guide|This is not a bug. It added compute. Prefill wanted compute.": {
"id": "clinic-3-device/8c062c713f",
"d": 4.67,
"s": [
0.0,
0.25,
0.43,
0.68,
0.86,
1.49,
1.72,
2.1,
3.09,
3.57,
4.05
]
},
"Guide|Plain decode wanted bandwidth, and every processor reads the same memory.": {
"id": "clinic-3-device/aca6f888c8",
"d": 4.69,
"s": [
0.0,
0.4,
0.86,
1.32,
2.18,
2.45,
2.78,
3.31,
3.64,
3.83,
4.16
]
},
"Guide|A mixture-of-experts model should be fast, and will not load.": {
"id": "clinic-3-device/26af024d4d",
"d": 3.56,
"s": [
0.0,
0.18,
1.23,
1.58,
1.81,
1.99,
2.51,
2.75,
2.98,
3.21
]
},
"Guide|The likely cause: sparsity saves bytes read per token, and saves no memory. Every stored parameter must be resident.": {
"id": "clinic-3-device/94cbb28490",
"d": 7.57,
"s": [
0.0,
0.19,
0.63,
1.13,
1.69,
2.07,
2.44,
2.69,
2.88,
3.57,
3.82,
4.2,
4.45,
5.27,
5.57,
5.94,
6.48,
6.79,
6.97
]
},
"Guide|Eight streams give three times the speed of one, not eight.": {
"id": "clinic-3-device/26a1e671fe",
"d": 3.22,
"s": [
0.0,
0.24,
0.67,
0.91,
1.15,
1.52,
1.7,
2.01,
2.19,
2.67,
2.92
]
},
"Guide|The likely cause: the chip ran out of arithmetic. Low-bit weights bring more arithmetic per byte read.": {
"id": "clinic-3-device/a230ed5096",
"d": 6.17,
"s": [
0.0,
0.18,
0.6,
1.08,
1.26,
1.56,
1.8,
2.04,
2.22,
3.2,
3.66,
4.06,
4.39,
4.65,
5.31,
5.51,
5.84
]
},
"Guide|So a small chip saturates at a small batch.": {
"id": "clinic-3-device/94a8161d37",
"d": 2.37,
"s": [
0.0,
0.21,
0.37,
0.63,
0.89,
1.47,
1.63,
1.79,
2.05
]
}
});
