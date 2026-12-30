window.VOICE=Object.assign(window.VOICE||{},{
"Guide|After quantising, benchmarks hold, and arithmetic or code gets worse.": {
"id": "clinic-2-tokens/551ac66929",
"d": 4.57,
"s": [
0.0,
0.31,
1.25,
1.94,
2.56,
2.81,
3.44,
3.63,
3.94,
4.25
]
},
"Asker|What do you check first?": {
"id": "clinic-2-tokens/ec216f48ed",
"d": 1.6,
"s": [
0.0,
0.3,
0.53,
0.76,
1.14
]
},
"Guide|The likely cause: the damage is uneven, and averages hide it.": {
"id": "clinic-2-tokens/4f03677b98",
"d": 3.95,
"s": [
0.0,
0.18,
0.62,
1.11,
1.29,
1.73,
1.91,
2.59,
2.84,
3.39,
3.7
]
},
"Guide|The check: evaluate on your own task, not only on a general benchmark.": {
"id": "clinic-2-tokens/b4b052ec28",
"d": 4.33,
"s": [
0.0,
0.17,
0.67,
1.22,
1.39,
1.61,
1.83,
2.33,
2.55,
2.89,
3.05,
3.22,
3.72
]
},
"Guide|After quantising, one layer's output is garbage.": {
"id": "clinic-2-tokens/0f98ac6254",
"d": 3.33,
"s": [
0.0,
0.34,
1.36,
1.63,
2.04,
2.51,
2.72
]
},
"Guide|The likely cause: an outlier set the scale for a whole matrix, so every other weight was rounded to almost nothing.": {
"id": "clinic-2-tokens/4f0fb1d50d",
"d": 7.06,
"s": [
0.0,
0.18,
0.61,
1.11,
1.29,
1.78,
2.03,
2.21,
2.58,
2.82,
3.01,
3.32,
4.11,
4.36,
4.67,
4.91,
5.22,
5.46,
5.96,
6.14,
6.63
]
},
"Guide|The fix: use finer groups for the scales, or clip the outlier.": {
"id": "clinic-2-tokens/3acb0c0f89",
"d": 3.75,
"s": [
0.0,
0.17,
0.68,
0.91,
1.25,
1.59,
1.82,
1.99,
2.62,
2.79,
3.07,
3.24
]
},
"Guide|The quantised model is smaller, and no faster.": {
"id": "clinic-2-tokens/66404b856c",
"d": 2.92,
"s": [
0.0,
0.19,
0.81,
1.18,
1.37,
1.99,
2.24,
2.49
]
},
"Guide|The likely cause: the serving code dequantises to 16 bits once, at load time. The bytes read per step did not change.": {
"id": "clinic-2-tokens/204451aa2b",
"d": 7.79,
"s": [
0.0,
0.19,
0.64,
1.15,
1.34,
1.73,
2.05,
2.88,
3.07,
3.58,
3.9,
4.48,
4.67,
4.99,
5.7,
5.86,
6.19,
6.41,
6.58,
6.85,
7.07,
7.29
]
},
"Guide|The quantised model is fine on the calibration inputs, and worse on real ones.": {
"id": "clinic-2-tokens/1f4978d9f9",
"d": 5.12,
"s": [
0.0,
0.2,
0.85,
1.25,
1.44,
1.77,
1.97,
2.17,
2.95,
3.68,
3.94,
4.2,
4.4,
4.73
]
},
"Guide|The likely cause: the calibration data did not resemble real use, so the scales were fitted to the wrong ranges.": {
"id": "clinic-2-tokens/40a89385de",
"d": 7.17,
"s": [
0.0,
0.19,
0.64,
1.15,
1.34,
2.11,
2.5,
2.75,
3.01,
3.58,
3.9,
4.42,
4.67,
4.86,
5.31,
5.5,
5.89,
6.08,
6.27,
6.53
]
},
"Guide|The same phrase is repeated until the output limit.": {
"id": "clinic-2-tokens/712534d0df",
"d": 3.16,
"s": [
0.0,
0.2,
0.53,
0.92,
1.12,
1.64,
2.04,
2.24,
2.7
]
},
"Guide|The likely cause: greedy decoding, or a very low temperature, on open-ended text.": {
"id": "clinic-2-tokens/6b8e6cb392",
"d": 5.38,
"s": [
0.0,
0.19,
0.62,
1.11,
1.48,
2.29,
2.47,
2.66,
2.97,
3.21,
4.08,
4.26,
4.94
]
},
"Guide|The fix: use the sampling settings that the model's makers recommend, and cap the output length.": {
"id": "clinic-2-tokens/faf02f40fa",
"d": 5.72,
"s": [
0.0,
0.19,
0.75,
0.99,
1.18,
1.68,
2.11,
2.36,
2.55,
2.98,
3.42,
4.23,
4.47,
4.72,
4.91,
5.34
]
},
"Guide|The output turns into nonsense partway through.": {
"id": "clinic-2-tokens/4f0f20668e",
"d": 2.54,
"s": [
0.0,
0.19,
0.62,
0.93,
1.24,
1.73,
2.23
]
},
"Guide|The likely cause: a draw from the tail of the distribution. There was no top-p, or a temperature well above 1.": {
"id": "clinic-2-tokens/0ac07789ba",
"d": 7.08,
"s": [
0.0,
0.18,
0.61,
1.11,
1.29,
1.54,
1.84,
2.03,
2.33,
2.52,
2.7,
3.88,
4.12,
4.37,
4.61,
5.27,
5.45,
5.63,
6.24,
6.48,
6.78
]
},
"Guide|Temperature 0 gives slightly different answers on different runs.": {
"id": "clinic-2-tokens/b6ad4ec3fc",
"d": 3.93,
"s": [
0.0,
0.64,
1.09,
1.42,
1.93,
2.45,
2.83,
3.02,
3.54
]
},
"Guide|The likely cause: ties and rounding. Batching changes the order of the arithmetic, and the last decimal place moves.": {
"id": "clinic-2-tokens/afa7415353",
"d": 7.53,
"s": [
0.0,
0.2,
0.66,
1.18,
1.51,
1.78,
2.69,
3.13,
3.76,
3.95,
4.26,
4.45,
4.64,
5.52,
5.77,
5.96,
6.27,
6.78,
7.15
]
},
"Guide|Then two nearly equal logits swap places.": {
"id": "clinic-2-tokens/d78de6b914",
"d": 2.73,
"s": [
0.0,
0.27,
0.47,
0.87,
1.27,
1.8,
2.13
]
},
"Guide|A model that was fine in testing is worse when served.": {
"id": "clinic-2-tokens/5712101f11",
"d": 3.16,
"s": [
0.0,
0.19,
0.58,
0.84,
1.1,
1.42,
1.61,
2.06,
2.26,
2.51,
2.77
]
},
"Guide|The likely cause: the serving stack's default sampler differs from the one used in testing.": {
"id": "clinic-2-tokens/491a906c7e",
"d": 5.31,
"s": [
0.0,
0.2,
0.66,
1.18,
1.38,
1.77,
2.16,
2.62,
3.08,
3.48,
3.8,
4.0,
4.26,
4.59,
4.79
]
},
"Guide|Or the chat template differs.": {
"id": "clinic-2-tokens/4dee8bb2ff",
"d": 1.64,
"s": [
0.0,
0.19,
0.38,
0.69,
1.2
]
},
"Guide|Constrained decoding returns valid JSON, with a wrong or empty answer.": {
"id": "clinic-2-tokens/a645010867",
"d": 4.76,
"s": [
0.0,
0.74,
1.34,
1.81,
2.21,
3.02,
3.28,
3.48,
3.75,
3.95,
4.36
]
},
"Guide|The likely cause: the form was forced, and the model had not been heading for it.": {
"id": "clinic-2-tokens/88311c825e",
"d": 4.57,
"s": [
0.0,
0.17,
0.58,
1.04,
1.21,
1.5,
1.73,
2.31,
2.54,
2.72,
3.06,
3.29,
3.53,
3.76,
4.1,
4.33
]
},
"Guide|The fix: ask for the format in the prompt as well.": {
"id": "clinic-2-tokens/fc82ef0c82",
"d": 2.88,
"s": [
0.0,
0.17,
0.68,
0.9,
1.13,
1.3,
1.69,
1.86,
2.03,
2.43,
2.6
]
},
"Guide|Speculative decoding gives no speed-up, or a slow-down.": {
"id": "clinic-2-tokens/99856ef42d",
"d": 3.41,
"s": [
0.0,
0.72,
1.26,
1.56,
1.8,
2.46,
2.63,
2.81
]
},
"Guide|The likely cause: the acceptance rate is low for this kind of text, or the draft model is too large.": {
"id": "clinic-2-tokens/d0e2a70554",
"d": 6.08,
"s": [
0.0,
0.18,
0.6,
1.08,
1.26,
1.87,
2.17,
2.35,
2.59,
2.83,
3.07,
3.43,
3.61,
4.21,
4.39,
4.58,
4.94,
5.3,
5.48,
5.66
]
},
"Guide|The check: measure the acceptance rate, and the draft's cost.": {
"id": "clinic-2-tokens/41f97e2b3b",
"d": 3.37,
"s": [
0.0,
0.17,
0.69,
0.97,
1.14,
1.71,
2.23,
2.46,
2.63,
3.03
]
},
"Guide|Speculative decoding is faster alone, and slower under load.": {
"id": "clinic-2-tokens/3108ce10dd",
"d": 3.88,
"s": [
0.0,
0.76,
1.34,
1.53,
1.91,
2.55,
2.8,
3.18,
3.5
]
},
"Guide|The likely cause: it competes with batching for arithmetic that is no longer idle.": {
"id": "clinic-2-tokens/b549f36d50",
"d": 4.99,
"s": [
0.0,
0.19,
0.64,
1.15,
1.34,
1.86,
2.11,
2.56,
2.82,
3.46,
3.71,
3.9,
4.16,
4.54
]
},
"Guide|The fix: turn it off above some batch size.": {
"id": "clinic-2-tokens/ef605d3b87",
"d": 2.5,
"s": [
0.0,
0.18,
0.71,
0.95,
1.13,
1.31,
1.6,
1.84,
2.14
]
},
"Guide|With speculative decoding, the output differs from the target model's own.": {
"id": "clinic-2-tokens/99c3d5ba82",
"d": 4.22,
"s": [
0.0,
0.23,
0.94,
1.7,
1.88,
2.29,
2.64,
2.93,
3.11,
3.52,
3.93
]
},
"Guide|The likely cause: a bug, since the method is exact. Usually it is a cache that was not rolled back after a rejection.": {
"id": "clinic-2-tokens/6f3789fd68",
"d": 7.59,
"s": [
0.0,
0.18,
0.6,
1.08,
1.26,
1.74,
2.04,
2.22,
2.58,
2.76,
3.56,
4.08,
4.28,
4.47,
4.67,
4.93,
5.19,
5.45,
5.71,
6.1,
6.36,
6.68,
6.88
]
},
"Guide|Or the draft and the target have different sampling settings.": {
"id": "clinic-2-tokens/ef09b5fabf",
"d": 3.26,
"s": [
0.0,
0.18,
0.36,
0.73,
0.97,
1.15,
1.57,
1.81,
2.3,
2.78
]
}
});
