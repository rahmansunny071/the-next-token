// Quick checks, no browser: every script parses, every spoken line is recorded, every file the page loads exists,
// every concept of cards/, and every case of the clinic, points to a topic that is there, every topic opens a part of a chapter, and the tests of tools/cards.js, tools/deeper.js, tools/faithful.js and tools/voice.py pass.
// node tools/check.js
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const root = path.resolve(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8'), bad = [];
const page = read('index.html'), loads = [...page.matchAll(/(?:src|href)="([^"#]+)"/g)].map(m => m[1]);
for (const f of loads) if (/^(\/|https?:)/.test(f)) bad.push('index.html: "' + f + '" is not a relative path'); else if (!fs.existsSync(path.join(root, f))) bad.push('index.html loads a missing file: ' + f);
for (const dir of ['.', 'cards', 'pictures', 'scripts', 'widgets', 'tools']) for (const f of fs.readdirSync(path.join(root, dir)).filter(f => f.endsWith('.js'))) {
  const file = path.posix.join(dir, f);
  try { execFileSync('node', ['--check', path.join(root, file)], { stdio: 'pipe' }); } catch (e) { bad.push(file + ' does not parse: ' + String(e.stderr).split('\n')[4]); }
  if (dir !== '.' && dir !== 'tools' && !loads.includes(file)) bad.push(file + ' is not loaded by index.html');
}
for (const f of fs.readdirSync(path.join(root, 'scripts'))) for (const need of ['source:', 'topic:']) if (!new RegExp('^' + need, 'm').test(read('scripts/' + f))) bad.push('scripts/' + f + ' has no "' + need + '" line');
// Math is announced: a topic with a "door:" line has a "math:" line after it, and a "math:" line has a door before it.
for (const f of fs.readdirSync(path.join(root, 'scripts'))) {
  let topic = '', waiting = false, any = false;
  const close = () => { if (waiting) bad.push('scripts/' + f + ': "' + topic + '" has math, but no "math:" line after its last door points to it'); waiting = false; };
  for (const l of read('scripts/' + f).split('\n')) {
    if (l.startsWith('topic:')) { close(); topic = l.slice(6).trim(); }
    else if (l.startsWith('door:')) waiting = any = true;
    else if (l.startsWith('math:')) { if (!any) bad.push('scripts/' + f + ': "' + topic + '" points to math before the story has any'); waiting = false; }
  }
  close();
}
const recorded = { VOICE: {} }; for (const f of fs.readdirSync(path.join(root, 'voice')).filter(f => f.endsWith('.js'))) { new Function('window', read('voice/' + f))(recorded); if (!loads.includes('voice/' + f)) bad.push('voice/' + f + ' is not loaded by index.html'); }
for (const m of read('listen.js').match(/QUIET = \{([^}]*)\}/)[1].matchAll(/(\w+):/g)) if (!fs.existsSync(path.join(root, 'voice/silence/' + m[1] + '.mp3'))) bad.push('no recording of silence: ' + m[1]);
// Every case of the clinic has one right choice, and points to a topic that is there.
for (const f of fs.readdirSync(path.join(root, 'scripts'))) for (const l of read('scripts/' + f).split('\n')) {
  if (/^(\?|check:)/.test(l) && (l.match(/\|\s*\*/g) || []).length !== 1) bad.push('scripts/' + f + ': a question needs one right answer: ' + l);
  const [, h, k] = l.match(/^see:\s*([\w-]+)(?:\/(\d+))?\s*$/) || []; if (!h) continue;
  const card = page.match(new RegExp('href="#' + h + '"[^>]*data-story="([^"]+)"'));
  if (!card || card[1].split(' ').reduce((n, x) => n + (read('scripts/' + x + '.js').match(/^topic:/gm) || []).length, 0) <= +(k || 0)) bad.push('scripts/' + f + ': no topic at ' + h + '/' + (k || 0));
}
// Every line that a tape changes is a line of a script.
const ear = {}; new Function('window', read('by-ear.js'))(ear);
const voice = recorded.VOICE;
const lines = JSON.parse(execFileSync('node', [path.join(__dirname, 'lines.js')], { encoding: 'utf8' }));
for (const t in ear.BY_EAR) if (!lines.some(l => l.text === t)) bad.push('by-ear.js changes a line that no script has: ' + t);
for (const l of lines) { const v = voice[l.who + '|' + l.text]; if (!v || !fs.existsSync(path.join(root, 'voice', v.id + '.mp3'))) bad.push('not recorded: ' + l.who + ': ' + l.text); }
// Every concept has a place, and every place is a topic of a story that is there.
const cards = {}; for (const f of ['concepts', 'places', 'questions']) new Function('window', read('cards/' + f + '.js'))(cards);
const names = cards.CONCEPTS.cards.map(c => c.name), topics = {};
for (const [, story, ids] of page.matchAll(/href="#([^"]+)"[^>]*? data-story="([^"]+)"/g)) topics[story] = ids.split(' ').reduce((n, id) => n + (read('scripts/' + id + '.js').match(/^topic:/gm) || []).length, 0);
for (const q of cards.QUESTIONS) for (const n of q.right) if (!names.includes(n) || q.right.length < q.need) bad.push('cards/questions.js: no such card, or too few: "' + n + '"');
for (const c of cards.CONCEPTS.cards) for (const t of [c.title || c.name, c.what, c.also || '', ...c.more, ...c.asks.map(k => k.a)]) if (/<su[bp]>|<i>|[α-ωΑ-Ω√=₀-₉]/.test(t)) bad.push('cards/concepts.js shows a symbol outside "Show the math", in "' + c.name + '": ' + t);
for (const n of names) if (!cards.PLACES[n]) bad.push('cards/places.js has no place for "' + n + '"');
for (const [n, [at, phases, work]] of Object.entries(cards.PLACES)) {
  const [story, topic] = at.split('/');
  if (!names.includes(n)) bad.push('cards/places.js has a place for "' + n + '", which is not in cards/concepts.js');
  if (at && !(+topic < topics[story])) bad.push('cards/places.js: "' + n + '" points to ' + at + ', which is not a topic');
  if (!/^[PTIE]+$/.test(phases) || !/^(smaller|passes|allocate|shape)?$/.test(work)) bad.push('cards/places.js: "' + n + '" has a phase or a kind of work that is not known');
}
// Every topic opens a part of a chapter that is there, and every figure and every link inside the pages leads somewhere.
const PLAY = { deeper: { add(f, b) { books[f] = b; } } }, books = {}, deeper = fs.readdirSync(path.join(root, 'deeper')).filter(f => f.endsWith('.js')); for (const f of deeper) new Function('PLAY', read('deeper/' + f))(PLAY);
const spots = new Set(Object.entries(books).flatMap(([f, b]) => [f, ...b.sections.flatMap(s => s.parts.flatMap(p => [p.id, ...p.sub].map(id => f + '#' + id)))]));
for (const f of fs.readdirSync(path.join(root, 'scripts'))) { const id = f.slice(0, -3), n = (read('scripts/' + f).match(/^topic:/gm) || []).length, to = PLAY.deeper.map[id] || []; if (to.length !== n) bad.push('deeper/map.js has ' + to.length + ' places for the ' + n + ' topics of ' + id + ': run tools/deeper.js'); for (const t of to) if (!spots.has(t)) bad.push('deeper/map.js: no such place: ' + t); }
for (const f in books) for (const m of read('deeper/' + f + '.js').matchAll(/data-deeper=\\"([^"\\]+)|src=\\"([^"\\]+)/g)) if (m[1] ? !spots.has(m[1]) : !fs.existsSync(path.join(root, m[2]))) bad.push('deeper/' + f + '.js leads nowhere: ' + (m[1] || m[2]));
try { execFileSync('node', [path.join(__dirname, 'deeper.test.js')], { stdio: 'pipe' }); } catch (e) { bad.push('tools/deeper.test.js fails: ' + String(e.stderr)); }
try { execFileSync('node', [path.join(__dirname, 'cards.test.js')], { stdio: 'pipe' }); } catch (e) { bad.push('tools/cards.test.js fails: ' + String(e.stderr)); }
try { execFileSync('node', [path.join(__dirname, 'faithful.test.js')], { stdio: 'pipe' }); } catch (e) { bad.push('tools/faithful.test.js fails: ' + String(e.stderr)); }
try { execFileSync('python3', ['-B', path.join(__dirname, 'voice_test.py')], { stdio: 'pipe' }); } catch (e) { bad.push('tools/voice_test.py fails: ' + String(e.stderr || e)); }
console.log(bad.length ? bad.join('\n') : 'ok: ' + lines.length + ' spoken lines, all recorded; ' + loads.length + ' files loaded by index.html, all present');
process.exit(bad.length ? 1 : 0);
