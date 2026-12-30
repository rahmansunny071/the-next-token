// Tests of tools/faithful.js on a small made-up lab, so that they run without the real chapters. node tools/faithful.test.js
const fs = require('fs'), os = require('os'), path = require('path'), assert = require('assert'), { spawnSync } = require('child_process');
const home = path.resolve(__dirname, '..'), dir = fs.mkdtempSync(path.join(os.tmpdir(), 'faithful-')), put = (f, text) => { fs.mkdirSync(path.dirname(path.join(dir, f)), { recursive: true }); fs.writeFileSync(path.join(dir, f), text); };
put('engine.js', fs.readFileSync(path.join(home, 'engine.js'))); put('tools/faithful.js', fs.readFileSync(path.join(home, 'tools/faithful.js')));
put('lab/chapters/ch12_concepts_inverted.md', '# Chapter 12\n## 1. Glossary\n    - **Token.** One piece of text.\n    - **Block, or layer** ($L$). A unit.\n## Lookup list\n| Concept | Home |\n|---|---|\n| [Chunked prefill](#a) | Serving |\n| [The KV cache](#b) | Memory |\n');
put('lab/chapters/ch01_shop.md', '# Chapter 1\n## 1. The shop\nThe shop reads 0.287 GB in $8.3 \\times 10^{-5}$ s, and sells 40% of its apples.\nIt holds 50,257 pears.\n### Prices\nA pear costs 0.25.\n## 2. The garden\nThe garden has 77 trees and a KV cache.\n');
const run = (script, { doors = '', head = '', source = 'ch01_shop.md, section 1 "The shop"', lab = 'lab', second = '', page = '<a data-story="one two"></a>' } = {}) => {
  fs.rmSync(path.join(dir, 'scripts'), { recursive: true, force: true });
  put('scripts/one.js', head + "\nPLAY.add('one', `\n# One | card: One\nsource: " + source + '\ntopic: The shop\n' + script + "\n`, { doors: { d: `" + doors + '` } });\n');
  put('scripts/two.js', "PLAY.add('two', `\n# Two | card: Two\nsource: ch01_shop.md, section 2\ntopic: " + (second || 'The garden') + "\n`);\n");
  put('index.html', page);
  const r = spawnSync('node', [path.join(dir, 'tools/faithful.js'), path.join(dir, 'scripts/one.js')], { encoding: 'utf8', env: { ...process.env, LAB: lab && path.join(dir, lab) } });
  return { code: r.status, text: r.stdout + r.stderr };
};
const passes = (why, ...a) => { const r = run(...a); assert.strictEqual(r.code, 0, why + '\n' + r.text); return r.text; };
const fails = (why, expect, ...a) => { const r = run(...a); assert.strictEqual(r.code, 1, why + '\n' + r.text); assert.match(r.text, expect, why); };

passes('the same amount in another unit', 'Guide: The shop reads 287 megabytes.');
passes('a share as a percentage and as a decimal', 'Guide: It sells 0.40 of its apples, which is 40%.');
passes('powers of ten in a door', 'Guide: The shop.', { doors: '<p>The shop: 8.3 × 10<sup>−5</sup> s</p>' });
passes('a subsection belongs to its section', 'Guide: A pear costs 0.25.');
passes('digits in a name are not numbers', 'Guide: The shop runs Qwen3-8B.');
fails('a number that is nowhere', /number: \[Guide\] 288 megabytes/, 'Guide: The shop reads 288 megabytes.');
fails('the right digits with the wrong unit', /287 gigabytes/, 'Guide: The shop reads 287 gigabytes.');
fails('a number from another section', /number: \[Guide\] 77/, 'Guide: The garden has 77 trees.');
fails('the front of a power of ten is not the number', /number: \[Guide\] 8\.3/, 'Guide: The shop has 8.3 apples.');
fails('a number written as a word', /number: \[Guide\] seven/, 'Guide: The shop has seven apples.');
fails('a number on a picture', /number: \[picture note\] 0\.99/, '~ note | price 0.99');
fails('a number in a door', /number: \[door d\] 0\.99/, 'Guide: The shop.', { doors: '<p>0.99</p>' });
passes('a computed number', 'Guide: The rest is 0.10.', { head: '// computed: 0.10 = 0.40 * 0.25' });
fails('a computed number with a wrong sum', /0\.20 is declared/, 'Guide: The rest is 0.20.', { head: '// computed: 0.20 = 0.40 * 0.25' });
fails('a computed number from a number without a source', /uses 0\.33/, 'Guide: The rest is 0.66.', { head: '// computed: 0.66 = 0.33 + 0.33' });
fails('a section that does not exist', /no section 9/, 'Guide: The shop.', { source: 'ch01_shop.md, section 9' });
fails('a term of another section', /"Chunked prefill" is in neither/, 'Guide: The shop has chunked prefill.');
fails('an abbreviation without a source', /"TTFT" is in neither/, 'Guide: The shop has a TTFT.');
passes('a glossary term', 'Guide: A token and a layer.');
fails('a term that a later story introduces', /"Token" is used here, but "Two" introduces it later/, 'Guide: A token.', { second: 'One token at a time' });
const under = after => '<a data-story="zero"></a><a data-story="two"></a><section class="under"><div class="place"' + after + '><a data-story="one"></a></div></section>';
fails('the machine is told before the stages', /introduces it later/, 'Guide: A token.', { second: 'One token at a time', page: under('') });
passes('a place that is told after a story', 'Guide: A token.', { second: 'One token at a time', page: under(' data-after="two"') });
assert.match(passes('the same value about something else', 'Guide: Clouds: 0.25.'), /about something else: \[Guide\] 0\.25/);
assert.match(passes('a word no chapter has', 'Guide: The shop has a ticket.'), /words that no chapter has: ticket/);
for (const lab of ['', 'nowhere']) { const r = run('Guide: The shop.', { lab }); assert.strictEqual(r.code, 2); assert.match(r.text, /cannot run/); }
fs.rmSync(dir, { recursive: true, force: true });
console.log('ok: tools/faithful.js');
