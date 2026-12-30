// Quick checks, no browser: every script parses, every spoken line is recorded, every file the page loads exists,
// and the tests of tools/faithful.js and tools/voice.py pass.
// node tools/check.js
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const root = path.resolve(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8'), bad = [];
const page = read('index.html'), loads = [...page.matchAll(/(?:src|href)="([^"#]+)"/g)].map(m => m[1]);
for (const f of loads) if (/^(\/|https?:)/.test(f)) bad.push('index.html: "' + f + '" is not a relative path'); else if (!fs.existsSync(path.join(root, f))) bad.push('index.html loads a missing file: ' + f);
for (const dir of ['.', 'pictures', 'scripts', 'widgets', 'tools']) for (const f of fs.readdirSync(path.join(root, dir)).filter(f => f.endsWith('.js'))) {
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
const voice = recorded.VOICE;
const lines = JSON.parse(execFileSync('node', [path.join(__dirname, 'lines.js')], { encoding: 'utf8' }));
for (const l of lines) { const v = voice[l.who + '|' + l.text]; if (!v || !fs.existsSync(path.join(root, 'voice', v.id + '.mp3'))) bad.push('not recorded: ' + l.who + ': ' + l.text); }
try { execFileSync('node', [path.join(__dirname, 'faithful.test.js')], { stdio: 'pipe' }); } catch (e) { bad.push('tools/faithful.test.js fails: ' + String(e.stderr)); }
try { execFileSync('python3', ['-B', path.join(__dirname, 'voice_test.py')], { stdio: 'pipe' }); } catch (e) { bad.push('tools/voice_test.py fails: ' + String(e.stderr || e)); }
console.log(bad.length ? bad.join('\n') : 'ok: ' + lines.length + ' spoken lines, all recorded; ' + loads.length + ' files loaded by index.html, all present');
process.exit(bad.length ? 1 : 0);
