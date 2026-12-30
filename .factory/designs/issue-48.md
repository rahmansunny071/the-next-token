# Design: earn a card when a story tells a concept (#48)

- A card is a concept of chapter 12 (#274). A story earns the concepts that `cards/places.js` says it tells. 60 of the 111 stories tell at least one; the others earn none, because chapter 12 has no entry for what they tell. The `card:` name on a script's title line stays what it was: the name of the story's subject, which `tools/faithful.js` uses.
- Nothing new is stored. Earned follows from the finished stories the home page already keeps in the browser, so stories finished before this change count too.
- The end of a story shows the cards it earned. The home page shows how many there are. A card opens the whole entry and leads back to its topic.
- Cards that are not earned are pale, and can be read: nothing in the app is locked.
