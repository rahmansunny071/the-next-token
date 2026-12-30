// Tests of tools/deeper.js, without the lab: node tools/deeper.test.js
const assert = require('assert'), { slug, plainForm, hideMath, closed, group, fromChapter, fromPage } = require('./deeper.js');
const p = raw => ({ type: 'paragraph', raw }), t = raw => ({ type: 'table', raw });
assert.equal(slug('6. The feed-forward network: something has to compute'), '6-the-feed-forward-network-something-has-to-compute');
assert.equal(plainForm('??? question "It stops"\n\n    - One.\n\nAfter'), '### It stops\n\n- One.\n\nAfter');
const shelf = [], hid = hideMath('A `$x$` costs \\$5, and $a_1$ is\n\n$$\nb\n$$\n', shelf, s => '<' + s + '>');
assert.deepEqual([...shelf], ['<b>', '<a_1>']); assert(hid.startsWith('A `$x$` costs &#36;5, and \uE0001I\uE001 is'));
assert.equal(closed(p('\uE0001D\uE001')), 'math');
assert.equal(closed(p('Plain words with one \uE0001I\uE001 in them.')), '');
assert.equal(closed(p('For example, a cat.')), 'example');
assert.equal(closed(p('Qwen3-4B has 36 layers.')), 'other');
assert.equal(closed(p('GPT-2 small has 12 layers, Qwen3-4B has 36.')), '', 'a line about both models stays');
assert.equal(closed(p('Qwen3-4B has 36 layers.'), true), '', 'in a part about that model nothing is closed for it');
assert.deepEqual(group([p('Words.'), p('**Worked on the example.** Say'), p('so'), t('| a |'), p('**Next.** Words')]).map(g => [g.why, g.list.length]), [['', 1], ['example', 3], ['', 1]]);
// A lost or changed word is seen.
assert.equal(fromPage('<p>A <b>cat</b> <math><mi>x</mi></math> sat</p><details class="math"><summary>The math</summary><p>down</p></details>'), fromChapter('A **cat** \uE0001I\uE001 [sat](ch02_x.md#y)\n\ndown'));
assert.notEqual(fromPage('<p>A cat</p>'), fromChapter('A cat sat'));
console.log('ok');
