// Tests of tools/cards.js and of cards.js, on a small made-up chapter. node tools/cards.test.js
const assert = require('assert'), { read } = require('./cards.js');
const chapter = (entry, lookup) => `# Chapter 12: Concepts inverted
| Theme | The question it answers |
|---|---|
| [3. Speed](#3-speed) | What makes it fast? |
| [4. Dials](#4-dials) | What can you turn? |

## 1. Glossary
??? abstract "The data"

    - **Token.** Not a concept.

## 3. Speed

*Less time.*

An introduction.

??? abstract "Boxes"

    - <a id="boxes"></a>**What it is.** Things in a box. There are $2 \\times 1{,}024$ of them in $W^Q$.
${entry || `    - **Where it is used.** In the [store](ch01.md#store), *always*.
    - **What it enables.** Speed < light.
    - **What it costs.** Room. The table is in [appendix A2](#a2-a-table).
    - **Also under.** [Dials](#4-dials): the size of a box.`}
    - **Read more.** [chapter 1, section 2](ch01.md#2), [pseudocode A1](ch11.md#a1).

??? abstract "Also relevant to speed: concepts written under another theme"

    - [Knob](#knob), from [Dials](#4-dials): it turns.

## 4. Dials

*Turn them.*

??? abstract "Knob"

    - <a id="knob"></a>**What it is.** A knob.
    - **Where it is used.** Everywhere.
    - **Raise it.** Louder.
    - **Lower it.** Softer.
    - **Typical value.** $10^{-4}$ to $\\sqrt{d_k}$.
    - **Read more.** [chapter 2](ch02.md).

## Lookup list

| Concept | Home theme | Where |
|---|---|---|
| [Boxes](#boxes) | Speed | x |
${lookup || '| [Knob](#knob) | Dials | x |'}

## Check yourself
`;
const words = { names: { Boxes: 'Crates' }, sentences: { 'There are $2 \\times 1{,}024$ of them in $W^Q$.': 'There are 2,048 of them in the query matrix.', '$10^{-4}$ to $\\sqrt{d_k}$.': '0.0001 to the root of the key size.' } };
const d = read(chapter(), words);
assert.deepStrictEqual(d.themes, [{ name: 'Speed', question: 'What makes it fast?', line: 'Less time.' }, { name: 'Dials', question: 'What can you turn?', line: 'Turn them.' }]);
assert.deepStrictEqual(d.cards.map(c => c.name), ['Boxes', 'Knob'], 'the "Also relevant" block and the glossary make no card');
const [box, knob] = d.cards;
assert.strictEqual(box.what, 'Things in a box. There are 2,048 of them in the query matrix.');
assert.deepStrictEqual(box.math, ['There are 2 × 1,024 of them in <i>W</i><sup>Q</sup>.'], "the chapter's own sentence stays, for Show the math"); assert.strictEqual(box.title, 'Crates');
assert.deepStrictEqual(box.asks, [{ q: 'Where is it used?', a: 'In the store, <em>always</em>.' }, { q: 'What does it enable?', a: 'Speed &lt; light.' }, { q: 'What does it cost?', a: 'Room.' }]);
assert.strictEqual(box.also, 'Dials: the size of a box.'); assert.deepStrictEqual(box.more, ['chapter 1, section 2', 'pseudocode A1']);
assert.strictEqual(knob.asks[3].a, '0.0001 to the root of the key size.'); assert.deepStrictEqual(knob.asks[3].math, ['10<sup>−4</sup> to √<i>d</i><sub>k</sub>.']);
assert.strictEqual(knob.math, undefined);
assert.throws(() => read(chapter(), { names: {}, sentences: {} }), /needs its words in tools\/cards-words.js: There are/);
assert.throws(() => read(chapter(), { ...words, sentences: { ...words.sentences, 'Old $x$.': 'Old.' } }), /no longer has: Old \$x\$/);
assert.throws(() => read(chapter('    - **What it weighs.** Nothing.'), words), /does not know: What it weighs/);
assert.throws(() => read(chapter('    A loose line.'), words), /cannot read/);
assert.throws(() => read(chapter('    - **What it costs.** Room.'), words), /not complete/);
assert.throws(() => read(chapter('', '| [Lever](#lever) | Dials | x |'), words), /lookup list and the entries differ: Lever, Knob/);
assert.throws(() => read(chapter('    - **Where it is used.** In $\\zeta$.\n    - **What it costs.** Room.'), { ...words, sentences: { ...words.sentences, 'In $\\zeta$.': 'In it.' } }), /Cannot write \\zeta/);

// The order of a deck, and the way back of a missed card
global.CONCEPTS = { cards: ['a', 'b', 'c'].map(name => ({ name, asks: [{ q: '1' }, { q: '2' }] })) };
const { order, again, ALL } = require('../cards.js'), ids = l => l.map(k => k.id).join(' ');
assert.strictEqual(ids(order(ALL, {})), 'a|1 b|1 c|1 a|2 b|2 c|2');
assert.strictEqual(ids(order(ALL, { 'c|2': 'missed', 'a|1': 'known' })), 'c|2 b|1 c|1 a|2 b|2 a|1', 'missed first, known last');
assert.deepStrictEqual(again([1, 2, 3, 4, 5, 6], 'x'), [1, 2, 3, 4, 'x', 5, 6], 'a missed card comes back after four others');
assert.deepStrictEqual(again([1, 2], 'x'), [1, 2, 'x']);
console.log('ok');
