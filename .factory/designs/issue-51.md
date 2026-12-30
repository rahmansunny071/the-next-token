# Design: listen mode (#51)

- `#listen` lists the eleven places of the home page with their length. A place plays straight through, story after story, about five hours in all.
- **What is heard:** every spoken line but the ones that point to "Show the math". Questions stay, because the next line answers them. A question to say aloud is followed by six seconds of quiet and then its answer. The last topic of a story, where the viewer plays with the picture, has nothing to say but its pointer to the math.
- **Lines that need their picture:** found by searching all spoken lines for words that point (here, this, look, box, left, right, colours) and reading those, and by reading every line of the inference stories. Nine lines, in `by-ear.js`:
  - Left out: "Now the same reply again, slowed down." and "Which phase produces the first output token?", whose answer is only written.
  - Another version, recorded: two lines of the opening's typed conversation, the boxes of the tokens, GPT-2 small cut into six pieces, the two small matrices of the rank story, and the dot where the vector splits.
- **A locked screen:** a page's timers are slowed or stopped there, so none is needed. The pauses are recordings of silence, and the end of one recording starts the next on the same audio element. The robot viewer stops every timer of the page and checks that the tape goes on. Not tried on a real phone.
