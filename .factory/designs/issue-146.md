# Script: Why a model that predicts text is not yet useful (#146)

Built from this script on the maintainer's word to go with the recommended choices.
Source: ch04_post_training.md, "Overview: what you are learning here", "The question" and 1 "Why a pretrained model is not yet useful". The last column gives the lines in that file.
Story: `#gaps`, the first story of post-training by copying.

| # | Spoken line | What moves | Chapter |
|---|---|---|---|
| | **1. A text continuer** | | lines 12, 38 to 40 |
| 1 | Pretraining produces a model that continues text. A model that was only pretrained, like GPT-2 small, is called a base model. | opens with the picture `text-continuer`, go |  |
| 2 | Nobody wants a text continuer. They want something that answers the question asked, in the format asked, and stops. | nobody |  |
| 3 | Post-training changes what job the model does. It uses a tiny fraction of pretraining's compute, and it decides most of what a user experiences. | post |  |
| | **2. It does not know the format** | | lines 46 to 48 |
| 4 | *Guess:* You give a base model "Translate to French: good morning". What may it write next? | opens with the picture `gap-format`, ask |  |
| 5 | It may write "Translate to French: good night. Translate to French: thank you." It has seen lists of exercises like this, and it continued the list. | list |  |
| 6 | It has no notion of a user turn and an assistant turn, and it does not know when to stop. | turns |  |
| | **3. It has no preference for quality** | | lines 50 to 52 |
| 7 | Ask a base model how to centre a block of text on a web page. The web holds the current method and several outdated ones, each written thousands of times. | opens with the picture `gap-quality`, ask |  |
| 8 | *Guess:* How does the base model choose between them? | guess |  |
| 9 | It gives each in proportion to how often it has seen it. | share |  |
| 10 | It has no reason to favour the good answer. During pretraining, an outdated answer that really appeared was exactly as correct a prediction as a good one. | correct |  |
| | **4. It states a guess like a fact** | | lines 54 to 56 |
| 11 | Ask for the population of a small town that it has barely seen. | opens with the picture `gap-honesty`, ask |  |
| 12 | It writes "The population is 14,212" as fluently as it would state the population of Paris. | fluent |  |
| 13 | Text on the web rarely says "I am not sure", so the model does not say it either. | unsure |  |
| 14 | It will also complete harmful text as readily as helpful text. Nothing in next-token prediction penalised either. | harm |  |
| | **5. What closes each gap** | | lines 42 to 56 |
| 15 | The format can be taught with examples to copy. That is supervised fine-tuning, and it is where post-training starts. | opens with the picture `gap-methods`, copy |  |
| 16 | The preference for quality needs something else: a judgement of which answer is better. That is preference learning. | judge |  |
| 17 | The third gap, no boundaries and no honesty about guesses, is closed partly by both. | both |  |
| 18 | *Say aloud:* Why does a base model not favour a good answer over an outdated one? *Answer:* In pretraining, an outdated answer that really appeared was exactly as correct a prediction as a good one. | recap |  |
| 19 | *What this leaves open:* What do the examples to copy look like, and who writes them? | open |  |
| | **6. Find the gap yourself** | | lines 38 to 56 |

`node tools/faithful.js` prints every number of this script beside the chapter line it comes from.
Left out: red-teaming, which the chapter names as the test of the third gap and explains only in chapter 5; the stories of chapter 5 tell it.
