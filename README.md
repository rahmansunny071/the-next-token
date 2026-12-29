# LLM playground

First samples of the interactive, narrated way to learn LLMs from the `llm-fundamentals-lab` chapters.
Open `index.html` in a browser. No server and no install are needed.

Pick a story and it plays by itself: messages type and send themselves, replies stream in, dials move, and the page scrolls down to follow.
After a reload the story waits at the same topic behind a Play button, because browsers allow no sound until you click or press a key.
The outline on the left lists every topic. Click one to jump back or forward, and the story plays on from there. A `topic:` line in a scene script adds an entry.
Scroll up, press the space bar or press Pause and it waits. The questions carry on after a few seconds whether you pick an answer or not.

## The samples

The two opening scenes play as one continuous story. The inference scene is a story of its own.

| Sample | What it shows | Taken from |
| --- | --- | --- |
| Opening, scene 1: A conversation | A message typed and sent, a reply that streams in, a conversation across three exchanges | Chapter 4, "Single-turn and multi-turn data"; chapter 7, "The whole path of a request" |
| Opening, scene 2: The next token | The stream slowed down to one token and its probability; drawing the third token on a line from 0 to 1; the reply's probability as a product | Chapter 3, section 1; chapter 5, sections 2.2 and 2.3; chapter 7, section 8 |
| Inference: Why the bottlenecks differ | The cook and the porter; one weight at a time; what the cache saves; then 32 requests sharing one porter, with one box of cache for each. At the end, dials for the number of requests, tokens per request, compute and memory bandwidth, in decode or prefill | Chapter 7, sections 2, 3 and 5 |

## What is real and what is a stand-in

- **Every example and number is the chapters'.** The conversation is chapter 4's ("Capital of France?", "Paris."). "Use a mutex" with 0.40, 0.90 and 0.20, and the line with mutex 0.20, lock 0.50, thread 0.30 and the random number 0.15, are chapter 5's. The cook and the porter numbers are computed from chapter 7's formulas and match its tables.
- **The cook and the porter keep the true proportion** between the two times; only the length of a step is stretched so that you can see it. The numbers flowing through the chip are made up.
- **No model runs in the page.** Both sides of the conversation are scripted.
- **The voice is recorded** with Kokoro, an open voice model (Apache-2.0), one mp3 per line in `voice/`. The highlighted word is an estimate within each sentence. After you change a spoken line, record it with `tools/voice.py`; until then that line is silent and passes at reading pace.

## Files

- `scripts/` one file per scene. The scene is plain text inside the file: read and mark these up.
- `engine.js` plays a script. The line formats are listed at its top.
- `pictures/` the animated pictures: `film.js` is the drawing kit, `opening.js` and `bottlenecks.js` draw the stories. A line starting with `~` in a scene script plays a picture's action at a chosen word.
- `widgets/kitchen.js` the chapter 7 formulas, and the dials to play with at the end of the cook and the porter.
- `voice/` the recordings, and `lines.js` with the start time of each word
- `tools/voice.py` records new or changed lines, and a listening model writes down what it hears so mistakes show; `tools/lines.js` lists the spoken lines
- `tools/play.js` a robot viewer that opens each story, clicks nothing, and checks that it plays to its end (`npm i puppeteer-core`, then `node tools/play.js`).

## Putting it online

The folder is already a complete static site: `index.html` is at the top, every path is relative, and `.nojekyll` tells GitHub Pages to serve the files as they are.
To publish it, open the repository's Settings, then Pages, and choose "Deploy from a branch", `main`, `/ (root)`. The address will be `https://<account>.github.io/llm-playground/`.
A published page can be read by anyone, even when the repository is private.

## The plan

The plan these samples follow: https://claude.ai/artifact/2z2Jsf9sJbFKUuV255i71V
