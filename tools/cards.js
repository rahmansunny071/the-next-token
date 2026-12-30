// Makes the cards from chapter 12 of the lab, "Concepts inverted". Run it again when the chapter changes.
// LAB=<folder of llm-fundamentals-lab> node tools/cards.js            writes cards/concepts.js
// LAB=<folder of llm-fundamentals-lab> node tools/cards.js --check    says whether cards/concepts.js and cards/questions.js match the lab
// A concept: { name, title, theme, what, math, asks: [{ q, a, math }], also, more }. Every text is the chapter's, as HTML, except that
// a sentence with a symbol or a formula is said in words, from tools/cards-words.js: math holds the chapter's own sentences, for
// "Show the math". title is the name without its symbols, when it has any.
const ASKS = {
  'Where it is used': 'Where is it used?', 'What it enables': 'What does it enable?', 'What it fixes': 'What does it fix?', 'What it costs': 'What does it cost?',
  'Raise it': 'What happens when you raise it?', 'Lower it': 'What happens when you lower it?', 'Typical value': 'What is a typical value?',
  'What it tells you': 'What does it tell you?', 'What it hides': 'What does it hide?',
};
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const SIGNS = { times: ' × ', log: 'log ', alpha: 'α', beta: 'β', epsilon: 'ε' };
function tex(t) {
  const out = t.replace(/\{,\}/g, ',').replace(/\\text\{([^}]*)\}/g, '$1').replace(/\\sqrt\{([^{}]*(?:\{[^{}]*\})?[^{}]*)\}/g, '√($1)')
    .replace(/\\([a-z]+) ?/g, (m, w) => SIGNS[w] || (() => { throw new Error('Cannot write \\' + w + ' in: ' + t); })())
    .replace(/\^\{([^}]*)\}|\^(\w)/g, (m, a, b) => '<sup>' + (a || b) + '</sup>').replace(/_\{([^}]*)\}|_(\w)/g, (m, a, b) => '<sub>' + (a || b) + '</sub>')
    .replace(/√\((\w+)\)/g, '√$1').replace(/√\((.*?)\)/g, '√$1').replace(/-/g, '−');
  if (/[\\{}]/.test(out)) throw new Error('Cannot write this formula: ' + t);
  return out.replace(/ +/g, ' ').replace(/ ?\/ ?/g, ' / ').replace(/< \/ /g, '</').replace(/(^|[^<>\w/])([A-Za-z])(?=<|[^\w>]|$)/g, '$1<i>$2</i>').replace(/([\dα-ω ]|^)([a-z])$/g, '$1<i>$2</i>');
}
const html = s => s.split(/(\$[^$]+\$)/).map(p => p[0] === '$' ? tex(p.slice(1, -1)) : esc(p.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')).replace(/\*([^*]+)\*/g, '<em>$1</em>')).join('').trim();
const sentences = s => s.split(/(?<=[.?!])\s+(?=[A-Z$\[])/);
// The tables of the appendix are not in the app, so a sentence that only points to one is left out.
const parts = s => sentences(s.trim()).filter(x => !/\]\(#a\d/.test(x));
// A size such as $768 \times 768$ is a number. Letters, powers, roots and equations are not.
const symbolic = s => /[α-ωΑ-Ω√=]/.test(s) || [...s.matchAll(/\$([^$]+)\$/g)].some(m => /[A-Za-z\\^_=]/.test(m[1].replace(/\\times/g, '')));
function read(md, words = require('./cards-words.js')) {
  const used = new Set(), said = s => {
    if (!symbolic(s)) return html(s);
    const w = words.sentences[s]; if (!w || symbolic(w)) throw new Error('Chapter 12: a sentence with a symbol needs its words in tools/cards-words.js: ' + s);
    used.add(s); return html(w);
  };
  const text = s => parts(s).map(said).join(' '), math = s => { const m = parts(s).filter(symbolic).map(html); return m.length ? { math: m } : {}; };
  const themes = [], cards = [], fail = why => { throw new Error('Chapter 12: ' + why); };
  const questions = Object.fromEntries([...md.matchAll(/^\| \[\d+\. ([^\]]+)\]\([^)]*\) \| (.+?) \|$/gm)].map(m => [m[1], m[2]]));
  let theme = null, entry = null;
  for (const line of md.split('\n')) {
    let m;
    if ((m = line.match(/^## (?:\d+\. )?(.*)$/))) { theme = questions[m[1]] ? { name: m[1], question: questions[m[1]] } : null; if (theme) themes.push(theme); entry = null; }
    else if (!theme) continue;
    else if ((m = line.match(/^\*([^*]+)\*$/)) && !theme.line) theme.line = m[1];
    else if ((m = line.match(/^\?\?\? \w+ "(.*)"$/))) { entry = m[1].startsWith('Also relevant to') ? null : { name: m[1], ...(words.names[m[1]] ? { title: words.names[m[1]] } : {}), theme: theme.name, asks: [] }; if (entry) cards.push(entry); }
    else if (!entry || !line.trim()) continue;
    else if ((m = line.match(/^ {4}- (?:<a id="[^"]*"><\/a>)?\*\*([^*]+)\.\*\* (.*)$/))) {
      if (m[1] === 'What it is') Object.assign(entry, { what: text(m[2]) }, math(m[2]));
      else if (m[1] === 'Also under') entry.also = sentences(m[2]).map(html).join(' ');
      else if (m[1] === 'Read more') entry.more = [...m[2].matchAll(/\[([^\]]*)\]\(/g)].map(x => html(x[1]));
      else if (ASKS[m[1]]) entry.asks.push({ q: ASKS[m[1]], a: text(m[2]), ...math(m[2]) });
      else fail('"' + entry.name + '" has a line this tool does not know: ' + m[1]);
    } else if (/^\S/.test(line)) entry = null;
    else fail('"' + entry.name + '" has text this tool cannot read: ' + line.trim().slice(0, 80));
  }
  if (!cards.length) fail('no concept found');
  const old = [...Object.keys(words.sentences).filter(s => !used.has(s)), ...Object.keys(words.names).filter(n => !cards.some(c => c.name === n))]; if (old.length) fail('tools/cards-words.js has what the chapter no longer has: ' + old.join(' | '));
  for (const c of cards) {
    const shown = c.title || c.name; if (/[α-ωΑ-Ω₀-₉]| [A-Za-z]$/.test(shown)) fail('the name "' + shown + '" needs its words in tools/cards-words.js');
    if (c.title && !c.math) c.math = [esc(c.name)];
  }
  const missing = Object.keys(questions).filter(q => !themes.some(t => t.name === q)); if (missing.length) fail('no section for the theme ' + missing.join(', '));
  for (const c of cards) if (!c.what || !(c.more || []).length || c.asks.length < 2) fail('"' + c.name + '" is not complete');
  const listed = [...((md.split('\n## Lookup list')[1] || '').split('\n## ')[0]).matchAll(/^\| \[([^\]]+)\]/gm)].map(m => m[1]);
  const odd = [...listed.filter(n => !cards.some(c => c.name === n)), ...cards.map(c => c.name).filter(n => !listed.includes(n))];
  if (odd.length) fail('the lookup list and the entries differ: ' + odd.join(', '));
  return { themes, cards };
}
const file = d => '// Made by tools/cards.js from chapter 12 of the lab. Do not edit it by hand.\nwindow.CONCEPTS = ' + JSON.stringify(d, null, 1) + ';\n';
module.exports = { read };
if (require.main === module) {
  const fs = require('fs'), path = require('path'), out = path.resolve(__dirname, '../cards/concepts.js');
  if (!process.env.LAB) { console.error('cards: set LAB to the folder of llm-fundamentals-lab'); process.exit(2); }
  const d = read(fs.readFileSync(path.join(process.env.LAB, 'chapters/ch12_concepts_inverted.md'), 'utf8'));
  if (process.argv[2] === '--check') {
    // The board's questions, word for word in the chapters.
    global.window = {}; require('../cards/questions.js'); const flat = t => t.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\s+/g, ' ');
    const lost = window.QUESTIONS.flatMap(q => [q.ask, q.says].filter(t => t && !flat(fs.readFileSync(path.join(process.env.LAB, 'chapters', q.from), 'utf8')).includes(t)));
    if (lost.length) { console.log('not in the chapter, in cards/questions.js:\n  ' + lost.join('\n  ')); process.exit(1); }
    const same = fs.existsSync(out) && fs.readFileSync(out, 'utf8') === file(d); console.log(same ? 'cards/concepts.js is up to date' : 'cards/concepts.js differs from the chapter: run tools/cards.js'); process.exit(same ? 0 : 1);
  }
  fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, file(d));
  for (const t of d.themes) { const c = d.cards.filter(c => c.theme === t.name); console.log(t.name + ': ' + c.length + ' concepts, ' + c.reduce((n, c) => n + c.asks.length, 0) + ' cards'); }
  console.log('In all: ' + d.cards.length + ' concepts, ' + d.cards.reduce((n, c) => n + c.asks.length, 0) + ' cards');
}
