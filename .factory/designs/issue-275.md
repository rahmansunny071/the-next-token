# Design: flash cards to flip, one deck for each theme (#275)

The open questions of #273 are settled with the recommended choices, on the maintainer's word of 2026-12-30.

- **Who turns a card:** the card itself, after 9 seconds. A tap or Enter turns it sooner. The answer stays for its reading time, and then the next card comes. Space or Pause makes it wait.
- **Voice:** none.
- **Order in a deck:** the first question of every concept, then the second, so that one card does not give away the next.
- **Symbols:** shown in the chapter's sentence (see issue-274.md).
- **Concepts without a story:** have cards, and no "Watch it" button.
- **Where:** a new part of the home page, "Practise what you have seen". `extras.js` opens such places at their own address; `tools/practice.js` holds what the robot viewer checks in them.
