// Makes the pages of "Dive deeper": the lab's chapters, word for word, with the math, the examples and
// the other models in closed blocks.
//   LAB=<folder of llm-fundamentals-lab> TEX=<node_modules with marked@15 and temml@0.11> node tools/deeper.js [--check]
// Writes deeper/<chapter>.js, deeper/map.js (topic of a story -> part of a chapter) and deeper/figures/.
// --check writes nothing, and says which files differ. The words of a chapter are never changed here: a block is
// shown, closed, or on the list LEFT_OUT; anything the tool can't read stops it.
const fs = require('fs'), path = require('path'), root = path.resolve(__dirname, '..');

const CHAPTERS = { ch00_preliminaries: 'Chapter 0', ch01_tokenization: 'Chapter 1', ch02_transformer: 'Chapter 2', ch03_pretraining: 'Chapter 3', ch04_post_training: 'Chapter 4', ch05_rl_alignment: 'Chapter 5', ch05b_rl_environments: 'Chapter 5b', ch06_architecture_to_numbers: 'Chapter 6', ch07_inference: 'Chapter 7', ch08_evaluation: 'Chapter 8', ch14_what_went_wrong: 'Chapter 14' };
// Sections about the lab's exercises, and the paragraph that lists them.
const LEFT_OUT = /^(In the drill|In the lab|Check yourself|Exercises|Drill)\b/i, LEFT_OUT_LEAD = /^\*\*(What you will write|In the drill|In the lab)\b/;
// GPT-2 small is the model of the app. A block that speaks only of another model is closed.
const OTHER = /\b(Qwen[\w.-]*|Llama(?: ?\d[\w.]*)?|DeepSeek[\w-]*|Mi[sx]tral|Gemma|BERT(?:-base)?|T5(?:-base)?|PaLM|Chinchilla|GPT-3|GPT-4|Kimi[\w. ]*K\d|INTELLECT-\d|[Bb]onsai|70-billion-parameter|27-billion-parameter|27B)\b/, GPT2 = /GPT-2/;
const EXAMPLE = /\b(worked|worked example|by hand|with numbers|with its numbers|in numbers|an example|for example|example run)\b/i, DERIVE = /\b(derivation|derived|derive|the proof|where the .* comes from)\b/i;

// ---- reading a chapter ----
const slug = s => s.toLowerCase().replace(/\\?[$`*]/g, '').replace(/[^\p{L}\p{N}_\s-]/gu, '').trim().replace(/[\s-]+/g, '-');
const bare = s => s.replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\*\*?/g, '').trim();

// A case of chapter 14 is a closed question in the lab. Here it is a part of its section, with a heading.
function plainForm(text) {
  const out = []; let inside = false, fence = false;
  for (const l of text.split('\n')) {
    if (/^\s*```/.test(l)) fence = !fence;
    const m = !fence && l.match(/^\?\?\?\+? \w+ "(.*)"\s*$/);
    if (m) { out.push('### ' + m[1]); inside = true; }
    else if (inside && /^ {4}/.test(l)) out.push(l.slice(4));
    else { if (l.trim()) inside = false; out.push(l); }
  }
  return out.join('\n');
}
// Math is taken out before the Markdown is read, so that a "_" or a "|" in a formula stays a formula.
function hideMath(text, shelf, tex) {
  const keep = (s, display) => { shelf.said.push(s); shelf.push(tex(s, display)); return '\uE000' + (shelf.length - 1) + (display ? 'D' : 'I') + '\uE001'; };
  shelf.said = [];
  const parts = text.split(/(^ *```[\s\S]*?^ *```|`[^`\n]+`)/m);
  return parts.map((p, i) => i % 2 ? p : p.replace(/\\\$/g, '\uE002').replace(/\$\$([\s\S]+?)\$\$/g, (_, s) => keep(s.trim(), true)).replace(/\$([^$]+?)\$/g, (_, s) => keep(s.replace(/\n/g, ' ').trim(), false)).replace(/\uE002/g, '&#36;')).join('');
}

// ---- what is closed ----
const share = raw => { const m = raw.match(/\uE000\d+[ID]\uE001/g) || [], words = raw.replace(/\uE000\d+[ID]\uE001/g, ' ').split(/\s+/).filter(w => /[a-z]{2}/i.test(w)).length; return { n: m.length, words }; };
const lead = raw => (raw.match(/^\*\*(.+?)\*\*/s) || [])[1];
// Why a block is closed: "math", "example", "other", or nothing.
function closed(tok, own) {
  const raw = tok.raw.trim();
  if (/^\uE000\d+D\uE001[.,]?$/.test(raw)) return 'math';
  if (/!\[/.test(raw)) return '';
  if (!own && OTHER.test(raw) && !GPT2.test(raw)) return 'other';
  if (tok.type === 'paragraph' && /^(For example\b|Worked\b)/.test(raw)) return 'example';
  if (tok.type === 'table' || tok.type === 'code') return '';
  const { n, words } = share(raw);
  return /D\uE001/.test(raw) || n >= 3 && n * 7 > words ? 'math' : '';
}
function group(tokens, own) {
  const out = []; let hold = '';                   // a lead in bold holds its label until the next lead
  for (const tok of tokens) {
    if (tok.type === 'space') continue;
    const raw = tok.raw.trim(), bold = tok.type === 'paragraph' && lead(raw);
    if (bold || tok.type === 'heading') hold = '';
    if (bold && EXAMPLE.test(bold) && raw.length < 4000) hold = 'example'; else if (bold && DERIVE.test(bold)) hold = 'math';
    const why = hold || closed(tok, own), last = out[out.length - 1];
    if (last && why && last.why === why && !(bold && why !== 'math')) last.list.push(tok); else out.push({ why, list: [tok] });
  }
  return out;
}

// ---- writing the pages ----
function build(LAB, TEX) {
  const { marked, Marked } = require(path.join(TEX, 'marked')), temml = require(path.join(TEX, 'temml/dist/temml.cjs')), bad = [], broken = [], files = {}, figures = {}, anchors = {}, books = {};
  const esc = s => s.replace(/&(?!#?\w+;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const tex = (s, displayMode) => { try { return temml.renderToString(s, { displayMode, throwOnError: true, annotate: false }).replace(/ class="tml-display"| style="display:block math;"/g, ''); } catch (e) { bad.push('cannot set the formula: ' + s + ' (' + e.message + ')'); return ''; } };
  // First every heading of every chapter, so that a link can be checked wherever it points.
  for (const file of Object.keys(CHAPTERS)) {
    const shelf = [], text = hideMath(plainForm(fs.readFileSync(path.join(LAB, 'chapters', file + '.md'), 'utf8')), shelf, tex), tokens = marked.lexer(text), seen = {};
    const id = t => { const m = t.text.match(/\{\s*#([\w-]+)\s*\}\s*$/); if (m) { t.text = t.text.replace(m[0], '').trim(); t.tokens = marked.Lexer.lexInline(t.text); return m[1]; } const s = slug(t.text.replace(/\uE000(\d+)[ID]\uE001/g, (_, n) => shelf.said[n])); seen[s] = (seen[s] || 0) + 1; return seen[s] > 1 ? s + '_' + (seen[s] - 1) : s; };
    const book = books[file] = { file, shelf, title: '', sections: [], left: [], leftIds: new Set() }; let section = null, part = null, skip = false;
    for (const t of tokens) {
      if (t.type === 'heading') {
        const at = id(t);
        if (t.depth === 1) { book.title = t.text; continue; }
        if (t.depth === 2) { skip = LEFT_OUT.test(t.text.replace(/^\d+\.\s*/, '')); section = null; if (!skip) { section = { title: t.text, parts: [] }; book.sections.push(section); part = null; } }
        if (skip) { book.left.push(t.raw); book.leftIds.add(at); continue; }
        if (LEFT_OUT.test(t.text)) bad.push(file + ': "' + t.text + '" is an exercise inside a section');
        if (t.depth === 2 || t.depth === 3) { part = { id: at, title: t.text, first: t.depth === 2, tokens: [] }; section.parts.push(part); }
        else { t.at = at; part.tokens.push(t); }
        anchors[file + '#' + at] = { file, part, at, title: t.text };
      } else if (skip) book.left.push(t.raw);
      else if (!section) { if (t.type !== 'space' && t.type !== 'hr') book.left.push(t.raw); }        // the lines under the title of the chapter
      else if (t.type === 'paragraph' && LEFT_OUT_LEAD.test(t.raw)) { part.cut = true; book.left.push(t.raw); }
      else if (part.cut && t.type !== 'paragraph') book.left.push(t.raw);
      else { if (t.type === 'paragraph') part.cut = false; part.tokens.push(t); }
    }
  }
  for (const book of Object.values(books)) {
    const back = (s, i) => s.replace(/\uE000(\d+)[ID]\uE001/g, (_, n) => book.shelf[n]);
    const renderer = {
      link({ href, tokens }) {
        const inner = this.parser.parseInline(tokens); if (/^https:/.test(href)) return '<a href="' + esc(href) + '" target="_blank" rel="noopener">' + inner + '</a>';
        const m = href.match(/^([\w./-]*?)(?:\.md)?(?:#(.+))?$/) || [], file = m[1] || book.file; if (!CHAPTERS[file]) return inner;
        if (!m[2]) return '<a href="#" data-deeper="' + file + '">' + inner + '</a>';
        const to = anchors[file + '#' + m[2]]; if (!to) { if (!books[file].leftIds.has(m[2])) broken.push(book.file + ': ' + href); return inner; }
        return '<a href="#" data-deeper="' + file + '#' + m[2] + '">' + inner + '</a>';
      },
      image({ href, text }) { const from = path.join(LAB, 'chapters', href), name = path.basename(href); if (!/^assets\//.test(href) || !fs.existsSync(from)) { bad.push(book.file + ': no such figure: ' + href); return ''; } figures[name] = from; return '<img src="deeper/figures/' + name + '" alt="' + esc(bare(text)) + '" loading="lazy">'; },
      // Beside GPT-2, the columns and rows of other models are hidden until they are asked for.
      table(t) {
        const says = c => bare(c.text), gpt = GPT2.test(t.header.map(says).join(' ')) || t.rows.some(r => GPT2.test(says(r[0]))), other = c => gpt && !GPT2.test(says(c)) && (says(c).match(OTHER) || [])[0], col = t.header.map(other), names = [...new Set([...col, ...t.rows.map(r => other(r[0]))].filter(Boolean))];
        const row = (cells, tag) => '<tr' + (tag === 'td' && other(cells[0]) ? ' class="o"' : '') + '>' + cells.map((c, i) => '<' + tag + (col[i] ? ' class="o"' : '') + (t.align[i] ? ' style="text-align:' + t.align[i] + '"' : '') + '>' + this.parser.parseInline(c.tokens) + '</' + tag + '>').join('') + '</tr>';
        return '<div class="wide">' + (names.length ? '<button class="more">Other models: ' + names.join(', ') + '</button>' : '') + '<table><thead>' + row(t.header, 'th') + '</thead><tbody>' + t.rows.map(r => row(r, 'td')).join('') + '</tbody></table></div>';
      },
      code({ text }) { return '<pre><code>' + esc(text).replace(/\n/g, '&#10;') + '</code></pre>'; },
      html({ text }) { if (!/^<!--[\s\S]*-->\s*$/.test(text)) bad.push(book.file + ': HTML in the chapter: ' + text.slice(0, 80)); return ''; },
    };
    const M = new Marked({ renderer });
    const show = list => { const l = list.slice(); l.links = {}; return M.parser(l); };
    // The headings inside a part are closed blocks too, so that a long part opens at the one that is wanted.
    const parted = (tokens, own) => {
      const top = Math.min(...tokens.filter(t => t.type === 'heading').map(t => t.depth)); if (top === Infinity) return page(tokens, own);
      const cuts = tokens.flatMap((t, i) => t.type === 'heading' && t.depth === top ? [i] : []);
      return page(tokens.slice(0, cuts[0]), own) + cuts.map((c, k) => { const t = tokens[c]; return '<details class="sub" id="d-' + t.at + '"><summary>' + M.parseInline(t.text) + '</summary>' + parted(tokens.slice(c + 1, cuts[k + 1]), own || OTHER.test(t.text)) + '</details>'; }).join('');
    };
    const page = (tokens, own) => {
      let html = ''; const list = [];
      // "!!! tip "Title"" with its indented lines is a box of its own.
      for (let i = 0; i < tokens.length; i++) {
        const t = tokens[i], m = t.type === 'paragraph' && t.raw.match(/^!!! (\w+) "(.*)"\s*(?:\n([\s\S]*))?$/); if (/^!!!/.test(t.raw) && !m) bad.push(book.file + ': a box that cannot be read: ' + t.raw.slice(0, 80));
        if (!m) { list.push(t); continue; }
        let body = (m[3] || '').replace(/^ {4}/gm, ''), raw = t.raw; 
        while (tokens[i + 1] && (tokens[i + 1].type === 'space' || tokens[i + 1].type === 'code' && !/^```/.test(tokens[i + 1].raw))) { const n = tokens[++i]; raw += n.raw; body += n.type === 'space' ? n.raw : n.raw.replace(/^ {4}/gm, '') + '\n'; }
        list.push({ type: 'box', kind: m[1], title: m[2], body, raw });
      }
      for (const g of group(list, own)) {
        const inner = g.list.map(t => t.type === 'box' ? '<div class="box ' + t.kind + '"><b>' + M.parseInline(t.title) + '</b>' + page(marked.lexer(t.body), own) + '</div>' : /^!\[/.test(t.raw) ? '<figure>' + show([t]) + '</figure>' : show([t])).join('');
        if (!g.why) { html += inner; continue; }
        const raw = g.list.map(t => t.raw).join('\n'), bold = lead(g.list[0].raw.trim()), model = (raw.match(OTHER) || [])[0];
        const name = g.why === 'other' ? 'Another model: ' + model.replace(/^(\d+-billion)-parameter$/, 'one with $1 parameters') : bold && bold.length < 90 ? M.parseInline(bold.replace(/[.:]$/, '')) : g.why === 'example' ? 'An example' : 'The math';
        const kind = { math: 'Math', example: 'Example', other: 'Other model' }[g.why];
        html += '<details class="' + g.why + '"><summary>' + (name === 'The math' || name === 'An example' || g.why === 'other' ? name : '<small>' + kind + '</small> ' + name) + '</summary>' + inner + '</details>';
      }
      // The line in italics under a figure is its caption.
      return html.replace(/<\/figure><p><em>([\s\S]*?)<\/em><\/p>/g, '<figcaption>$1</figcaption></figure>');
    };
    const sections = book.sections.map(s => ({ title: back(M.parseInline(s.title)), parts: s.parts.map(p => {
      const plain = bare(p.title), other = (OTHER.test(plain) || OTHER.test(s.title)) && !GPT2.test(plain) ? 1 : 0, sub = p.tokens.filter(t => t.type === 'heading').map(t => t.at);
      return { id: p.id, title: back(M.parseInline(p.title)), kind: other ? 'other' : EXAMPLE.test(plain) ? 'example' : DERIVE.test(plain) ? 'math' : '', sub, html: back(parted(p.tokens, other)).replace(/\n/g, ' ').trim() };
    }) }));
    book.sections.forEach((s, i) => s.parts.forEach((p, k) => { const a = fromChapter(p.tokens.map(t => t.raw).join('\n')).split(' '), b = fromPage(sections[i].parts[k].html).split(' '), n = a.findIndex((w, j) => w !== b[j]); if (n >= 0 || a.length !== b.length) bad.push(book.file + '#' + p.id + ': the page does not have the words of the chapter: "' + a.slice(Math.max(0, n - 4), n + 6).join(' ') + '" is "' + b.slice(Math.max(0, n - 4), n + 6).join(' ') + '"'); }));
    const left = book.left.filter(r => /^## /.test(r)).map(r => r.trim().slice(3));
    files['deeper/' + book.file + '.js'] = '// Made by tools/deeper.js from the lab\'s chapter. Not edited by hand.\nPLAY.deeper.add(' + JSON.stringify(book.file) + ', ' + JSON.stringify({ name: CHAPTERS[book.file], title: back(M.parseInline(book.title.replace(/^Chapter \w+: /, ''))), sections: sections.map(s => ({ title: s.title, parts: s.parts })) }).replace(/"parts":\[\{/g, '"parts":[\n{').replace(/\},\{"id"/g, '},\n{"id"').replace(/<\//g, '<\\/') + ');\n';
  }
  return { bad, broken, files, figures, books, anchors };
}

// ---- which part of a chapter a topic is told from ----
// The source line names the sections. Among their parts and headings, the one whose words the topic uses most.
const STOP = new Set('a about after again all an and are as at be because been before both but by can do does each every first for from has have how i if in into is it its last less long many more most much new next no not number of on one only or other out over own per same so some such than that the their them then there these they this those three to too two up us use used uses was we what when where which while who why will with word words would you your'.split(' '));
const words = s => (s.toLowerCase().replace(/<[^>]+>/g, ' ').match(/[a-z][a-z'-]+|\d[\d.,]*\d|\d/g) || []).map(w => w.replace(/[’']s$/, '').replace(/(ing|ed|es|s)$/, m => m === 'es' || m === 's' ? '' : m)).filter(w => !STOP.has(w));
function places(built, sources, PINS) {
  const map = {}, bad = [], { books, anchors } = built, spots = [];
  for (const book of Object.values(books)) for (const s of book.sections) for (const p of s.parts) {
    let spot = { file: book.file, section: s, part: p, id: p.id, title: p.title, text: '' }; spots.push(spot);
    for (const t of p.tokens) if (t.type === 'heading') { spot = { file: book.file, section: s, part: p, id: t.at, title: t.text, text: '', under: spot }; spots.push(spot); } else spot.text += ' ' + t.raw.replace(/\uE000\d+[ID]\uE001/g, ' ');
  }
  const seen = {}; spots.forEach(s => { s.bag = {}; words(s.text + ' ' + s.title + ' ' + s.title).forEach(w => (s.bag[w] = (s.bag[w] || 0) + 1)); s.names = new Set(words(s.title)); s.len = Object.values(s.bag).reduce((a, b) => a + b, 0); for (const w in s.bag) seen[w] = (seen[w] || 0) + 1; });
  const idf = w => Math.log(1 + spots.length / (seen[w] || spots.length)), mean = spots.reduce((n, s) => n + s.len, 0) / spots.length;
  for (const sc of sources) {
    const from = spots.filter(s => sc.within.some(l => l.file === s.file && (l.id === s.id || l.id === s.part.id || l.section === s.section)));
    if (!from.length) { bad.push(sc.id + ': its source line names no part of a chapter'); continue; }
    const told = [];                               // the topic to try at the end stays with what the story was told from
    map[sc.id] = sc.topics.map((t, k) => {
      const put = place(t, k); told.push(put); return put;
    });
    function place(t, k) {
      const pin = PINS[sc.id + '/' + k]; if (pin) { if (!anchors[pin]) bad.push('tools/deeper-places.js: no such place: ' + pin); return pin; }
      const said = {}; words(t.said).forEach(w => (said[w] = 1)); const name = new Set(words(t.title)); let best = null;
      const trying = k > 0 && k === sc.topics.length - 1 && /yourself|your own|^Try |^You are |^Sort /.test(t.title);
      for (const s of from) {
        if (trying && !told.includes(s.file + '#' + s.id)) continue;
        let score = 0; for (const w in said) if (s.bag[w]) score += idf(w) * s.bag[w] * 2.2 / (s.bag[w] + 1.2 * (0.25 + 0.75 * s.len / mean));
        for (const w of name) if (s.names.has(w)) score += 2.5 * idf(w);
        if (/^(Overview|The question)/.test(s.section.title) && from.some(f => f.section !== s.section)) score *= 0.8;
        if (!best || score > best.score) best = { s, score };
      }
      return best ? best.s.file + '#' + best.s.id : told[0];
    }
  }
  return { map, bad };
}
function stories() {
  const PLAY = readPlayer(), out = [];
  for (const f of fs.readdirSync(path.join(root, 'scripts')).sort()) {
    const src = fs.readFileSync(path.join(root, 'scripts', f), 'utf8'), before = new Set(Object.keys(PLAY.scenes)); (0, eval)(src);
    const id = Object.keys(PLAY.scenes).find(k => !before.has(k)), sc = PLAY.parse(PLAY.scenes[id].script), topics = [];
    for (const s of sc.steps) if (s.t === 'topic') topics.push({ title: s.text, said: s.text }); else if (topics.length) topics[topics.length - 1].said += ' ' + [s.text, s.q, s.a, ...(s.args || [])].filter(Boolean).join(' ');
    out.push({ id, source: sc.source, topics });
  }
  return out;
}
function readPlayer() { global.window = {}; global.requestAnimationFrame = () => {}; const doc = () => ({}); global.document = { querySelector: doc, createElement: doc }; (0, eval)(fs.readFileSync(path.join(root, 'engine.js'), 'utf8')); return (global.PLAY = global.window.PLAY); }
const nameOf = s => s.replace(/^\d+(\.\d+)*\.?\s+/, '').toLowerCase().replace(/[*`]/g, '').trim();
function within(source, built, bad, id) {
  const out = [];
  for (const part of source.split(' · ')) {
    const file = (part.match(/([\w-]+)\.md/) || [])[1], book = built.books[file]; if (!book) { bad.push(id + ': no chapter in "' + part + '"'); continue; }
    for (const [, n, name, only] of part.slice(part.indexOf('.md') + 3).matchAll(/(\d+(?:\.\d+)*)?\s*"([^"]+)"|(\d+(?:\.\d+)*)/g)) {
      const num = n || only, fits = t => (!num || t.startsWith(num + '.') && !/^\d/.test(t.slice(num.length + 1)) || t.startsWith(num + ' ')) && (!name || nameOf(t) === name.toLowerCase());
      const s = book.sections.find(s => fits(s.title)), a = !s && Object.values(built.anchors).find(a => a.file === file && fits(a.title));
      if (!s && !a) bad.push(id + ': ' + file + ' has no section ' + (num || '') + ' ' + (name || '')); else out.push(s ? { file, section: s } : { file, id: a.at });
    }
  }
  return out;
}

// The words of a part, read from the chapter and from the page made of it. They must be the same, in the same order.
const letters = s => (s.replace(/&#10;/g, ' ').replace(/&(?:amp|lt|gt|quot|#36|#39);/g, ' ').match(/[\p{L}\p{N}]+/gu) || []).join(' ');
const fromChapter = raw => letters(raw.replace(/\uE000\d+[ID]\uE001/g, ' ').replace(/^ *```\w*$/gm, ' ').replace(/^!!! \w+ /gm, ' ').replace(/!\[[^\]]*\]\([^)]*\)/g, ' ').replace(/\]\((?:https?:|#|[\w./-]*\.md)[^)]*\)/g, '] ').replace(/^(\s*)\d+\.\s/gm, '$1').replace(/\{\s*#[^}]*\}/g, ' '));
const fromPage = html => letters(html.replace(/<math[\s\S]*?<\/math>/g, ' ').replace(/<details class="(?:math|example|other)"><summary>[\s\S]*?<\/summary>/g, ' ').replace(/<button class="more">[\s\S]*?<\/button>/g, ' ').replace(/<[^>]+>/g, ' '));

module.exports = { fromChapter, fromPage, slug, plainForm, hideMath, group, closed, build, within };
if (require.main === module) {
  const { LAB, TEX } = process.env; if (!LAB || !TEX) { console.log('Set LAB to the folder of llm-fundamentals-lab, and TEX to a node_modules folder with marked@15 and temml@0.11.'); process.exit(2); }
  const built = build(path.resolve(LAB), path.resolve(TEX)), bad = built.bad, list = stories();
  list.forEach(s => (s.within = within(s.source, built, bad, s.id)));
  const put = places(built, list, require('./deeper-places.js')); bad.push(...put.bad);
  built.files['deeper/map.js'] = '// Made by tools/deeper.js: the part of a chapter that each topic of a story is told from. A place set by hand is in tools/deeper-places.js.\nPLAY.deeper.map = ' + JSON.stringify(put.map, null, 0).replace(/\],"/g, '],\n"') + ';\n';
  if (bad.length) { console.log(bad.join('\n')); process.exit(1); }
  const check = process.argv.includes('--check'), stale = [], at = f => path.join(root, f), all = Object.entries(built.files).map(([f, s]) => [f, Buffer.from(s)]).concat(Object.entries(built.figures).map(([n, from]) => ['deeper/figures/' + n, fs.readFileSync(from)]));
  if (!check) fs.mkdirSync(at('deeper/figures'), { recursive: true });
  for (const [f, data] of all) if (!fs.existsSync(at(f)) || !fs.readFileSync(at(f)).equals(data)) { stale.push(f); if (!check) fs.writeFileSync(at(f), data); }
  if (process.argv.includes('--places')) list.forEach(s => s.topics.forEach((t, k) => console.log(s.id + '/' + k + ' | ' + t.title + ' | ' + put.map[s.id][k])));
  if (built.broken.length) console.log('Links of the chapters that lead nowhere in the lab either, shown as plain words: ' + built.broken.join(', '));
  console.log((check ? 'differ: ' : 'written: ') + (stale.join(', ') || 'nothing') + '; ' + all.length + ' files');
  process.exit(check && stale.length ? 1 : 0);
}
