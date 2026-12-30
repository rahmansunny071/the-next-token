# The Next Token

A narrated, animated way to learn how large language models work: https://rahmansunny071.github.io/the-next-token/

The philosophy is **overview first, details on demand**. The first chapter gives the overview. Every chapter after it explains its concepts visually, with the math ("Show the math") and a deeper dive ("Dive deeper") there when you want them.

## The chapters

1. **From a conversation to learning:** the overview, from a chat with a model down to one token, and how a model learns to predict it.
2. **The machinery:** how a network learns, how text becomes numbers, what is inside a transformer, and what it costs in parameters, memory and compute.
3. **Reading (Pre-training):** a model learns to predict the next token from a large amount of text.
4. **Task Execution (SFT):** it learns to answer and to carry out tasks by copying examples.
5. **Feedback (Reinforcement Learning):** it learns from preferences and scores which answers are better.
6. **Deployment:** what happens when the model serves requests, and what makes it faster and cheaper.
7. **Evaluation:** how to tell whether a model is good, and how far to trust the number.

## Other ways to learn

Once you have the overview and the details, explore the same ideas in other ways:

- **Quiz** ("Recall only"): questions to answer aloud, each followed by its answer.
- **Flash cards:** one concept on each card, and a board that shows how the concepts connect.
- **Diagnostic scenarios** ("The Clinic: what went wrong"): start from a symptom and find its cause.

## Three modes

- **Audio:** listen only, for walking or driving.
- **Visual: Voice on:** animated pictures with narration.
- **Visual: Voice off:** animated pictures with captions.

## Run it yourself

Open `index.html` in a browser. There is nothing to install. To change or add something, see [docs/README.md](docs/README.md).

## Credits

- Built with [amplifactory](https://github.com/rahmansunny071/amplifactory)
- [Claude Code](https://claude.com/claude-code) as the coding harness

## Licence

[MIT](LICENSE)
