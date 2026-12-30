# Design: the clinic, inference cases (#50)

- Three stories in a place of their own, "The clinic": cache and batching (12 cases, chapter 14 section 8), rounding, drawing and guessing (12, section 9), on a device (5, section 10).
- **The shape of a case.** One topic, one sheet. On top, what you see, as a small chart or a row of tokens. Then "What do you check first?" with three choices and eight seconds. Then the likely cause is drawn under the symptom, with the check and the fix at the bottom, and a button to the topic of the story that explains it. Nothing waits for a click.
- **Words.** Symptom, cause, check and fix are the chapter's sentences, shortened only to be read aloud. Where the chapter gives no check or no fix, the case has none. The choices name causes of other cases in chapter 14. Bar lengths and curves are sketches with no numbers on them.
- The first case has no story that tells the mistake itself (the position of a cached token), so it points to what is kept after a pass. "Worse when served" points to the settings of the sampler.
- `Listen` plays the clinic too, with a silent pause to choose.
- **Open for the maintainer:** whether this shape is right. The cases of the other phases are not written until they have said so, as the issue asks.
