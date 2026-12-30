// Compares scene scripts with the chapters they are taken from: every number, and every technical term.
// LAB=<folder of llm-fundamentals-lab> node tools/faithful.js scripts/<name>.js ...      No name: every script.
// Exit 0: nothing failed. 1: a number or a term failed. 2: it could not run.
// A computed number is declared in a comment in the script's file:   // computed: 0.60 = 1 - 0.40
const fs = require('fs'), path = require('path'), root = path.resolve(__dirname, '..');
const stop = why => { console.error('faithful: cannot run. ' + why); process.exit(2); };

// ---- reading numbers ----
const WORDS = { two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90, hundred: 100, twice: 2 };
const BIG = { thousand: 1e3, million: 1e6, billion: 1e9, trillion: 1e12 };
const UNITS = [[/^(?:%|percent\b)/, 'share', 0.01],
  [/^(?:KiB)\b/, 'bytes', 1024], [/^(?:MiB)\b/, 'bytes', 1024 ** 2], [/^(?:GiB)\b/, 'bytes', 1024 ** 3],
  [/^(?:KB|kB|kilobytes?)\b/, 'bytes', 1e3], [/^(?:MB|megabytes?)\b/, 'bytes', 1e6], [/^(?:GB|gigabytes?)\b/, 'bytes', 1e9], [/^(?:TB|terabytes?)\b/, 'bytes', 1e12], [/^bytes?\b/, 'bytes', 1],
  [/^(?:µs|μs|microseconds?)(?![a-z])/, 'time', 1e-6], [/^(?:ms|milliseconds?)\b/, 'time', 1e-3], [/^(?:s|seconds?)\b/, 'time', 1], [/^minutes?\b/, 'time', 60], [/^hours?\b/, 'time', 3600]];
const NUMBER = /(?<![\w.,^])(?<![A-Za-z]\w*-)(\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?|\.\d+)(?:\s*[×x]\s*10\^(-?\d+)|\^(-?\d+))?(?![\d]|[A-Za-z]\w*-)/g;
const WORD = new RegExp('(?<![\\w-])(?:(twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)-(two|three|four|five|six|seven|eight|nine|one)|(' + Object.keys(WORDS).join('|') + '))(?![\\w])', 'gi');
function numbers(s) {
  const out = [], add = (at, text, value) => {
    let rest = s.slice(at + text.length).replace(/^[\s-]+/, ''), unit = '', bare, big = rest.match(/^(thousand|million|billion|trillion)\b/i);
    if (big) { value *= BIG[big[1].toLowerCase()]; text += ' ' + big[1]; rest = rest.slice(big[0].length).trim(); }
    bare = value;
    const u = UNITS.find(([re]) => re.test(rest)); if (u) { unit = u[1]; value *= u[2]; text += ' ' + rest.match(u[0])[0]; }
    out.push({ at, text: text.replace(' %', '%'), value, bare, unit });
  };
  for (const m of s.matchAll(NUMBER)) { const v = parseFloat(m[1].replace(/,/g, '')); add(m.index, m[0], m[2] ? v * 10 ** +m[2] : m[3] ? v ** +m[3] : v); }
  for (const m of s.matchAll(WORD)) add(m.index, m[0], m[1] ? WORDS[m[1].toLowerCase()] + (WORDS[m[2].toLowerCase()] || 1) : WORDS[m[3].toLowerCase()]);
  return out.sort((a, b) => a.at - b.at);
}
const same = (a, b) => Math.abs(a - b) <= 1e-9 * Math.max(Math.abs(a), Math.abs(b));
// 'yes', or 'bare' when the value is there but only one of the two carries a unit
function matches(a, b) {
  if (a.unit === b.unit) return same(a.value, b.value) && 'yes';
  if (a.unit && b.unit) return false;
  const u = a.unit ? a : b, n = a.unit ? b : a;
  if (u.unit === 'share') return same(u.value, n.value) && 'yes';
  return same(u.bare, n.value) && 'bare';
}

// ---- reading the chapters ----
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const plain = s => s.replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\{\s*#[^}]*\}/g, '')
  .replace(/\\(?:text|mathrm|textbf)\{([^}]*)\}/g, '$1').replace(/\{,\}/g, ',').replace(/\\times/g, '×').replace(/\\[,;: ]/g, ' ').replace(/\\%/g, '%')
  .replace(/\^\{([^}]*)\}/g, '^$1').replace(/_\{[^}]*\}|_\d/g, '').replace(/−/g, '-')
  .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, m => '^' + [...m].map(c => SUP.indexOf(c)).join('')).replace(/[$*`]/g, '')
  .replace(/^\s*\d+\.\s/, '').replace(/\b(sections?|chapters?)\s+\d+(\.\d+)*b?((,| and| to)\s+\d+(\.\d+)*)*/gi, '$1');
const cache = {};
function chapter(file) {
  if (cache[file]) return cache[file];
  const full = path.join(LAB, 'chapters', file); if (!fs.existsSync(full)) return null;
  let fence = false; const lines = fs.readFileSync(full, 'utf8').split('\n'), heads = [];
  lines.forEach((l, i) => { if (/^\s*(```|~~~)/.test(l)) fence = !fence; const m = !fence && l.match(/^(#+)\s+(.*)$/); if (m) heads.push({ i, level: m[1].length, name: m[2].replace(/\s*\{\s*#.*$/, '').trim() }); });
  return (cache[file] = { file, lines, heads });
}
const title = s => s.replace(/^\d+(\.\d+)*\.?\s+/, '').toLowerCase();
// "ch07_inference.md, sections 2 "Why ...", 3 "..." and 5 "..." · ch03_..., section 1 "..."": the lines of those sections
function sections(source, bad) {
  const out = [];
  for (const part of source.split(' · ')) {
    const file = (part.match(/^\s*([\w.-]+\.md)/) || [])[1], ch = file && chapter(file);
    if (!ch) { bad.push('source: no chapter file in "' + part.trim() + '"'); continue; }
    const asks = [...part.slice(part.indexOf(file) + file.length).matchAll(/(\d+(?:\.\d+)*)?\s*"([^"]+)"|(\d+(?:\.\d+)*)/g)];
    if (!asks.length) bad.push('source: no section named in "' + part.trim() + '"');
    for (const [, n, name, only] of asks) {
      const num = n || only, h = ch.heads.find(h => (!num || h.name.startsWith(num + '.') && !/^\d/.test(h.name.slice(num.length + 1)) || h.name.startsWith(num + ' ')) && (!name || title(h.name) === name.toLowerCase()));
      if (!h) { bad.push('source: ' + file + ' has no section ' + [num, name && '"' + name + '"'].filter(Boolean).join(' ')); continue; }
      const next = ch.heads.find(k => k.i > h.i && k.level <= h.level);
      for (let i = h.i; i < (next ? next.i : ch.lines.length); i++) if (ch.lines[i].trim() && !out.some(l => l.file === file && l.n === i + 1)) out.push({ file, n: i + 1, text: plain(ch.lines[i]) });
    }
  }
  out.forEach(l => (l.nums = numbers(l.text)));
  return out;
}

// ---- terms ----
const stem = w => w.toLowerCase().replace(/[’']s$/, '').replace(/(ss|us|is)$|ies$|s$/, (m, keep) => keep || (m === 'ies' ? 'y' : '')).replace(/isation/, 'ization');
const words = s => (s.match(/[A-Za-zα-ωΑ-Ω][\wα-ω’']*(?:@\w+)?/g) || []).map(stem);
const flat = s => ' ' + words(s).join(' ') + ' ';
function terms() {
  const ch = chapter('ch12_concepts_inverted.md'); if (!ch) stop('The lab has no chapters/ch12_concepts_inverted.md, which holds the glossary.');
  const part = name => { const h = ch.heads.find(h => title(h.name) === name), next = h && ch.heads.find(k => k.i > h.i && k.level <= h.level); if (!h) stop('Chapter 12 has no section "' + name + '".'); return ch.lines.slice(h.i, next ? next.i : undefined); };
  const cut = (s, and) => plain(s).replace(/\(([^)]*)\)/g, ', $1').split(and ? /,\s*(?:or\s+)?|:\s*|\s+and\s+/ : /,\s*(?:or\s+)?/).map(t => t.replace(/\.$/, '').replace(/^(the|a|an)\s+/i, '').trim()).filter(t => /[a-z]{2}/i.test(t) && words(t).length < 5);
  const glossary = part('glossary').flatMap(l => { const m = l.match(/^\s*- \*\*([^*]+)\*\*/); return m ? cut(m[1]) : []; });
  const lookup = part('lookup list').flatMap(l => { const m = l.match(/^\| \[([^\]]+)\]\(/); return m ? cut(m[1], true) : []; });
  if (!glossary.length || !lookup.length) stop('The glossary or the lookup list of chapter 12 could not be read.');
  return { glossary, lookup };
}
const PLAINWORDS = new Set('a about after again all an and are as at be before both but by can do does each every first for from has have how if in into is it its last long more most much new next no not number of on one only or other out over own per same so some than that the their them then there these they this time to too up was what when where which while who why will with you your'.split(' ').map(stem));
const tokens = s => [...new Set([...words(s).filter(w => !PLAINWORDS.has(w)), ...numbers(s).map(n => String(n.value))])];
const has = (text, term) => flat(text).includes(flat(term));

// ---- reading the scripts ----
const html = s => s.replace(/<sup>(.*?)<\/sup>/g, '^$1').replace(/<sub>.*?<\/sub>/g, '').replace(/<\/?(i|b|em|strong)>/g, '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/&amp;/g, '&').replace(/\s+/g, ' ');
function scenes() {
  global.window = {}; global.requestAnimationFrame = () => {}; const doc = () => ({}); global.document = { querySelector: doc, createElement: doc };
  (0, eval)(fs.readFileSync(path.join(root, 'engine.js'), 'utf8')); const PLAY = (global.PLAY = global.window.PLAY), add = PLAY.add, extra = {};
  PLAY.add = (id, script, more) => { extra[id] = more || {}; return add(id, script, more); };
  return file => { const before = new Set(Object.keys(PLAY.scenes)), src = fs.readFileSync(file, 'utf8'); (0, eval)(src);
    const id = Object.keys(PLAY.scenes).find(k => !before.has(k)); if (!id) stop(file + ' adds no scene.');
    return { id, src, doors: extra[id].doors || {}, ...PLAY.parse(PLAY.scenes[id].script) }; };
}
// Everything a viewer hears or reads, piece by piece. Plain whole numbers given to a picture may be durations or positions.
function pieces(sc) {
  const out = [], settings = [], add = (where, text) => text && out.push({ where, text: plain(html(text)) });
  add('title', sc.title); add('card', sc.card);
  for (const s of sc.steps) {
    if (s.t === 'say') add(s.who, s.text);
    else if (s.t === 'note') add(s.label, s.text);
    else if (s.t === 'topic') add('topic', s.text);
    else if (s.t === 'ask' || s.t === 'guess') { add('question', s.q); s.opts.forEach(o => add('option', o.text)); }
    else if (s.t === 'aloud') { add('say aloud', s.q); add('answer', s.a); }
    else if (s.args) for (const a of s.args) if (/^\d+$/.test(a)) settings.push(s.name + ' ' + a); else add('picture ' + s.name, a);
  }
  for (const [id, d] of Object.entries(sc.doors)) {
    if (typeof d === 'string') d.split(/<\/(?:p|div|li|tr|table)>/).forEach(x => html(x).trim() && add('door ' + id, x));
    else for (const m of String(d).matchAll(/'((?:[^'\\]|\\.)*)'|`((?:[^`\\]|\\.)*)`/g)) { const x = (m[1] || m[2] || '').replace(/\\(.)/g, '$1'); if (html(x).trim()) add('door ' + id, x); }
  }
  return { out, settings };
}
function calculate(formula) {
  const f = formula.replace(/(\d),(?=\d{3})/g, '$1').replace(/[×x]/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/\^/g, '**');
  if (!/^[\d.\s+\-*/()]+$/.test(f)) return NaN;
  try { return Function('return (' + f + ')')(); } catch (e) { return NaN; }
}
const digits = s => (s.match(/\.(\d+)/) || ['', ''])[1].length;

function check(sc, lab, earlier) {
  const bad = [], source = sections(sc.source, bad), all = source.map(l => l.text).join(' \n '), { out, settings } = pieces(sc), good = [], judge = [];
  // The line that shares the most words and other numbers with the script's line, then with the lines around it.
  const find = (n, near, around = '') => {
    const own = new Set(tokens(near)), wide = new Set(tokens(around).filter(x => !/^\d/.test(x))), self = String(n.value); let best = null;
    for (const l of source) for (const m of l.nums) {
      const how = matches(n, m); if (!how) continue;
      const t = tokens(l.text).filter(x => x !== self && x !== String(m.value)), a = t.filter(x => own.has(x)).length, b = t.filter(x => wide.has(x)).length;
      const score = (3 * a + b) / Math.sqrt(10 + t.length) + (how === 'yes' ? 100 : 0);
      if (!best || score > best.score) best = { l, m, how, score, alone: !a && !b };
    }
    return best;
  };
  const show = (b, text) => b.l.file + ':' + b.l.n + '  "…' + b.l.text.slice(Math.max(0, b.m.at - 40), b.m.at + 50).trim() + '…"' + (b.how === 'bare' ? '  (only one of the two has a unit)' : '');
  const computed = [];
  for (const m of sc.src.matchAll(/^\/\/ computed:\s*(.+?)\s*=\s*(.+?)\s*$/gm)) {
    const [n] = numbers(plain(m[1])), value = calculate(m[2]), raw = parseFloat(m[1].replace(/,/g, '')), missing = [];
    if (!n || !isFinite(value)) { bad.push('computed: cannot be read: ' + m[0].slice(3)); continue; }
    if (!same(+value.toFixed(digits(m[1])), raw)) { bad.push('computed: ' + m[1] + ' is declared, but ' + m[2] + ' is ' + value); continue; }
    for (const i of numbers(plain(m[2]))) if (!find(i, m[2]) && !computed.some(c => matches(i, c.n))) missing.push(i.text);
    if (missing.length) bad.push('computed: ' + m[1] + ' uses ' + missing.join(', ') + ', which the source sections do not have');
    else computed.push({ n, text: m[1] + ' = ' + m[2] });
  }
  const alone = [];
  out.forEach((p, k) => { for (const n of numbers(p.text)) {
    const where = '[' + p.where + '] ' + n.text, c = computed.find(c => matches(n, c.n) === 'yes'), b = find(n, p.text, [out[k - 2], out[k - 1], out[k + 1], out[k + 2]].map(q => (q ? q.text : '')).join(' '));
    if (c && (!b || b.alone)) { c.used = true; good.push(where + '\n      computed: ' + c.text); }
    else if (b) { good.push(where + '\n      ' + show(b)); if (b.alone) alone.push(where + ' in "' + p.text.trim() + '"\n      ' + show(b)); }
    else bad.push('number: ' + where + ' is not in the source sections: "' + p.text.trim() + '"');
  } });
  const glossary = lab.glossary.map(flat), seen = new Set(), failed = [];
  for (const p of out) {
    const t = flat(p.text), miss = (term, why) => { if (!seen.has(term + why)) { seen.add(term + why); failed.push(term); bad.push('term: [' + p.where + '] "' + term + '" ' + why); } };
    for (const term of lab.lookup) if (t.includes(flat(term)) && !glossary.includes(flat(term)) && !has(all, term)) miss(term, 'is in neither the glossary nor the source sections');
    for (const [a] of p.text.matchAll(/\b(?=\w*[A-Z]\w*[A-Z])[A-Za-z]{2,}\b/g)) if (!glossary.some(g => g.includes(flat(a))) && !has(all, a)) miss(a, 'is in neither the glossary nor the source sections');
    if (!p.where.startsWith('door')) for (const e of earlier) if (t.includes(flat(e.term))) miss(e.term, 'is used here, but ' + e.where + ' introduces it later');
  }
  const known = new Set(words(all)), rest = new Set(out.flatMap(p => words(p.text)).filter(w => w.length > 2 && !known.has(w) && !WORDS[w])), list = yes => [...rest].filter(w => lab.words.has(w) === yes).sort().join(', ');
  for (const a of alone) judge.push('the same value, but on a line about something else: ' + a);
  for (const c of computed) if (!c.used) judge.push('computed but not needed: ' + c.text);
  if (settings.length) judge.push('whole numbers given to a picture, not compared: ' + [...new Set(settings)].join(', '));
  if (list(false)) judge.push('words that no chapter has: ' + list(false));
  if (list(true)) judge.push('words that other chapters have, but not the source sections: ' + list(true));
  return { bad, good, judge };
}

const LAB = process.env.LAB && path.resolve(process.env.LAB.replace(/^~(?=\/)/, process.env.HOME || '~'));
if (!LAB) stop('Set LAB to the folder of llm-fundamentals-lab, which is not part of this repository.');
if (!fs.existsSync(path.join(LAB, 'chapters'))) stop('There is no chapters folder in ' + LAB + '. The chapters of llm-fundamentals-lab are not part of this repository.');
// The order of telling: the opening, then the machine under every stage, then the four stages. A place with data-after="story" is told after that story.
const home = fs.readFileSync(path.join(root, 'index.html'), 'utf8'), [top, under = ''] = home.split('<section class="under">'), cards = h => [...h.matchAll(/data-story="([^"]+)"/g)].map(m => m[1].split(' ')), [opening = [], ...stages] = cards(top), order = [opening, ...cards(under), ...stages].flat();
for (const [, after, inside] of home.matchAll(/<div class="place[^>]*data-after="([^"]+)"[^>]*>([\s\S]*?)<\/div>/g)) { const moved = cards(inside).flat(); if (!order.includes(after)) stop('data-after names no story on the home page: ' + after); moved.forEach(id => order.splice(order.indexOf(id), 1)); order.splice(order.indexOf(after) + 1, 0, ...moved); }
const wanted = process.argv.slice(2).map(f => path.resolve(f)), load = scenes(), lab = { ...terms(), words: new Set(fs.readdirSync(path.join(LAB, 'chapters')).filter(f => /^ch.*\.md$/.test(f)).flatMap(f => words(plain(fs.readFileSync(path.join(LAB, 'chapters', f), 'utf8'))))) };
for (const f of wanted) if (!fs.existsSync(f)) stop('No such script: ' + f);
const dir = path.join(root, 'scripts'), files = [...new Set([...fs.readdirSync(dir).filter(f => f.endsWith('.js')).map(f => path.join(dir, f)), ...wanted])];
const list = files.map(f => ({ file: f, sc: load(f) })), place = s => { const i = order.indexOf(s.sc.id); return i < 0 ? order.length : i; };
list.sort((a, b) => place(a) - place(b));
// A story introduces the terms that its card and its topics name, unless an earlier story already did.
const intro = new Map();
list.forEach(({ sc }, i) => { for (const text of [sc.card, ...sc.steps.filter(s => s.t === 'topic').map(s => s.text)]) for (const term of [...lab.glossary, ...lab.lookup]) if (has(text, term) && !intro.has(flat(term))) intro.set(flat(term), { term, i, where: '"' + sc.title + '"' }); });
let failures = 0;
list.forEach(({ file, sc }, i) => {
  if (wanted.length && !wanted.includes(file)) return;
  const r = check(sc, lab, [...intro.values()].filter(e => e.i > i)); failures += r.bad.length;
  console.log('\n== ' + path.relative(process.cwd(), file) + '\n   source: ' + sc.source);
  console.log('\n   Matched\n' + r.good.map(g => '   ✓ ' + g).join('\n'));
  if (r.judge.length) console.log('\n   For you to judge\n' + r.judge.map(j => '   · ' + j).join('\n'));
  if (r.bad.length) console.log('\n   Failed\n' + r.bad.map(b => '   ✗ ' + b).join('\n'));
  console.log('\n   ' + r.good.length + ' numbers matched, ' + r.bad.length + ' failed');
});
process.exit(failures ? 1 : 0);
