# Design: flash cards you missed come back more often (#276)

- On the answer side: "I missed it" and "I knew it" (keys M and K). Saying nothing changes nothing, so the deck still runs by itself.
- **How often:** a missed card comes back after four other cards, and again after four more until the viewer knows it. If it is still missed when the viewer leaves, it comes first on the next visit. Known cards come last.
- "Cards you missed" is a deck of its own, from every theme, while there are any.
- The marks are one entry in the browser's storage, `the-next-token-cards`. Nothing is sent anywhere. A browser that keeps nothing still works.
- `tools/cards.test.js` proves the order; `tools/practice.js` misses a card in a real browser, sees it come back, and reloads.
